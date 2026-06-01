import { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { LOAD_CATALOG, CABLES, CB_STD, GND_TABLE, calcCircuit, METHOD, TEMP_K, GROUP_K } from '../data/electrical';

function buildCircuits(rooms) {
  const circuits = [];
  const lightItems = [], receptItems = [], dedItems = [];
  const dK = TEMP_K * GROUP_K;

  Object.values(rooms).forEach(r => {
    Object.entries(r.qty || {}).forEach(([lid, qty]) => {
      if (!qty) return;
      const it = LOAD_CATALOG[lid]; if (!it) return;
      const entry = { lid, it, qty, roomName: r.name, roomIcon: r.icon };
      if (it.ded) {
        for (let i = 0; i < qty; i++) dedItems.push({ ...entry, qty: 1 });
      } else if (it.cat === 'L') lightItems.push(entry);
      else receptItems.push(entry);
    });
  });

  const groupItems = (items, prefix, maxPer = 8) => {
    let circ = [], cnt = 0, cNum = 1;
    items.forEach(entry => {
      let rem = entry.qty;
      while (rem > 0) {
        const take = Math.min(rem, maxPer - cnt);
        if (take > 0) { circ.push({ ...entry, qty: take }); cnt += take; rem -= take; }
        if (cnt >= maxPer) {
          const calc = calcCircuit(circ);
          circuits.push({ id: `${prefix}_${cNum}`, name: `${prefix} C${cNum}`, items: circ, ded: false, ...calc, selCable: calc.recCable, selCB: calc.recCB, method: METHOD, tempK: TEMP_K, groupK: GROUP_K });
          circ = []; cnt = 0; cNum++;
        }
      }
    });
    if (circ.length) {
      const calc = calcCircuit(circ);
      circuits.push({ id: `${prefix}_${cNum}`, name: `${prefix} C${cNum}`, items: circ, ded: false, ...calc, selCable: calc.recCable, selCB: calc.recCB, method: METHOD, tempK: TEMP_K, groupK: GROUP_K });
    }
  };

  groupItems(lightItems, 'แสงสว่าง');
  groupItems(receptItems, 'เต้ารับ');
  dedItems.forEach((entry, i) => {
    const calc = calcCircuit([entry]);
    const name = `${entry.roomIcon} ${entry.it.name}`;
    circuits.push({ id: `ded_${i}`, name, items: [entry], ded: true, ...calc, selCable: calc.recCable, selCB: calc.recCB, method: METHOD, tempK: TEMP_K, groupK: GROUP_K });
  });

  return circuits;
}

export default function CircuitsPage({ rooms, circuits, setCircuits, onNext, onBack }) {
  const [expanded, setExpanded] = useState({});

  useEffect(() => {
    setCircuits(buildCircuits(rooms));
  }, [rooms]);

  const setCable = (ci, sz) => {
    setCircuits(prev => prev.map((c, i) => {
      if (i !== ci) return c;
      const dK = c.tempK * c.groupK;
      const cab = CABLES.find(x => x.sz === sz);
      const Izd = cab ? (cab.amp[c.method] || 0) * dK : 0;
      const newCB = CB_STD.find(cb => cb >= c.Id && cb <= Izd) || c.selCB;
      return { ...c, selCable: sz, selCB: newCB };
    }));
  };

  const setCB = (ci, cb) => {
    setCircuits(prev => prev.map((c, i) => i === ci ? { ...c, selCB: cb } : c));
  };

  const tog = (id) => setExpanded(p => ({ ...p, [id]: !p[id] }));

  return (
    <div>
      <div className="info-box">
        {circuits.length} วงจร — I = VA ÷ 220 · Id = I × 1.25 (มอเตอร์ × 1.5) · เลือกสายให้ Iz (derated) ≥ Id
      </div>

      {circuits.map((c, ci) => {
        const dK = c.tempK * c.groupK;
        const cabObj = CABLES.find(x => x.sz === c.selCable);
        const Izd = cabObj ? (cabObj.amp[c.method] || 0) * dK : 0;
        const pass = Izd >= c.selCB && c.selCB >= c.Id;
        const isOpen = expanded[c.id];

        return (
          <div key={c.id} className="circ-card">
            <div className="circ-head" onClick={() => tog(c.id)}>
              <div>
                <div className="circ-title">
                  {c.name}
                  {c.ded && <span className="badge-ded" style={{marginLeft:'6px'}}>วงจรเดี่ยว</span>}
                </div>
                <div className="circ-sub">{Math.round(c.tVA)} VA · I {c.I.toFixed(1)}A · Id {c.Id.toFixed(1)}A</div>
              </div>
              <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
                <span className="circ-result">{c.selCable}mm² · CB{c.selCB}A</span>
                <span className={`status-badge ${pass?'status-ok':'status-warn'}`}>{pass?'✓':'⚠'}</span>
                {isOpen ? <ChevronUp size={14}/> : <ChevronDown size={14}/>}
              </div>
            </div>

            {isOpen && (
              <div className="circ-body">
                <div className="circ-items">
                  {c.items.map((item, ii) => (
                    <span key={ii} className="circ-item-tag">{item.it.icon} {item.it.name} ×{item.qty} ({item.roomName})</span>
                  ))}
                </div>

                <div className="circ-grid">
                  <div>
                    <div className="sub-label">เลือกขนาดสาย IEC — Iz derated = Amp × {(dK).toFixed(3)}</div>
                    <div className="cable-opts">
                      {CABLES.map(cab => {
                        const iz = (cab.amp[c.method] || 0) * dK;
                        const ok = iz >= c.Id;
                        const on = cab.sz === c.selCable;
                        return (
                          <button key={cab.sz} disabled={!ok} onClick={() => setCable(ci, cab.sz)}
                            className={`cable-btn${on?' on':''}${!ok?' disabled':''}`}>
                            {cab.sz}mm²
                            <span className="cable-amp">{iz.toFixed(0)}A</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="sub-label" style={{marginTop:'10px'}}>เลือก Circuit Breaker — Id ≤ CB ≤ Iz</div>
                    <div className="cb-opts">
                      {CB_STD.map(cb => {
                        const ok = cb >= c.Id && cb <= Izd;
                        const on = cb === c.selCB;
                        return (
                          <button key={cb} disabled={!ok} onClick={() => setCB(ci, cb)}
                            className={`cb-btn${on?' on':''}${!ok?' disabled':''}`}>
                            {cb}A
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rcrd" style={{margin:0}}>
                    <div className="rrow"><span className="rlbl">VA</span><span className="rval">{Math.round(c.tVA)} VA</span></div>
                    <div className="rrow"><span className="rlbl">กระแส I</span><span className="rval">{c.I.toFixed(2)} A</span></div>
                    <div className="rrow"><span className="rlbl">Id = I × {c.factor}</span><span className="rval">{c.Id.toFixed(2)} A</span></div>
                    <div className="rrow"><span className="rlbl">Iz derated</span><span className="rval">{Izd.toFixed(1)} A</span></div>
                    <div className="rrow"><span className="rlbl">สาย</span><span className="rval ok">{c.selCable} mm²</span></div>
                    <div className="rrow"><span className="rlbl">CB</span><span className="rval ok">CB {c.selCB} A</span></div>
                    <div className="rrow"><span className="rlbl">PE (สายดิน)</span><span className="rval">{GND_TABLE[c.selCB]||6} mm²</span></div>
                    <div className="rrow"><span className="rlbl">ท่อ EMT</span><span className="rval">{cabObj?.conduit||'—'}</span></div>
                    <div className="rrow"><span className="rlbl">สถานะ</span><span className={`rval ${pass?'ok':'warn'}`}>{pass?'✓ ผ่าน':'⚠ ตรวจสอบ'}</span></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}

      <div className="nav-row">
        <button className="btn-secondary" onClick={onBack}>← แก้ไขโหลด</button>
        <button className="btn-primary" onClick={onNext}>Main CB & MDB →</button>
      </div>
    </div>
  );
}
