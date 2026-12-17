"use client";

// Adaptado de https://spell.sh/r/animated-gradient.json
import { useEffect, useRef, type CSSProperties } from "react";
import { aguardarCarregamento, useMovimentoReduzido } from "@/lib/movimento";

type PatternShape = "Checks" | "Stripes" | "Edge";

const PatternShapes: Record<PatternShape, number> = {
  Checks: 0,
  Stripes: 1,
  Edge: 2,
};

interface GradientParams {
  rotation: number;
  proportion: number;
  scale: number;
  speed: number;
  distortion: number;
  swirl: number;
  swirlIterations: number;
  softness: number;
  offset: number;
  shape: PatternShape;
  shapeSize: number;
}

// Preset Prism do registro; as cores vêm dos tokens do tema.
const PRISM: GradientParams = {
  rotation: -50,
  proportion: 1,
  scale: 0.01,
  speed: 30,
  distortion: 0,
  swirl: 50,
  swirlIterations: 16,
  softness: 47,
  offset: -299,
  shape: "Checks",
  shapeSize: 45,
};

// Limite da densidade de pixels: o degradê é suave e não precisa de mais.
const PIXEL_RATIO_MAX = 1.5;

interface AnimatedGradientProps {
  speed?: number;
  style?: CSSProperties;
  className?: string;
}

