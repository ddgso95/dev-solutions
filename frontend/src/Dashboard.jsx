import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Configuração de ícones para o Mapa
const iconeVermelho = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]
});

const iconeVerde = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]
});

function Dashboard() {
  const [historico, setHistorico] = useState([]);
  const nomeInspetor = localStorage.getItem('usuarioNome') || 'Inspetor';
  const [mapPh, setMapPh] = useState('');
  const [mapTurbidez, setMapTurbidez] = useState('');

  // 📍 Lista de 15 pontos para inspeção
  const [pendentes, setPendentes] = useState([
    { id: 1, nome: "Rio Pinheiros - Estaiada", lat: -23.6128, lng: -46.7012, motivo: "Monitoramento" },
    { id: 2, nome: "Represa Billings", lat: -23.7121, lng: -46.6025, motivo: "Alerta Algas" },
    { id: 3, nome: "Córrego Ipiranga", lat: -23.5910, lng: -46.6180, motivo: "Sedimentos" },
    { id: 4, nome: "Lago Ibirapuera", lat: -23.5874, lng: -46.6576, motivo: "Oxigenação" },
    { id: 5, nome: "Rio Tietê - Santana", lat: -23.5170, lng: -46.6350, motivo: "Poluição" },
    { id: 6, nome: "Represa Guarapiranga", lat: -23.6770, lng: -46.7150, motivo: "Captação" },
    { id: 7, nome: "Parque do Carmo", lat: -23.5780, lng: -46.4630, motivo: "Análise de PH" },
    { id: 8, nome: "Rio Tamanduateí", lat: -23.5410, lng: -46.6280, motivo: "Turbidez" },
    { id: 10, nome: "Horto Florestal", lat: -23.4580, lng: -46.6370, motivo: "Preservação" },
    { id: 11, nome: "Rio Baquirivu (Guarulhos)", lat: -23.4350, lng: -46.4750, motivo: "Industrial" },
    { id: 12, nome: "Córrego Aricanduva", lat: -23.5650, lng: -46.5200, motivo: "Vazão" },
    { id: 13, nome: "Rio Grande Represa", lat: -23.7550, lng: -46.5300, motivo: "Manancial" },
    { id: 14, nome: "Córrego Pirajussara", lat: -23.5820, lng: -46.7450, motivo: "Nível Local" },
    { id: 15, nome: "Cantareira - Paiva Castro", lat: -23.3330, lng: -46.6000, motivo: "Nível Crítico" }
  ]);

  const carregarDados = async () => {
    try {
      const res = await fetch('http://localhost:5000/inspecoes');
      const data = await res.json(); 
      setHistorico(Array.isArray(data) ? data : []);
    } catch (e) { console.error("Erro ao carregar dados:", e); }
  };

  useEffect(() => { carregarDados(); }, []);

  const salvarPeloMapa = async (p) => {
    if(!mapPh || !mapTurbidez) return alert("Preencha os campos!");
    let st = mapPh >= 6.5 && mapPh <= 8.5 && mapTurbidez <= 5 ? "Conforme" : "Crítico";
    
    await fetch('http://localhost:5000/inspecoes', {
      method: 'POST', 
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        local: p.nome, ph: parseFloat(mapPh), turbidez: parseFloat(mapTurbidez), 
        status: st, lat: p.lat, lng: p.lng, inspetor: nomeInspetor
      })
    });
    
    setMapPh(''); setMapTurbidez(''); 
    setPendentes(pendentes.filter(x => x.id !== p.id)); 
    carregarDados();
  };

  const dadosGrafico = historico.map(h => ({ local: h[1], pH: h[2], Turbidez: h[3] })).reverse().slice(-10);

  return (
    <div style={{ backgroundColor: '#0f172a', minHeight: '100vh', color: 'white', padding: '20px', fontFamily: 'sans-serif', margin: '-8px' }}>
      
      {/* Cabeçalho */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{color: '#06b6d4', margin: 0}}>🌊 Monitoramento DevSolutions - {nomeInspetor}</h2>
        <Link to="/login" onClick={() => localStorage.clear()} style={{color:'#ef4444', textDecoration:'none', border:'1px solid #ef4444', padding:'5px 15px', borderRadius:'8px'}}>Sair</Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        
        {/* Bloco do Mapa */}
        <div style={{gridColumn: '1 / -1', background:'#1e293b', padding:'15px', borderRadius:'12px', border:'1px solid #06b6d4'}}>
          <h3 style={{marginTop: 0}}>🗺️ Localização das Inspeções</h3>
          <MapContainer center={[-23.5505, -46.6333]} zoom={10} style={{ height: '400px', borderRadius: '8px' }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            
            {pendentes.map(p => (
              <Marker key={p.id} position={[p.lat, p.lng]} icon={iconeVermelho}>
                <Popup>
                  <div style={{color:'#000'}}>
                    <strong>{p.nome}</strong><br/>
                    <small>{p.motivo}</small>
                    <input type="number" placeholder="pH" value={mapPh} onChange={e=>setMapPh(e.target.value)} style={{width:'100%', margin:'5px 0'}} />
                    <input type="number" placeholder="Turbidez" value={mapTurbidez} onChange={e=>setMapTurbidez(e.target.value)} style={{width:'100%', margin:'5px 0'}} />
                    <button onClick={() => salvarPeloMapa(p)} style={{width:'100%', background:'#06b6d4', color:'white', border:'none', padding:'5px', cursor:'pointer', fontWeight:'bold'}}>REGISTRAR</button>
                  </div>
                </Popup>
              </Marker>
            ))}

            {historico.map(h => (
              <Marker key={h[0]} position={[h[5], h[6]]} icon={iconeVerde}>
                <Popup>
                  <div style={{color:'#000'}}>
                    <strong>✅ {h[1]}</strong><br/>
                    <small>Inspetor: {h[7]}</small><br/>
                    <strong>pH: {h[2]} | Turb: {h[3]}</strong><br/>
                    <span style={{fontSize: '10px'}}>{h[8]}</span>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Gráfico */}
        <div style={{background:'#1e293b', padding:'20px', borderRadius:'12px', border:'1px solid rgba(255,255,255,0.1)'}}>
          <h3 style={{marginTop: 0}}>📈 Tendência de Qualidade</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={dadosGrafico}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="local" hide />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{background:'#1e293b', border:'none'}} />
              <Legend />
              <Line type="monotone" dataKey="pH" stroke="#06b6d4" strokeWidth={2} />
              <Line type="monotone" dataKey="Turbidez" stroke="#f59e0b" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Tabela com Inspetor */}
        <div style={{background:'#1e293b', padding:'20px', borderRadius:'12px', border:'1px solid rgba(255,255,255,0.1)', overflowY:'auto', maxHeight:'280px'}}>
          <h3 style={{marginTop: 0}}>📋 Atividades Recentes</h3>
          <table style={{width:'100%', textAlign:'left', fontSize:'12px', borderCollapse: 'collapse'}}>
            <thead>
              <tr style={{color:'#06b6d4', borderBottom: '2px solid #334155'}}>
                <th style={{padding: '8px'}}>Local</th>
                <th style={{padding: '8px'}}>Inspetor</th>
                <th style={{padding: '8px'}}>Status</th>
              </tr>
            </thead>
            <tbody>
              {historico.map(h => (
                <tr key={h[0]} style={{borderBottom:'1px solid #334155'}}>
                  <td style={{padding: '8px'}}>{h[1]}</td>
                  <td style={{padding: '8px', color: '#94a3b8'}}>{h[7]}</td>
                  <td style={{padding: '8px', fontWeight: 'bold', color: h[4] === 'Conforme' ? '#10b981' : '#ef4444'}}>{h[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* GUIA EDUCATIVO */}
        <div style={{ gridColumn: '1 / -1', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '10px' }}>
          <div style={{ background: '#1e293b', padding: '15px', borderRadius: '12px', borderLeft: '5px solid #06b6d4' }}>
            <h4 style={{ color: '#06b6d4', marginTop: 0 }}>🧪 Entendendo o pH</h4>
            <p style={{ fontSize: '13px', color: '#cbd5e1' }}>Mede a acidez da água. O ideal é entre <strong>6.5 e 8.5</strong>.</p>
            <small style={{ color: '#94a3b8' }}>Valores fora disso podem indicar contaminação química e prejudicar a vida aquática.</small>
          </div>
          <div style={{ background: '#1e293b', padding: '15px', borderRadius: '12px', borderLeft: '5px solid #f59e0b' }}>
            <h4 style={{ color: '#f59e0b', marginTop: 0 }}>☁️ Entendendo a Turbidez</h4>
            <p style={{ fontSize: '13px', color: '#cbd5e1' }}>Mede a "clareza" da água. O ideal é abaixo de <strong>5.0 NTU</strong>.</p>
            <small style={{ color: '#94a3b8' }}>Turbidez alta indica presença de esgoto, argila ou algas, dificultando a potabilidade.</small>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;