import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { culturas } from '../data/culturas';
import './home.css';

export default function Home() {
  const navigate = useNavigate();

  const [t1, setT1] = useState(0);
  const [t2, setT2] = useState(0);
  const [t3, setT3] = useState(0);
  const [t4, setT4] = useState(0);

  const [confirmed1, setConfirmed1] = useState(false);
  const [confirmed2, setConfirmed2] = useState(false);
  const [confirmed3, setConfirmed3] = useState(false);
  const [confirmed4, setConfirmed4] = useState(false);

  const temp2Ref = useRef<HTMLDivElement>(null);
  const temp3Ref = useRef<HTMLDivElement>(null);
  const temp4Ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  function confirmTemp(step: number) {
    if (step === 1) {
      setConfirmed1(true);
      setTimeout(() => temp2Ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
    }
    if (step === 2) {
      setConfirmed2(true);
      setTimeout(() => temp3Ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
    }
    if (step === 3) {
      setConfirmed3(true);
      setTimeout(() => temp4Ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
    }
    if (step === 4) {
      setConfirmed4(true);
      setTimeout(() => buttonRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
    }
  }

  function editTemp(step: number) {
    if (step === 1) setConfirmed1(false);
    if (step === 2) setConfirmed2(false);
    if (step === 3) setConfirmed3(false);
    if (step === 4) setConfirmed4(false);
  }

  function verificar() {
    const media = (t1 + t2 + t3 + t4) / 4;
    const compativeis = culturas
      .filter(c => media >= c.tempMin && media <= c.tempMax)
      .map(c => c.nome)
      .join(',');

    navigate(`/lista/${encodeURIComponent(compativeis)}`);
  }

  type TempSliderProps = {
    label: string;
    step: number;
    value: number;
    onChange: (v: number) => void;
    onConfirm: () => void;
    onEdit: () => void;
    isConfirmed: boolean;
  };

  function TempSlider({
    label,
    step,
    value,
    onChange,
    onConfirm,
    onEdit,
    isConfirmed,
  }: TempSliderProps) {
    const [hasMounted, setHasMounted] = useState(false);
    const [localValue, setLocalValue] = useState(value);
    const isDraggingRef = useRef(false);

    useEffect(() => {
      setHasMounted(true);
    }, []);

    useEffect(() => {
      if (!isDraggingRef.current) {
        setLocalValue(value);
      }
    }, [value]);

    const getTempColor = (temp: number) => {
      if (temp <= -10) return '#00d4ff';
      if (temp <= 0) return '#4fc3f7';
      if (temp <= 10) return '#81c784';
      if (temp <= 20) return '#ffeb3b';
      if (temp <= 30) return '#ff9800';
      return '#f44336';
    };

    return (
      <div
        className={`temp-block ${isConfirmed ? 'confirmed' : ''} ${!hasMounted ? 'pop-in' : ''}`}
      >
        <p className={isConfirmed ? '' : 'blink'}>{label}</p>

        <div
          className="temp-value"
          style={{
            color: getTempColor(localValue),
            textShadow: `0 0 20px ${getTempColor(localValue)}`,
          }}
        >
          {localValue}°C
        </div>

        <div className="slider-container">
          <span className="temp-label cold">-20°C</span>

          <input
            type="range"
            className="retro-range"
            min={-20}
            max={40}
            step="1"
            value={localValue}
            disabled={isConfirmed}
            onMouseDown={() => {
              isDraggingRef.current = true;
            }}
            onTouchStart={() => {
              isDraggingRef.current = true;
            }}
            onInput={(e) => {
              const v = Number((e.target as HTMLInputElement).value);
              setLocalValue(v);
            }}
            onMouseUp={() => {
              isDraggingRef.current = false;
              onChange(localValue);
            }}
            onTouchEnd={() => {
              isDraggingRef.current = false;
              onChange(localValue);
            }}
            onBlur={() => {
              isDraggingRef.current = false;
              onChange(localValue);
            }}
          />

          <span className="temp-label hot">40°C</span>
        </div>

        <div className="button-group">
          {!isConfirmed ? (
            <button className="confirm-btn" onClick={onConfirm}>
              ✓ CONFIRMAR T{step}
            </button>
          ) : (
            <>
              <div className="confirmed-badge">
                ✓ T{step}: {value}°C
              </div>
              <button className="edit-btn" onClick={onEdit}>
                ✏️ EDITAR
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  const allConfirmed = confirmed1 && confirmed2 && confirmed3 && confirmed4;

  return (
    <div id="container" className="container text-center">
      <TempSlider
        label="INSIRA A PRIMEIRA TEMPERATURA!"
        step={1}
        value={t1}
        onChange={setT1}
        onConfirm={() => confirmTemp(1)}
        onEdit={() => editTemp(1)}
        isConfirmed={confirmed1}
      />

      {confirmed1 && (
        <div ref={temp2Ref}>
          <TempSlider
            label="INSIRA A SEGUNDA TEMPERATURA!"
            step={2}
            value={t2}
            onChange={setT2}
            onConfirm={() => confirmTemp(2)}
            onEdit={() => editTemp(2)}
            isConfirmed={confirmed2}
          />
        </div>
      )}

      {confirmed2 && (
        <div ref={temp3Ref}>
          <TempSlider
            label="INSIRA A TERCEIRA TEMPERATURA!"
            step={3}
            value={t3}
            onChange={setT3}
            onConfirm={() => confirmTemp(3)}
            onEdit={() => editTemp(3)}
            isConfirmed={confirmed3}
          />
        </div>
      )}

      {confirmed3 && (
        <div ref={temp4Ref}>
          <TempSlider
            label="INSIRA A QUARTA TEMPERATURA!"
            step={4}
            value={t4}
            onChange={setT4}
            onConfirm={() => confirmTemp(4)}
            onEdit={() => editTemp(4)}
            isConfirmed={confirmed4}
          />
        </div>
      )}

      {allConfirmed && (
        <button
          ref={buttonRef}
          className="btn retro-button-large pop-in"
          onClick={verificar}
        >
          🌱 VERIFICAR CULTURAS 🌱
        </button>
      )}
    </div>
  );
}