export default function AnimatedGradient({
  speed,
  style,
  className,
}: AnimatedGradientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduzido = useMovimentoReduzido();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const params: GradientParams = { ...PRISM, speed: speed ?? PRISM.speed };

    // Cores lidas dos tokens no contêiner (tom da seção). Valor vazio ou ilegível: não
    // desenha e o fundo da seção continua visível.
    const estilo = getComputedStyle(container);
    const fundo = estilo.getPropertyValue("--cor-fundo").trim();
    const mancha = estilo.getPropertyValue("--paleta-secundaria").trim();
    const claro = estilo.getPropertyValue("--cor-tinta").trim();
    if (!corLegivel(fundo) || !corLegivel(mancha) || !corLegivel(claro)) return;

    // O canvas nasce aqui (e não no JSX) para que cada montagem tenha um contexto novo,
    // já que um contexto liberado não volta a servir ao mesmo elemento.
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.display = "block";
    const gl = canvas.getContext("webgl2", {
      premultipliedAlpha: true,
      alpha: true,
      antialias: true,
    });
    if (!gl) return;

    const vertexShader = gl.createShader(gl.VERTEX_SHADER);
    const fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
    const program = gl.createProgram();
    const positionBuffer = gl.createBuffer();

    const liberar = () => {
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      gl.deleteBuffer(positionBuffer);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };

    if (!vertexShader || !fragmentShader || !program || !positionBuffer) {
      liberar();
      return;
    }

    gl.shaderSource(
      vertexShader,
      `#version 300 es
    in vec4 a_position;
    void main() {
      gl_Position = a_position;
    }`
    );
    gl.compileShader(vertexShader);
    gl.shaderSource(fragmentShader, FRAGMENT_SHADER);
    gl.compileShader(fragmentShader);

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    // Erro de shader ou de ligação: nada é desenhado e o fundo da seção continua visível.
    if (
      !gl.getShaderParameter(vertexShader, gl.COMPILE_STATUS) ||
      !gl.getShaderParameter(fragmentShader, gl.COMPILE_STATUS) ||
      !gl.getProgramParameter(program, gl.LINK_STATUS)
    ) {
      liberar();
      return;
    }

    gl.useProgram(program);
    container.appendChild(canvas);

    // Entrada da mancha: fade de opacidade quando o carregamento termina; com movimento
    // reduzido o quadro parado já aparece com opacidade 1.
    let ativo = true;
    if (!reduzido) {
      container.style.transition = "none";
      container.style.opacity = "0";
      void container.offsetWidth;
      aguardarCarregamento().then(() => {
        if (!ativo) return;
        container.style.transition = "opacity var(--dur-longa) var(--curva-movimento)";
        container.style.opacity = "1";
      });
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const positionLocation = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    const uniforms = {
      u_time: gl.getUniformLocation(program, "u_time"),
      u_resolution: gl.getUniformLocation(program, "u_resolution"),
      u_pixelRatio: gl.getUniformLocation(program, "u_pixelRatio"),
      u_scale: gl.getUniformLocation(program, "u_scale"),
      u_rotation: gl.getUniformLocation(program, "u_rotation"),
      u_color1: gl.getUniformLocation(program, "u_color1"),
      u_color2: gl.getUniformLocation(program, "u_color2"),
      u_color3: gl.getUniformLocation(program, "u_color3"),
      u_proportion: gl.getUniformLocation(program, "u_proportion"),
      u_softness: gl.getUniformLocation(program, "u_softness"),
      u_shape: gl.getUniformLocation(program, "u_shape"),
      u_shapeScale: gl.getUniformLocation(program, "u_shapeScale"),
      u_distortion: gl.getUniformLocation(program, "u_distortion"),
      u_swirl: gl.getUniformLocation(program, "u_swirl"),
      u_swirlIterations: gl.getUniformLocation(program, "u_swirlIterations"),
    };

    const pixelRatio = Math.min(window.devicePixelRatio || 1, PIXEL_RATIO_MAX);
    const ritmo = (params.speed / 100) * 5;
    const c1 = hexToRgba(fundo);
    const c2 = hexToRgba(mancha);
    const c3 = hexToRgba(claro);

    // Tempo do degradê em segundos; só avança enquanto o laço roda.
    let decorrido = 0;

    const desenhar = () => {
      gl.uniform1f(uniforms.u_time, decorrido * ritmo + params.offset * 0.01);
      gl.uniform2f(uniforms.u_resolution, canvas.width, canvas.height);
      gl.uniform1f(uniforms.u_pixelRatio, pixelRatio);
      gl.uniform1f(uniforms.u_scale, params.scale);
      gl.uniform1f(uniforms.u_rotation, (params.rotation * Math.PI) / 180);
      gl.uniform4f(uniforms.u_color1, c1[0], c1[1], c1[2], c1[3]);
      gl.uniform4f(uniforms.u_color2, c2[0], c2[1], c2[2], c2[3]);
      gl.uniform4f(uniforms.u_color3, c3[0], c3[1], c3[2], c3[3]);
      gl.uniform1f(uniforms.u_proportion, params.proportion / 100);
      gl.uniform1f(uniforms.u_softness, params.softness / 100);
      gl.uniform1f(uniforms.u_shape, PatternShapes[params.shape]);
      gl.uniform1f(uniforms.u_shapeScale, params.shapeSize / 100);
      gl.uniform1f(uniforms.u_distortion, params.distortion / 50);
      gl.uniform1f(uniforms.u_swirl, params.swirl / 100);
      gl.uniform1f(
        uniforms.u_swirlIterations,
        params.swirl === 0 ? 0 : params.swirlIterations
      );
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    // Redimensionar limpa o canvas, então cada mudança de tamanho redesenha o quadro atual.
    const redimensionar = () => {
      const largura = container.clientWidth;
      const altura = container.clientHeight;
      canvas.width = Math.max(1, Math.round(largura * pixelRatio));
      canvas.height = Math.max(1, Math.round(altura * pixelRatio));
      canvas.style.width = `${largura}px`;
      canvas.style.height = `${altura}px`;
      gl.viewport(0, 0, canvas.width, canvas.height);
      desenhar();
    };

    redimensionar();
    const observadorTamanho = new ResizeObserver(redimensionar);
    observadorTamanho.observe(container);

    let quadro: number | undefined;
    let ultimo = 0;
    let observadorVisibilidade: IntersectionObserver | undefined;

    const parar = () => {
      if (quadro !== undefined) cancelAnimationFrame(quadro);
      quadro = undefined;
    };

    const passo = (agora: number) => {
      decorrido += (agora - ultimo) / 1000;
      ultimo = agora;
      desenhar();
      quadro = requestAnimationFrame(passo);
    };

    const iniciar = () => {
      if (quadro !== undefined) return;
      ultimo = performance.now();
      quadro = requestAnimationFrame(passo);
    };

    // Com movimento reduzido fica o quadro inicial, sem laço. Sem isso, o laço roda só
    // enquanto a seção está na tela.
    if (!reduzido) {
      observadorVisibilidade = new IntersectionObserver(([entrada]) => {
        if (entrada.isIntersecting) iniciar();
        else parar();
      });
      observadorVisibilidade.observe(container);
    }

    const aoPerderContexto = (evento: Event) => {
      evento.preventDefault();
      parar();
    };
    canvas.addEventListener("webglcontextlost", aoPerderContexto);

    return () => {
      ativo = false;
      container.style.opacity = "";
      container.style.transition = "";
      parar();
      canvas.removeEventListener("webglcontextlost", aoPerderContexto);
      observadorVisibilidade?.disconnect();
      observadorTamanho.disconnect();
      liberar();
      canvas.remove();
    };
  }, [speed, reduzido]);

  return (
    <div
      ref={containerRef}
      className={className}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        ...style,
      }}
    />
  );
}

