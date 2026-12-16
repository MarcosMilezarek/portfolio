// Adaptado de https://spell.sh/r/marquee.json
import React from "react";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import styles from "./marquee.module.css";

interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  duration?: number;
  pauseOnHover?: boolean;
  direction?: "left" | "right" | "up" | "down";
  fade?: boolean;
  fadeAmount?: number;
  rotuloLista?: string;
}

const classeDirecao = {
  left: styles.esquerda,
  right: styles.direita,
  up: styles.cima,
  down: styles.baixo,
};

export function Marquee({
  children,
  className,
  style,
  duration = 20,
  pauseOnHover = false,
  direction = "left",
  fade = true,
  fadeAmount = 10,
  rotuloLista,
  ...props
}: MarqueeProps) {
  const items = React.Children.toArray(children);
  const vertical = direction === "up" || direction === "down";

  return (
    <div
      className={cn(
        styles.marquee,
        vertical && styles.vertical,
        fade && (vertical ? styles.fadeY : styles.fadeX),
        pauseOnHover && styles.pausavel,
        className,
      )}
      style={
        {
          "--marquee-duracao": `${duration}s`,
          "--marquee-fade": `${fadeAmount}%`,
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      <div className={cn(styles.scroller, classeDirecao[direction])}>
        <ul className={styles.grupo} aria-label={rotuloLista}>
          {items}
        </ul>
        <ul
          className={cn(styles.grupo, styles.copia)}
          aria-hidden="true"
          inert
        >
          {items}
        </ul>
      </div>
    </div>
  );
}
