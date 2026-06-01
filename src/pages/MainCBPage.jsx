import { CABLES, CB_STD, GND_TABLE, TEMP_K } from '../data/electrical';

const MDB_SIZES = [8, 12, 16, 20, 24, 32, 40, 48];

export default function MainCBPage({ project, circuits, mdbSize, setMdbSize, onNext, onBack }) {
  const totVA = circuits.reduce((s, c) => s + c.tVA, 0);
  const I = totVA / 220;
  const Id = I * 1.25;
  const IdFuture = Id * 1.25;
  const mCB = CB_STD.find(c => c >= Id) || 250;
  const fCB = CB_STD.find(c => c >= IdFuture) || 250;
  const feedCab = CABLES.find(c => (c.amp['B1'] || 0) * TEMP_K >= Id) || CABLES[CABLES.length - 1];
  const fFeedCab = CABLES.find(c => (c.amp['B1'] || 0) * TEMP_K >= IdFuture) || CABLES[CABLES.length - 1];
  const mGND = GND_TABLE[mCB] || 35;
  const txKVA = Math.ceil(totVA / 1000 / 0.85 / 5) * 5 || 5;
  const minSlots = circuits.length;

  return (
    <div>
      <div className="card highlight-card">
        <div className="section-label" style={{fontSize:'15px'}}>📊 Main Distribution Board (MDB)</div>

        <div className="metric-grid" style={{marginBottom:'1rem'}}>
          <div className="metric-card hi"><div className="metric-label">VA รวม</div><div className="metric-val">{Math.round(totVA).toLocaleString()}</div><div className="metric-unit">VA</div></div>
          <div className="metric-card"><div className="metric-label">I รวม</div><div className="metric-val">{I.toFixed(1)}</div><div className="metric-unit">A</div></div>
          <div className="metric-card"><div className="metric-label">Id × 1.25</div><div className="metric-val">{Id.toFixed(1)}</div><div className="metric-unit">A</div></div>
          <div className="metric-card"><div className="metric-label">วงจรทั้งหมด</div><div className="metric-val">{circuits.length}</div><div className="metric-unit">วงจร</div></div>
        </div>

        <div className="grid-2">
          <div>
            <div className="sub-label">Main Circuit Breaker</div>
            <div className="rcrd">
              <div className="rrow"><span className="rlbl">Main CB ปัจจุบัน</span><span className="rval ok" style={{fontSize:'16px'}}>CB {mCB} A MCCB</span></div>
              <div className="rrow"><span className="rlbl">Main CB + Future 25%</span><span className="rval warn">CB {fCB} A MCCB</span></div>
              <div className="rrow"><span className="rlbl">Breaking Capacity</span><span className="rval">{mCB <= 63 ? '6' : '10'} kA</span></div>
              <div className="rrow"><span className="rlbl">สายฟีดเดอร์ (L/N)</span><span className="rval">{feedCab.sz} mm² THW</span></div>
              <div className="rrow"><span className="rlbl">สายฟีดเดอร์ (Future)</span><span className="rval">{fFeedCab.sz} mm² THW</span></div>
              <div className="rrow"><span className="rlbl">หม้อแปลงแนะนำ</span><span className="rval">{txKVA} kVA</span></div>
            </div>
          </div>
          <div>
            <div className="sub-label">สายดิน / PE (IEC 60364 / วสท.)</div>
            <div className="rcrd">
              <div className="rrow"><span className="rlbl">PE Main ≥</span><span className="rval ok">{mGND} mm² (เหลือง-เขียว)</span></div>
              <div className="rrow"><span className="rlbl">L Phase</span><span className="rval">สีแดง</span></div>
              <div className="rrow"><span className="rlbl">N Neutral</span><span className="rval">สีฟ้า</span></div>
              <div className="rrow"><span className="rlbl">PE Ground</span><span className="rval">สีเหลือง-เขียว</span></div>
              <div className="rrow"><span className="rlbl">Earth Rod</span><span className="rval">Cu 16mm∅ × 2.4m</span></div>
              <div className="rrow"><span className="rlbl">ความต้านทานดิน</span><span className="rval">≤ 5 Ω (วสท.)</span></div>
            </div>
          </div>
        </div>

        <div className="sep"/>

        <div className="sub-label">ขนาด MDB — จำนวน Breaker Poles (ต้องการอย่างน้อย {minSlots} poles)</div>
        <div className="mdb-opts">
          {MDB_SIZES.map(s => (
            <button key={s} onClick={() => setMdbSize(s)}
              className={`mdb-btn${s === mdbSize ? ' on' : ''}${s < minSlots ? ' disabled' : ''}`}
              disabled={s < minSlots}>
              {s} Poles
              {s < minSlots && <span className="badge-err">ไม่พอ</span>}
              {s === mdbSize && s >= minSlots && <span className="badge-sel">✓</span>}
            </button>
          ))}
        </div>
        <div className="hint-text">MDB ที่เลือก: {mdbSize} Poles — ใช้ {minSlots} / เหลือ {mdbSize - minSlots} สำรอง</div>

        <div className="sep"/>

        <div className="sub-label">ตารางสรุปวงจรทั้งหมด</div>
        <div style={{overflowX:'auto'}}>
          <table className="summary-table">
            <thead>
              <tr><th>วงจร</th><th>VA</th><th>I (A)</th><th>Id (A)</th><th>สาย L/N</th><th>CB</th><th>PE</th></tr>
            </thead>
            <tbody>
              {circuits.map(c => (
                <tr key={c.id}>
                  <td>{c.name}{c.ded&&<span className="badge-ded" style={{marginLeft:'4px'}}>เดี่ยว</span>}</td>
                  <td>{Math.round(c.tVA)}</td>
                  <td>{c.I.toFixed(1)}</td>
                  <td>{c.Id.toFixed(1)}</td>
                  <td>{c.selCable} mm²</td>
                  <td className="ok">CB {c.selCB}A</td>
                  <td className="ok">{GND_TABLE[c.selCB]||6} mm²</td>
                </tr>
              ))}
              <tr className="total-row">
                <td><strong>รวม</strong></td>
                <td><strong>{Math.round(totVA).toLocaleString()}</strong></td>
                <td><strong>{I.toFixed(1)}</strong></td>
                <td><strong>{Id.toFixed(1)}</strong></td>
                <td><strong>{feedCab.sz} mm²</strong></td>
                <td className="ok"><strong>CB {mCB}A</strong></td>
                <td className="ok"><strong>{mGND} mm²</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="nav-row">
        <button className="btn-secondary" onClick={onBack}>← แก้ไขวงจร</button>
        <button className="btn-primary" onClick={onNext}>Single Line Diagram →</button>
      </div>
    </div>
  );
}