function corLegivel(cor: string): boolean {
  return /^(#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})|rgba\([^)]+\))$/i.test(cor);
}

function hexToRgba(hex: string): [number, number, number, number] {
  let r = 0,
    g = 0,
    b = 0,
    a = 1;

  if (hex.startsWith("rgba(")) {
    const parts = hex.slice(5, -1).split(",");
    r = parseInt(parts[0]) / 255;
    g = parseInt(parts[1]) / 255;
    b = parseInt(parts[2]) / 255;
    a = parseFloat(parts[3]);
  } else if (hex.startsWith("rgb(")) {
    const parts = hex.slice(4, -1).split(",");
    r = parseInt(parts[0]) / 255;
    g = parseInt(parts[1]) / 255;
    b = parseInt(parts[2]) / 255;
  } else if (hex.startsWith("hsla(") || hex.startsWith("hsl(")) {
    const isHsla = hex.startsWith("hsla(");
    const parts = hex.slice(isHsla ? 5 : 4, -1).split(",");
    const h = parseFloat(parts[0]) / 360;
    const s = parseFloat(parts[1]) / 100;
    const l = parseFloat(parts[2]) / 100;
    a = isHsla ? parseFloat(parts[3]) : 1;
    [r, g, b] = hslToRgb(h, s, l);
  } else if (hex.startsWith("#")) {
    const c = hex.slice(1);
    if (c.length === 3) {
      r = parseInt(c[0] + c[0], 16) / 255;
      g = parseInt(c[1] + c[1], 16) / 255;
      b = parseInt(c[2] + c[2], 16) / 255;
    } else if (c.length >= 6) {
      r = parseInt(c.slice(0, 2), 16) / 255;
      g = parseInt(c.slice(2, 4), 16) / 255;
      b = parseInt(c.slice(4, 6), 16) / 255;
      if (c.length === 8) {
        a = parseInt(c.slice(6, 8), 16) / 255;
      }
    }
  }

  return [r, g, b, a];
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  let r: number, g: number, b: number;

  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }

  return [r, g, b];
}

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform float u_time;
uniform float u_pixelRatio;
uniform vec2 u_resolution;

uniform float u_scale;
uniform float u_rotation;
uniform vec4 u_color1;
uniform vec4 u_color2;
uniform vec4 u_color3;
uniform float u_proportion;
uniform float u_softness;
uniform float u_shape;
uniform float u_shapeScale;
uniform float u_distortion;
uniform float u_swirl;
uniform float u_swirlIterations;

out vec4 fragColor;

#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846

vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}

float random(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

float noise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = random(i);
  float b = random(i + vec2(1.0, 0.0));
  float c = random(i + vec2(0.0, 1.0));
  float d = random(i + vec2(1.0, 1.0));

  vec2 u = f * f * (3.0 - 2.0 * f);

  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

vec4 blend_colors(vec4 c1, vec4 c2, vec4 c3, float mixer, float edgesWidth, float edge_blur) {
    vec3 color1 = c1.rgb * c1.a;
    vec3 color2 = c2.rgb * c2.a;
    vec3 color3 = c3.rgb * c3.a;

    float r1 = smoothstep(.0 + .35 * edgesWidth, .7 - .35 * edgesWidth + .5 * edge_blur, mixer);
    float r2 = smoothstep(.3 + .35 * edgesWidth, 1. - .35 * edgesWidth + edge_blur, mixer);

    vec3 blended_color_2 = mix(color1, color2, r1);
    float blended_opacity_2 = mix(c1.a, c2.a, r1);

    vec3 c = mix(blended_color_2, color3, r2);
    float o = mix(blended_opacity_2, c3.a, r2);
    return vec4(c, o);
}

void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;

    float t = .5 * u_time;

    float noise_scale = .0005 + .006 * u_scale;

    uv -= .5;
    uv *= (noise_scale * u_resolution);
    uv = rotate(uv, u_rotation * .5 * PI);
    uv /= u_pixelRatio;
    uv += .5;

    float n1 = noise(uv * 1. + t);
    float n2 = noise(uv * 2. - t);
    float angle = n1 * TWO_PI;
    uv.x += 4. * u_distortion * n2 * cos(angle);
    uv.y += 4. * u_distortion * n2 * sin(angle);

    float iterations_number = ceil(clamp(u_swirlIterations, 1., 30.));
    for (float i = 1.; i <= iterations_number; i++) {
        uv.x += clamp(u_swirl, 0., 2.) / i * cos(t + i * 1.5 * uv.y);
        uv.y += clamp(u_swirl, 0., 2.) / i * cos(t + i * 1. * uv.x);
    }

    float proportion = clamp(u_proportion, 0., 1.);

    float shape = 0.;
    float mixer = 0.;
    if (u_shape < .5) {
      vec2 checks_shape_uv = uv * (.5 + 3.5 * u_shapeScale);
      shape = .5 + .5 * sin(checks_shape_uv.x) * cos(checks_shape_uv.y);
      mixer = shape + .48 * sign(proportion - .5) * pow(abs(proportion - .5), .5);
    } else if (u_shape < 1.5) {
      vec2 stripes_shape_uv = uv * (.25 + 3. * u_shapeScale);
      float f = fract(stripes_shape_uv.y);
      shape = smoothstep(.0, .55, f) * smoothstep(1., .45, f);
      mixer = shape + .48 * sign(proportion - .5) * pow(abs(proportion - .5), .5);
    } else {
      float sh = 1. - uv.y;
      sh -= .5;
      sh /= (noise_scale * u_resolution.y);
      sh += .5;
      float shape_scaling = .2 * (1. - u_shapeScale);
      shape = smoothstep(.45 - shape_scaling, .55 + shape_scaling, sh + .3 * (proportion - .5));
      mixer = shape;
    }

    vec4 color_mix = blend_colors(u_color1, u_color2, u_color3, mixer, 1. - clamp(u_softness, 0., 1.), .01 + .01 * u_scale);

    fragColor = vec4(color_mix.rgb, color_mix.a);
}
`;
