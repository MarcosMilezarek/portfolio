import { ReactNode, HTMLAttributes } from "react";

export const PROPORCAO_MOLDURA = {
  notebook: "860 / 552",
  celular: "260 / 540",
} as const;

type MolduraProps = HTMLAttributes<HTMLDivElement> & {
  tipo: "notebook" | "celular";
  proporcao?: string;
  children?: ReactNode;
  className?: string;
};

export function Moldura({
  tipo,
  proporcao,
  children,
  className = "",
  style,
  ...divProps
}: MolduraProps) {
  const proporcaoFinal = proporcao || PROPORCAO_MOLDURA[tipo];

  const baseClasses = "relative";

  const molduraClasses = `${baseClasses} ${className}`;

  const telaStyle: React.CSSProperties = {
    aspectRatio: proporcaoFinal,
  };

  const imagemStyle: React.CSSProperties = {
    objectFit: "cover",
    objectPosition: "top",
  };

  return (
    <div
      className={molduraClasses}
      style={{ ...telaStyle, ...style }}
      {...divProps}
    >
      <div
        className="w-full h-full border border-linha-forte bg-superficie flex items-center justify-center overflow-hidden"
        style={imagemStyle}
      >
        {children}
      </div>
    </div>
  );
}
