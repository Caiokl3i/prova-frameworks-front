export default function SkeletonEvasao() {
  return (
    <div className="cartao skeleton-cartao" aria-busy="true" aria-label="Carregando relatório de evasão">
      <div className="skeleton skeleton-titulo" />
      <div className="skeleton skeleton-linha" />
      <div className="skeleton skeleton-linha" />
      <div className="skeleton skeleton-linha" />
      <div className="skeleton skeleton-linha curta" />
    </div>
  );
}
