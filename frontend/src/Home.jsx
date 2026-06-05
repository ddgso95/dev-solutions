import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={styles.container}>
      <style>
        {`
          .card-container {
            display: flex;
            justify-content: space-between;
            gap: 20px;
            padding: 50px 20px;
            max-width: 1200px;
            margin: 0 auto;
            flex-wrap: wrap; 
          }
          .card {
            flex: 1;
            min-width: 280px; 
            background: rgba(255, 255, 255, 0.05); 
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 16px;
            padding: 30px;
            text-align: center;
            transition: transform 0.3s ease, background 0.3s ease;
          }
          .card:hover {
            transform: translateY(-5px);
            background: rgba(255, 255, 255, 0.08);
          }
          .btn-glow:hover {
            box-shadow: 0 0 20px rgba(16, 185, 129, 0.6);
            transform: scale(1.02);
          }
          /* 🌟 NOVO EFEITO DO BOTÃO DO MENU AQUI 🌟 */
          .nav-btn {
            transition: all 0.3s ease;
          }
          .nav-btn:hover {
            background-color: #06b6d4 !important;
            color: #0f172a !important; /* Texto fica escuro para dar contraste */
            box-shadow: 0 0 15px rgba(6, 182, 212, 0.5); /* Brilho Ciano */
            transform: translateY(-2px);
          }
          @media (max-width: 768px) {
            .hero-title {
              font-size: 2.2rem !important;
            }
            .hero-subtitle {
              font-size: 1rem !important;
            }
          }
        `}
      </style>

      {/* Menu Superior */}
      <nav style={styles.navbar}>
        <h1 style={styles.logo}>
          <span style={{color: '#06b6d4'}}>💧 Água</span>Limpa
        </h1>
        {/* Adicionamos a classe 'nav-btn' aqui */}
        <Link to="/login" className="nav-btn" style={styles.navButton}>Área do Inspetor</Link>
      </nav>

      {/* Seção Principal (Hero) */}
      <header style={styles.hero}>
        <h2 className="hero-title" style={styles.heroTitle}>
          Monitoramento Inteligente da <span style={{color: '#06b6d4'}}>Qualidade da Água</span>
        </h2>
        <p className="hero-subtitle" style={styles.heroSubtitle}>
          Um projeto <strong style={{color: '#10b981'}}>DevSolutions</strong>. 
          Conectando ciência cidadã e tecnologia para mapear, analisar e proteger 
          os recursos hídricos da sua comunidade em tempo real.
        </p>
        <Link to="/cadastro" className="btn-glow" style={styles.mainButton}>
          🚀 Tornar-se um Inspetor Voluntário
        </Link>
      </header>

      {/* Seção de Informações do Tema (Cards) */}
      <section className="card-container">
        <div className="card">
          <h3 style={styles.cardTitle}>📍 Mapeamento Dinâmico</h3>
          <p style={styles.cardText}>Visualize áreas de risco e fontes seguras através de um painel interativo e atualizado pela comunidade.</p>
        </div>
        <div className="card">
          <h3 style={styles.cardTitle}>🧪 Coleta de Dados</h3>
          <p style={styles.cardText}>Registre níveis de pH e turbidez diretamente do seu celular com nossa interface otimizada.</p>
        </div>
        <div className="card">
          <h3 style={styles.cardTitle}>🤝 Impacto Social</h3>
          <p style={styles.cardText}>Democratizamos a informação para garantir saúde, segurança e bem-estar a todas as famílias.</p>
        </div>
      </section>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: '#0f172a', 
    color: '#e2e8f0',
    minHeight: '100vh',
    margin: '-8px', 
  },
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 5vw',
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    backdropFilter: 'blur(12px)', 
  },
  logo: {
    margin: 0,
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#f8fafc',
  },
  navButton: {
    backgroundColor: 'transparent',
    color: '#06b6d4',
    padding: '8px 20px',
    textDecoration: 'none',
    borderRadius: '8px',
    fontWeight: 'bold',
    border: '1px solid #06b6d4',
    // O transition foi movido para a classe CSS lá em cima
  },
  hero: {
    textAlign: 'center',
    padding: '100px 20px',
    maxWidth: '850px',
    margin: '0 auto',
  },
  heroTitle: {
    fontSize: '3.5rem',
    fontWeight: '800',
    marginBottom: '20px',
    lineHeight: '1.2',
    color: '#f8fafc',
  },
  heroSubtitle: {
    fontSize: '1.2rem',
    color: '#94a3b8',
    marginBottom: '40px',
    lineHeight: '1.6',
  },
  mainButton: {
    backgroundColor: '#10b981',
    color: '#ffffff',
    padding: '16px 32px',
    textDecoration: 'none',
    borderRadius: '12px',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    display: 'inline-block',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 6px rgba(16, 185, 129, 0.2)',
  },
  cardTitle: {
    color: '#f8fafc',
    fontSize: '1.4rem',
    marginBottom: '15px',
  },
  cardText: {
    color: '#94a3b8',
    lineHeight: '1.6',
  }
};

export default Home;