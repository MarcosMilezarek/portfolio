type EspacoReservadoProps = {
  rotulo: string;
  detalhe?: string;
  proporcao?: string;
  desativado?: boolean;
  className?: string;
};

export function EspacoReservado({
  rotulo,
  detalhe,
  proporcao,
  desativado = false,
  className = "",
}: EspacoReservadoProps) {
  const baseClasses =
    "flex flex-col items-center justify-center border border-dashed border-linha-forte bg-superficie";

  const combinedClassName = `${baseClasses} ${className}`;

  const style = proporcao
    ? { aspectRatio: proporcao }
    : {};

  if (desativado) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        className={combinedClassName}
        style={style}
      >
        <span className="block text-tinta text-center px-4">{rotulo}</span>
        {detalhe && (
          <span className="block text-esmaecida text-center text-sm px-4 mt-2">
            {detalhe}
          </span>
        )}
      </button>
    );
  }

  return (
    <div className={combinedClassName} style={style}>
      <div className="text-tinta text-center px-4">{rotulo}</div>
      {detalhe && (
        <div className="text-esmaecida text-center text-sm px-4 mt-2">
          {detalhe}
        </div>
      )}
    </div>
  );
}
