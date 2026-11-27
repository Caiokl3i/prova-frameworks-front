// Feedback imediato enquanto a rota /dashboard é requisitada.
export default function LoadingDashboard() {
  return (
    <main className="container" aria-busy="true">
      <h1>Carregando dashboard...</h1>
      <div className="grade-dashboard">
        {[1, 2].map((n) => (
          <div key={n} className="cartao skeleton-cartao">
            <div className="skeleton skeleton-titulo" />
            <div className="skeleton skeleton-linha" />
            <div className="skeleton skeleton-linha" />
            <div className="skeleton skeleton-linha curta" />
          </div>
        ))}
      </div>
    </main>
  );
}
