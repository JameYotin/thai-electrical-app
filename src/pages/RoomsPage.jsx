import { useState } from 'react';
import { Plus, ChevronDown, ChevronUp } from 'lucide-react';
import { ROOM_TEMPLATES, LOAD_CATALOG, LOAD_CATEGORIES } from '../data/electrical';

export default function RoomsPage({ rooms, setRooms, onNext, onBack }) {
  const [activeRoom, setActiveRoom] = useState(null);
  const [expandedCats, setExpandedCats] = useState({ L: true, R: true, A: true, H: true, K: true, M: true, E: false });

  const getRoomVA = (rid) => {
    const r = rooms[rid];
    if (!r) return 0;
    return Object.entries(r.qty || {}).reduce((s, [lid, q]) => {
      const it = LOAD_CATALOG[lid];
      return s + (it && q > 0 ? Math.round((it.w / it.pf) * q) : 0);
    }, 0);
  };

  const chQty = (rid, lid, delta) => {
    setRooms(prev => {
      const r = { ...prev[rid], qty: { ...prev[rid].qty } };
      r.qty[lid] = Math.max(0, (r.qty[lid] || 0) + delta);
      return { ...prev, [rid]: r };
    });
  };

  const addPresetRoom = (tpl) => {
    const id = tpl.id + '_' + Date.now();
    const qty = {};
    tpl.defaultLoads.forEach(lid => { qty[lid] = 1; });
    setRooms(prev => ({ ...prev, [id]: { ...tpl, id, qty, enabled: true } }));
    setActiveRoom(id);
  };

  const addCustomRoom = () => {
    const name = prompt('ชื่อห้อง:');
    if (!name) return;
    const id = 'custom_' + Date.now();
    setRooms(prev => ({ ...prev, [id]: { id, icon: '🏠', name, qty: {}, enabled: true } }));
    setActiveRoom(id);
  };

  const removeRoom = (rid) => {
    setRooms(prev => { const n = { ...prev }; delete n[rid]; return n; });
    if (activeRoom === rid) setActiveRoom(null);
  };

  const totalVA = Object.keys(rooms).reduce((s, rid) => s + getRoomVA(rid), 0);

  return (
    <div>
      <div className="card">
        <div className="section-label">เลือกห้อง — กดห้องเพื่อแก้ไขโหลด</div>

        {/* Existing rooms */}
        {Object.keys(rooms).length > 0 && (
          <div className="room-grid">
            {Object.values(rooms).map(r => {
              const va = getRoomVA(r.id);
              const isActive = activeRoom === r.id;
              return (
                <div key={r.id} className={`room-card${isActive?' active':''}${va>0?' has-load':''}`} onClick={() => setActiveRoom(isActive ? null : r.id)}>
                  <span className="room-icon">{r.icon}</span>
                  <div className="room-name">{r.name}</div>
                  <div className="room-va">{va > 0 ? `${Math.round(va).toLocaleString()} VA` : 'ไม่มีโหลด'}</div>
                  <button className="room-del" onClick={e=>{e.stopPropagation();removeRoom(r.id)}}>×</button>
                </div>
              );
            })}
          </div>
        )}

        {/* Add room presets */}
        <details className="preset-section">
          <summary className="preset-summary"><Plus size={13}/> เพิ่มห้องจากรายการมาตรฐาน</summary>
          <div className="room-grid" style={{marginTop:'8px'}}>
            {ROOM_TEMPLATES.map(tpl => (
              <div key={tpl.id} className="room-card add-card" onClick={() => addPresetRoom(tpl)}>
                <span className="room-icon">{tpl.icon}</span>
                <div className="room-name">{tpl.name}</div>
                <div className="room-va" style={{color:'var(--color-text-info)'}}>+ เพิ่ม</div>
              </div>
            ))}
          </div>
          <button className="btn-sm" style={{marginTop:'8px'}} onClick={addCustomRoom}><Plus size={12}/> ห้องกำหนดเอง</button>
        </details>
      </div>

      {/* Load editor for active room */}
      {activeRoom && rooms[activeRoom] && (
        <div className="card" key={activeRoom}>
          <div className="section-label">{rooms[activeRoom].icon} โหลดใน{rooms[activeRoom].name}</div>
          {LOAD_CATEGORIES.map(cat => (
            <div key={cat.key} className="cat-section">
              <button className="cat-toggle" onClick={() => setExpandedCats(p=>({...p,[cat.key]:!p[cat.key]}))}>
                <span className="cat-label">{cat.label}</span>
                {expandedCats[cat.key] ? <ChevronUp size={13}/> : <ChevronDown size={13}/>}
              </button>
              {expandedCats[cat.key] && (
                <div className="load-list">
                  {cat.ids.map(lid => {
                    const it = LOAD_CATALOG[lid];
                    if (!it) return null;
                    const q = rooms[activeRoom].qty[lid] || 0;
                    const va = q > 0 ? Math.round((it.w / it.pf) * q) : 0;
                    return (
                      <div key={lid} className={`load-item${q > 0 ? ' active-load' : ''}`}>
                        <div className="load-info">
                          <div className="load-name">{it.icon} {it.name} {it.ded && <span className="badge-ded">วงจรเดี่ยว</span>}</div>
                          <div className="load-spec">{it.w}W · PF {it.pf}{it.cat==='M'?' · ×1.5':''}</div>
                        </div>
                        <div className="qty-ctrl">
                          <button onClick={() => chQty(activeRoom, lid, -1)}>−</button>
                          <span>{q}</span>
                          <button onClick={() => chQty(activeRoom, lid, 1)}>+</button>
                        </div>
                        <div className="load-va">{q > 0 ? `${va} VA` : '—'}</div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Summary */}
      <div className="rcrd">
        <div className="section-label">สรุปโหลดทั้งบ้าน</div>
        <div className="metric-grid">
          <div className="metric-card hi"><div className="metric-label">VA รวม</div><div className="metric-val">{Math.round(totalVA).toLocaleString()}</div><div className="metric-unit">VA</div></div>
          <div className="metric-card"><div className="metric-label">ห้องทั้งหมด</div><div className="metric-val">{Object.keys(rooms).length}</div><div className="metric-unit">ห้อง</div></div>
          <div className="metric-card"><div className="metric-label">ห้องมีโหลด</div><div className="metric-val">{Object.keys(rooms).filter(rid=>getRoomVA(rid)>0).length}</div><div className="metric-unit">ห้อง</div></div>
        </div>
        {Object.keys(rooms).filter(rid=>getRoomVA(rid)>0).map(rid => (
          <div key={rid} className="sum-row">
            <span>{rooms[rid].icon} {rooms[rid].name}</span>
            <span>{Math.round(getRoomVA(rid)).toLocaleString()} VA</span>
          </div>
        ))}
      </div>

      <div className="nav-row">
        <button className="btn-secondary" onClick={onBack}>← แปลน</button>
        <button className="btn-primary" onClick={onNext}>คำนวณวงจร →</button>
      </div>
    </div>
  );
}
