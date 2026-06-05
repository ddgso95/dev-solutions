import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Cadastro() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const navigate = useNavigate();

  const handleCadastro = async (e) => {
    e.preventDefault();
    console.log("Tentando cadastrar:", { nome, email, senha }); // Para debug no F12

    try {
      const resposta = await fetch('http://localhost:5000/cadastro', {
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email, senha })
      });
      
      if (resposta.ok) { 
        alert("Cadastro realizado com sucesso! Agora faça seu login.");
        navigate('/login'); 
      } else { 
        const erroDados = await resposta.json();
        alert("Erro no cadastro: " + (erroDados.erro || "Verifique os dados")); 
      }
    } catch (error) {
      console.error("Erro na conexão:", error);
      alert("Servidor Python desligado ou erro de rede!");
    }
  };

  return (
    <div style={{ backgroundColor: '#0f172a', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', fontFamily: 'sans-serif', margin: '-8px' }}>
      
      <style>
        {`
          .input-cadastro {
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
          .input-cadastro:focus {
            outline: none;
            border-color: #10b981;
            box-shadow: 0 0 10px rgba(16, 185, 129, 0.2);
          }
          .btn-animado {
            width: 100%;
            padding: 15px;
            background: #10b981;
            color: white;
            border: none;
            border-radius: 8px;
            font-weight: bold;
            cursor: pointer;
            margin-top: 10px;
            transition: all 0.3s ease;
          }
          .btn-animado:hover {
            background: #059669;
            box-shadow: 0 0 15px rgba(16, 185, 129, 0.5);
            transform: translateY(-2px);
          }
          .link-animado {
            color: #06b6d4;
            text-decoration: none;
            font-weight: bold;
            transition: all 0.3s ease;
          }
        `}
      </style>

      <form onSubmit={handleCadastro} style={{ background: '#1e293b', padding: '40px', borderRadius: '16px', width: '350px', border: '1px solid #10b981' }}>
        <h2 style={{ textAlign: 'center', color: '#10b981', marginTop: 0 }}>Novo Inspetor</h2>
        <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: '14px', marginBottom: '20px' }}>
          Junte-se à DevSolutions
        </p>
        
        <input 
          type="text" placeholder="Nome Completo" required 
          className="input-cadastro" value={nome} onChange={e => setNome(e.target.value)} 
        />
        <input 
          type="email" placeholder="Email" required 
          className="input-cadastro" value={email} onChange={e => setEmail(e.target.value)} 
        />
        <input 
          type="password" placeholder="Senha" required 
          className="input-cadastro" value={senha} onChange={e => setSenha(e.target.value)} 
        />
        
        <button type="submit" className="btn-animado">CRIAR CONTA</button>
        
        <p style={{ textAlign: 'center', marginTop: '20px', marginBottom: 0 }}>
          Já tem conta? <Link to="/login" className="link-animado">Faça Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Cadastro;