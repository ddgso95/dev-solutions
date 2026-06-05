import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const resposta = await fetch('http://localhost:5000/login', {
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha })
      });
      
      if (resposta.ok) { 
        const dados = await resposta.json();
        
        // 🌟 AQUI ESTÁ A MÁGICA:
        // Guardamos o nome que veio do banco de dados no navegador
        localStorage.setItem('usuarioNome', dados.nome); 
        
        navigate('/dashboard'); 
      } else { 
        alert("Erro no login! E-mail ou senha incorretos."); 
      }
    } catch (error) {
      alert("Erro ao conectar com o servidor. O Python está ligado?");
    }
  };

  return (
    <div style={{ backgroundColor: '#0f172a', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', fontFamily: 'sans-serif', margin: '-8px' }}>
      
      <style>
        {`
          .input-login {
            width: 100%;
            padding: 12px;
            margin: 10px 0;
            border-radius: 8px;
            border: 1px solid #334155;
            background: #0f172a;
            color: white;
            box-sizing: border-box;
            transition: all 0.3s ease;
          }
          .input-login:focus {
            outline: none;
            border-color: #06b6d4;
            box-shadow: 0 0 10px rgba(6, 182, 212, 0.2);
          }
          .btn-animado-login {
            width: 100%;
            padding: 15px;
            background: #06b6d4;
            color: white;
            border: none;
            border-radius: 8px;
            font-weight: bold;
            cursor: pointer;
            margin-top: 10px;
            transition: all 0.3s ease;
          }
          .btn-animado-login:hover {
            background: #0891b2;
            box-shadow: 0 0 15px rgba(6, 182, 212, 0.5);
            transform: translateY(-2px);
          }
          .link-animado-cadastro {
            color: #10b981;
            text-decoration: none;
            font-weight: bold;
            transition: all 0.3s ease;
          }
          .link-animado-cadastro:hover {
            color: #34d399;
            text-shadow: 0 0 8px rgba(16, 185, 129, 0.6);
            text-decoration: underline;
          }
        `}
      </style>

      <form onSubmit={handleLogin} style={{ background: '#1e293b', padding: '40px', borderRadius: '16px', width: '350px', border: '1px solid #06b6d4' }}>
        <h2 style={{ textAlign: 'center', color: '#06b6d4', marginTop: 0 }}>Acesso Inspetor</h2>
        <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: '14px', marginBottom: '20px' }}>
          Bem-vindo de volta à missão
        </p>
        
        <input 
          type="email" 
          placeholder="Email" 
          required 
          className="input-login" 
          value={email} 
          onChange={e => setEmail(e.target.value)} 
        />
        <input 
          type="password" 
          placeholder="Senha" 
          required 
          className="input-login" 
          value={senha} 
          onChange={e => setSenha(e.target.value)} 
        />
        
        <button type="submit" className="btn-animado-login">ENTRAR</button>
        
        {/*
       <p style={{ textAlign: 'center', marginTop: '20px', marginBottom: 0 }}>
          Não tem conta? <Link to="/cadastro" className="link-animado-cadastro">Cadastre-se</Link>
        </p>
        */}

      </form>
    </div>
  );
}

export default Login;