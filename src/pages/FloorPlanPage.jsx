import { useState, useRef } from 'react';
import { Upload, Image, Loader2, Sparkles, Trash2, AlertCircle, CheckCircle } from 'lucide-react';

export default function FloorPlanPage({ project, setProject, rooms, setRooms, onNext }) {
  const [dragging, setDragging] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const [analyzed, setAnalyzed] = useState(false);
  const fileRef = useRef();

  const handleFile = async (file) => {
    if (!file || !file.type.startsWith('image/')) {
      setError('รองรับเฉพาะไฟล์รูปภาพ (PNG, JPG, WEBP)');
      return;
    }
    setError('');
    const reader = new FileReader();
    reader.onload = async (e) => {
      const dataUrl = e.target.result;
      setProject(p => ({ ...p, floorPlanUrl: dataUrl, floorPlanName: file.name }));
      await analyzeFloorPlan(dataUrl, file.type);
    };
    reader.readAsDataURL(file);
  };

  const analyzeFloorPlan = async (dataUrl, mimeType) => {
    setAnalyzing(true);
    setAnalyzed(false);
    setError('');
    try {
      const base64 = dataUrl.split(',')[1];
      const res = await fetch('/api/analyze-floorplan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: base64, mediaType: mimeType }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'API error');
      if (data.rooms && Array.isArray(data.rooms)) {
        const newRooms = {};
        data.rooms.forEach(r => {
          newRooms[r.id] = { ...r, qty: {}, enabled: true };
          (r.defaultLoads || []).forEach(lid => { newRooms[r.id].qty[lid] = 1; });
        });
        setRooms(newRooms);
        setProject(p => ({ ...p, floorPlanSummary: data.summary || '' }));
        setAnalyzed(true);
      }
    } catch (err) {
      setError(`วิเคราะห์ไม่สำเร็จ: ${err.message}`);
    } finally {
      setAnalyzing(false);
    }
  };

  const clearPlan = () => {
    setProject(p => ({ ...p, floorPlanUrl: null, floorPlanName: null, floorPlanSummary: null }));
    setAnalyzed(false);
    setError('');
  };

  return (
    <div>
      {/* Project Info */}
      <div className="card">
        <div className="section-label">ข้อมูลโครงการ</div>
        <div className="grid-2">
          <div>
            <div className="field">
              <label>ชื่อโครงการ / เจ้าของ</label>
              <input value={project.name} onChange={e => setProject(p=>({...p,name:e.target.value}))} placeholder="เช่น บ้านพักอาศัย 2 ชั้น" />
            </div>
            <div className="field">
              <label>ที่อยู่</label>
              <input value={project.address} onChange={e => setProject(p=>({...p,address:e.target.value}))} placeholder="จังหวัด / ที่ตั้งโครงการ" />
            </div>
            <div className="field">
              <label>วิศวกรไฟฟ้า</label>
              <input value={project.engineer} onChange={e => setProject(p=>({...p,engineer:e.target.value}))} placeholder="ชื่อ-นามสกุล" />
            </div>
          </div>
          <div>
            <div className="field">
              <label>ระบบไฟฟ้า</label>
              <select value={project.system} onChange={e => setProject(p=>({...p,system:e.target.value}))}>
                <option value="220V 1-Phase 50Hz">220V 1-Phase 50Hz (บ้านพักอาศัย)</option>
                <option value="380V 3-Phase 50Hz">380V 3-Phase 50Hz (อาคาร/โรงงาน)</option>
              </select>
            </div>
            <div className="field">
              <label>มาตรฐาน</label>
              <select value={project.standard} onChange={e => setProject(p=>({...p,standard:e.target.value}))}>
                <option value="วสท. 2001-56">วสท. 2001-56</option>
                <option value="IEC 60364">IEC 60364</option>
                <option value="วสท. + IEC 60364">วสท. + IEC 60364</option>
              </select>
            </div>
            <div className="field">
              <label>วันที่ออกแบบ</label>
              <input type="date" value={project.date} onChange={e => setProject(p=>({...p,date:e.target.value}))} />
            </div>
          </div>
        </div>
      </div>

      {/* Floor Plan Upload */}
      <div className="card">
        <div className="section-label" style={{display:'flex',alignItems:'center',gap:'6px'}}>
          <Sparkles size={14}/> อัปโหลดแปลนบ้าน — Claude จะวิเคราะห์และดึงห้องออกมาอัตโนมัติ
        </div>

        {!project.floorPlanUrl ? (
          <div
            className={`dropzone${dragging?' dragging':''}`}
            onDragOver={e=>{e.preventDefault();setDragging(true)}}
            onDragLeave={()=>setDragging(false)}
            onDrop={e=>{e.preventDefault();setDragging(false);handleFile(e.dataTransfer.files[0])}}
            onClick={()=>fileRef.current.click()}
          >
            <Upload size={32} className="drop-icon"/>
            <div className="drop-text">ลากไฟล์แปลนมาวางที่นี่ หรือกดเพื่อเลือกไฟล์</div>
            <div className="drop-hint">PNG, JPG, WEBP — Claude Vision จะอ่านห้องและแนะนำโหลดให้อัตโนมัติ</div>
            <input ref={fileRef} type="file" accept="image/*" style={{display:'none'}} onChange={e=>handleFile(e.target.files[0])}/>
          </div>
        ) : (
          <div>
            <div className="fp-preview-wrap">
              <img src={project.floorPlanUrl} alt="floor plan" className="fp-img"/>
            </div>
            {analyzing && (
              <div className="analyzing-banner">
                <Loader2 size={16} className="spin"/> กำลังวิเคราะห์แปลนด้วย Claude Vision...
              </div>
            )}
            {analyzed && !analyzing && (
              <div className="ok-banner">
                <CheckCircle size={14}/> วิเคราะห์สำเร็จ — พบ {Object.keys(rooms).length} ห้อง
                {project.floorPlanSummary && <span style={{marginLeft:'8px',opacity:.8}}>{project.floorPlanSummary}</span>}
              </div>
            )}
            {error && <div className="error-banner"><AlertCircle size={14}/> {error}</div>}
            <div style={{display:'flex',gap:'8px',marginTop:'8px'}}>
              <button className="btn-sm" onClick={clearPlan}><Trash2 size={12}/> ลบแปลน</button>
              <button className="btn-sm" onClick={()=>analyzeFloorPlan(project.floorPlanUrl, 'image/jpeg')}>
                <Sparkles size={12}/> วิเคราะห์ใหม่
              </button>
            </div>
          </div>
        )}

        {error && !project.floorPlanUrl && (
          <div className="error-banner" style={{marginTop:'8px'}}><AlertCircle size={14}/> {error}</div>
        )}

        <div className="info-box" style={{marginTop:'12px'}}>
          ไม่มีแปลน? กด "ถัดไป" แล้วเพิ่มห้องเองได้จากรายการมาตรฐาน 18 ห้อง
        </div>
      </div>

      <div className="nav-row">
        <div/>
        <button className="btn-primary" onClick={onNext}>
          เลือกห้องและโหลด →
        </button>
      </div>
    </div>
  );
}
