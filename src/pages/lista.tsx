import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import culturasData from '../assets/list.json';
import { useSettings } from '../contexts/SettingsContext';
import './lista.css'; 

export default function Lista() {
  const { culturas } = useParams<{ culturas: string }>();
  const [showToast, setShowToast] = useState(false);
  const { showIcons } = useSettings();

  const nomesRecebidos = decodeURIComponent(culturas || '')
    .split(',')
    .map(n => n.trim())
    .filter(n => n.length > 0);

  const culturasCompatíveis = culturasData.filter(c =>
    nomesRecebidos.includes(c.nome)
  );

  // Mostrar toast após carregar a página
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowToast(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (culturasCompatíveis.length === 0) {
    return (
      <div className="lista-container">
        <div className="no-results pop-in">
          <div className="score-display">0</div>
          <h2>Nenhuma cultura compatível encontrada</h2>
          <p>Tente inserir temperaturas novamente.</p>
          <a href="/" className="btn btn-lg retro-button-large">
            🔄 Voltar ao Início
          </a>
        </div>

        {showToast && (
          <div className="toast-container">
            <div className="toast pop-in">
              <span className="toast-message">💡 Para reiniciar mais rápido, clique na logo no navbar!</span>
              <button className="toast-close" onClick={() => setShowToast(false)}>✕</button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="lista-container">
      <div className="score-header pop-in">
        <div className="score-label">CULTURAS ENCONTRADAS</div>
        <div className="score-display score-animate">{culturasCompatíveis.length}</div>
        <div className="score-subtitle">compatíveis com sua temperatura</div>
      </div>

      <div className="culturas-grid">
        {culturasCompatíveis.map((cultura, index) => (
          <div 
            className="cultura-card card-animate" 
            key={cultura.nome}
            style={{ animationDelay: `${index * 0.15}s` }}
          >
            <div className="card-number">{index + 1}</div>
            {showIcons && cultura.icon && (
              <div className="card-icon-wrapper">
                <img
                  src={cultura.icon}
                  alt={`Ícone de ${cultura.nome}`}
                  className="card-icon"
                  loading="lazy"
                />
              </div>
            )}
            <div className="card-content">
              <h3 className="card-title">
                {cultura.nome.toUpperCase()}
              </h3>
              <div className="temp-range">
                <span className="temp-min">{cultura.tempMin}°C</span>
                <span className="temp-separator">→</span>
                <span className="temp-max">{cultura.tempMax}°C</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="action-area pop-in" style={{ animationDelay: `${culturasCompatíveis.length * 0.15 + 0.3}s` }}>
        <a href="/" className="btn btn-lg retro-button-large">
          🔄 NOVA CONSULTA
        </a>
      </div>

      {showToast && (
        <div className="toast-container">
          <div className="toast pop-in">
            <span className="toast-message">💡 Para reiniciar mais rápido, clique na logo no navbar!</span>
            <button className="toast-close" onClick={() => setShowToast(false)}>✕</button>
          </div>
        </div>
      )}
    </div>
  );
}