import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import settingsIcon from '../assets/icons/settings.png';
import creditsIcon from '../assets/icons/credits.png';
import directDevAvatar from '../assets/icons/Directdev.png';
import tassAvatar from '../assets/icons/TASS.png';
import githubIcon from '../assets/icons/github.png';
import linktreeIcon from '../assets/icons/linktree.png';
import icons8Icon from '../assets/icons/icons8.png';
import uiverseIcon from '../assets/icons/uiverse.png';
import { useSettings } from '../contexts/SettingsContext';
import './Navbar.css';

export default function Navbar() {
  const navigate = useNavigate();
  const { showIcons, setShowIcons } = useSettings();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isCreditsOpen, setIsCreditsOpen] = useState(false);
  const [backgroundMode, setBackgroundMode] = useState<'default' | 'simple'>('default');

  const applyBackgroundMode = (mode: 'default' | 'simple') => {
    const body = document.body;
    body.classList.remove('theme-bg-simple');
    if (mode === 'simple') {
      body.classList.add('theme-bg-simple');
    }
  };

  useEffect(() => {
    const saved = window.localStorage.getItem('sb-background-mode') as
      | 'default'
      | 'simple'
      | null;
    const initialMode = saved === 'simple' ? 'simple' : 'default';
    setBackgroundMode(initialMode);
    applyBackgroundMode(initialMode);
  }, []);

  const handleChangeBackground = (mode: 'default' | 'simple') => {
    setBackgroundMode(mode);
    applyBackgroundMode(mode);
    window.localStorage.setItem('sb-background-mode', mode);
  };

  const handleToggleIcons = () => {
    setShowIcons(!showIcons);
  };

  const handleReset = () => {
    navigate('/');
    window.location.reload();
  };

  const closeAll = () => {
    setIsSettingsOpen(false);
    setIsCreditsOpen(false);
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-content">
          <div className="navbar-left">
            <img
              src="https://iili.io/3UOdokN.png"
              alt="Strawberry Basket Logo"
              className="navbar-logo"
              onClick={handleReset}
              title="Clique para reiniciar"
            />
            <h1 className="navbar-title">Strawberry Basket</h1>
          </div>

          <div className="navbar-actions">
            <button
              className="icon-button"
              type="button"
              onClick={() => setIsCreditsOpen(true)}
              aria-label="Abrir créditos"
            >
              <img src={creditsIcon} alt="Créditos" />
            </button>

            <button
              className="icon-button"
              type="button"
              onClick={() => setIsSettingsOpen(true)}
              aria-label="Abrir configurações"
            >
              <img src={settingsIcon} alt="Configurações" />
            </button>
          </div>
        </div>
      </nav>

      {isSettingsOpen && (
        <div className="settings-overlay" onClick={closeAll}>
          <div className="settings-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Configurações</h2>

            <section className="settings-section">
              <h3>Tema de fundo</h3>
              <p className="settings-desc">
                Escolha o background do site
              </p>

              <div className="background-options">
                <button
                  type="button"
                  className={`bg-option-card ${
                    backgroundMode === 'default' ? 'bg-option-active' : ''
                  }`}
                  onClick={() => handleChangeBackground('default')}
                >
                  <div className="bg-option-preview bg-option-preview-default" />
                  <div className="bg-option-text">
                    <span className="bg-option-title">Espacial</span>
                    <span className="bg-option-subtitle">
                      O fundo espacial original do Strawberry Basket.
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  className={`bg-option-card ${
                    backgroundMode === 'simple' ? 'bg-option-active' : ''
                  }`}
                  onClick={() => handleChangeBackground('simple')}
                >
                  <div className="bg-option-preview bg-option-preview-simple" />
                  <div className="bg-option-text">
                    <span className="bg-option-title">Noite</span>
                    <span className="bg-option-subtitle">
                      Fundo preto com estrelas vindo do E S P A Ç O
                    </span>
                  </div>
                </button>
              </div>
            </section>

            <section className="settings-section">
              <h3>Exibição das culturas</h3>
              <label className="toggle-row">
                <input
                  type="checkbox"
                  checked={showIcons}
                  onChange={handleToggleIcons}
                />
                <span>Mostrar ícones das culturas na lista de resultados</span>
              </label>
            </section>

            <button type="button" className="close-button" onClick={closeAll}>
              Fechar
            </button>
          </div>
        </div>
      )}

      {isCreditsOpen && (
        <div className="offcanvas-overlay" onClick={closeAll}>
          <aside className="offcanvas-panel" onClick={(e) => e.stopPropagation()}>
            <header className="offcanvas-header">
              <h2>Créditos</h2>
              <button
                type="button"
                className="close-icon"
                onClick={closeAll}
                aria-label="Fechar créditos"
              >
                ×
              </button>
            </header>

            <div className="offcanvas-body">
              <div className="credit-block">
                <img
                  src={directDevAvatar}
                  alt="Avatar DirectDev"
                  className="credit-avatar"
                />
                <h3 className="credit-name">DirectDev</h3>
                <p className="credit-role">Front-end, design e desenvolvimento</p>

                <div className="credit-buttons-row">
                  <button
                    type="button"
                    className="uiverse-button uiverse-button-linktree"
                    onClick={() => window.open('https://linktr.ee/aqueledirect', '_blank')}
                    aria-label="Linktree DirectDev"
                  >
                    <img src={linktreeIcon} alt="Linktree" />
                  </button>
                  <button
                    type="button"
                    className="uiverse-button uiverse-button-github"
                    onClick={() => window.open('https://github.com/Directinho', '_blank')}
                    aria-label="GitHub DirectDev"
                  >
                    <img src={githubIcon} alt="GitHub" />
                  </button>
                </div>
              </div>

              <div className="credit-block">
                <img
                  src={tassAvatar}
                  alt="Avatar TASS154"
                  className="credit-avatar"
                />
                <h3 className="credit-name">TASS154</h3>
                <p className="credit-role">Back-end e lógica</p>

                <div className="credit-buttons-row">
                  <button
                    type="button"
                    className="uiverse-button uiverse-button-github"
                    onClick={() => window.open('https://github.com/TASS154', '_blank')}
                    aria-label="GitHub TASS154"
                  >
                    <img src={githubIcon} alt="GitHub" />
                  </button>
                </div>
              </div>

              <div className="credit-block">
                <h4 className="credit-section-title">Imagens & ícones</h4>
                <p className="credit-role">Gemini Nano Banana, Icons8 e Uiverse</p>

                <div className="credit-buttons-row">
                  <button
                    type="button"
                    className="uiverse-button uiverse-button-icons8"
                    onClick={() => window.open('https://icons8.com', '_blank')}
                    aria-label="Icons8"
                  >
                    <img src={icons8Icon} alt="Icons8" />
                  </button>
                  <button
                    type="button"
                    className="uiverse-button uiverse-button-uiverse"
                    onClick={() => window.open('https://uiverse.io/Itskrish01/shaggy-eel-44', '_blank')}
                    aria-label="Uiverse"
                  >
                    <img src={uiverseIcon} alt="Uiverse" />
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}