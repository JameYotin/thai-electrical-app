import { useState } from 'react';
import FloorPlanPage from './pages/FloorPlanPage';
import RoomsPage from './pages/RoomsPage';
import CircuitsPage from './pages/CircuitsPage';
import MainCBPage from './pages/MainCBPage';
import SLDPage from './pages/SLDPage';
import './App.css';

const STEPS = [
  { id: 1, label: 'แปลน' },
  { id: 2, label: 'ห้อง + โหลด' },
  { id: 3, label: 'วงจร + CB' },
  { id: 4, label: 'Main CB' },
  { id: 5, label: 'Single Line' },
];

export default function App() {
  const [step, setStep] = useState(1);
  const [project, setProject] = useState({
    name: 'บ้านพักอาศัย',
    address: '',
    engineer: '',
    system: '220V 1-Phase 50Hz',
    standard: 'วสท. 2001-56',
    date: new Date().toISOString().slice(0, 10),
    floorPlanUrl: null,
    floorPlanName: null,
    floorPlanSummary: null,
  });
  const [rooms, setRooms] = useState({});
  const [circuits, setCircuits] = useState([]);
  const [mdbSize, setMdbSize] = useState(16);

  return (
    <div className="container">
      <div className="app-header">
        <div className="app-title">⚡ Thai Electrical Design</div>
        <div className="app-subtitle">220V · วสท. 2001-56 · IEC 60364</div>
      </div>
      <div className="step-bar">
        {STEPS.map(s => (
          <div key={s.id} className={`step-item${s.id < step ? ' done' : s.id === step ? ' active' : ''}`} onClick={() => setStep(s.id)}>
            <span className="step-num">{s.id < step ? '✓' : s.id}</span>
            <span className="step-label">{s.label}</span>
          </div>
        ))}
      </div>
      <div className="page-content">
        {step === 1 && <FloorPlanPage project={project} setProject={setProject} rooms={rooms} setRooms={setRooms} onNext={() => setStep(2)} />}
        {step === 2 && <RoomsPage rooms={rooms} setRooms={setRooms} onNext={() => setStep(3)} onBack={() => setStep(1)} />}
        {step === 3 && <CircuitsPage rooms={rooms} circuits={circuits} setCircuits={setCircuits} onNext={() => setStep(4)} onBack={() => setStep(2)} />}
        {step === 4 && <MainCBPage project={project} circuits={circuits} mdbSize={mdbSize} setMdbSize={setMdbSize} onNext={() => setStep(5)} onBack={() => setStep(3)} />}
        {step === 5 && <SLDPage project={project} circuits={circuits} mdbSize={mdbSize} onBack={() => setStep(4)} />}
      </div>
    </div>
  );
}
