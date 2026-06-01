import { useRef } from 'react';
import { Printer, Download } from 'lucide-react';
import { CABLES, CB_STD, GND_TABLE, TEMP_K } from '../data/electrical';

const CAT_COLORS = { L:'#1D9E75', R:'#378ADD', A:'#EF9F27', H:'#E24B4A', K:'#D85A30', M:'#7F77DD', E:'#D4537E' };

export default function SLDPage({ project, circuits, mdbSize, onBack }) {
  const svgRef = useRef();

  const totVA = circuits.reduce((s, c) => s + c.tVA, 0);
  const I = totVA / 220;
  const Id = I * 1.25;
  const mCB = CB_STD.find(c => c >= Id) || 250;
  const feedCab = CABLES.find(c => (c.amp['B1'] || 0) * TEMP_K >= Id) || CABLES[CABLES.length - 1];

  const W = 800;
  const cols = circuits.length <= 8 ? 1 : circuits.length <= 16 ? 2 : circuits.length <= 24 ? 3 : 4;
  const perCol = Math.ceil(circuits.length / cols);
  const BOX_H = 52, GAP = 10, TOP_Y = 180;
  const colW = Math.floor((W - 40) / cols);
  const SVG_H = TOP_Y + perCol * (BOX_H + GAP) + 80;

  const projName = project?.name || 'โครงการ';
  const projDate = project?.date || new Date().toISOString().slice(0, 10);
  const standard = project?.standard || 'วสท. 2001-56';

  const handlePrint = () => {
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const w = window.open('', '_blank');
    w.document.write(`<!DOCTYPE html><html><head><title>Single Line Diagram — ${projName}</title>
    <style>body{margin:0;padding:16px;background:#fff}svg{max-width:100%}</style></head>
    <body>${svgEl.outerHTML}</body></html>`);
    w.document.close();
    w.onload = () => w.print();
  };

  const handleDownload = () => {
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const blob = new Blob([svgEl.outerHTML], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `SLD_${projName}.svg`; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="card">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'12px'}}>
          <div className="section-label">Single Line Diagram</div>
          <div style={{display:'flex',gap:'8px'}}>
            <button className="btn-sm" onClick={handlePrint}><Printer size={13}/> พิมพ์</button>
            <button className="btn-sm" onClick={handleDownload}><Download size={13}/> บันทึก SVG</button>
          </div>
        </div>

        <div style={{overflowX:'auto'}}>
          <svg ref={svgRef} viewBox={`0 0 ${W} ${SVG_H}`} xmlns="http://www.w3.org/2000/svg"
            style={{width:'100%',minWidth:'600px',background:'#fff',border:'1px solid #e0e0e0',borderRadius:'8px',fontFamily:'sans-serif'}}>

            {/* Title block */}
            <rect x="0" y="0" width={W} height="42" fill="#f8f9fa"/>
            <line x1="0" y1="42" x2={W} y2="42" stroke="#dee2e6" strokeWidth="0.5"/>
            <text x="16" y="16" fontSize="13" fontWeight="600" fill="#212529">{projName} — Single Line Diagram (SLD)</text>
            <text x="16" y="32" fontSize="10" fill="#6c757d">{standard} · {project?.system || '220V 1-Phase'} · Main CB {mCB}A · สายฟีดเดอร์ {feedCab.sz}mm² · {circuits.length} วงจร · {projDate}</text>
            <text x={W - 16} y="16" fontSize="10" fill="#6c757d" textAnchor="end">วิศวกร: {project?.engineer || '—'}</text>
            <text x={W - 16} y="30" fontSize="10" fill="#6c757d" textAnchor="end">MDB: {mdbSize} Poles</text>

            {/* Utility / Service entry */}
            <text x={W / 2} y="60" textAnchor="middle" fontSize="10" fill="#6c757d">การไฟฟ้า (PEA/MEA)</text>
            <line x1={W/2} y1="64" x2={W/2} y2="78" stroke="#888" strokeWidth="1.5"/>
            <rect x={W/2-30} y="78" width="60" height="20" rx="3" fill="none" stroke="#888" strokeWidth="1"/>
            <text x={W/2} y="91" textAnchor="middle" fontSize="9" fill="#555">Meter</text>
            <line x1={W/2} y1="98" x2={W/2} y2="108" stroke="#888" strokeWidth="1.5"/>

            {/* Main CB box */}
            <rect x={W/2-55} y="108" width="110" height="38" rx="5" fill="#E6F1FB" stroke="#378ADD" strokeWidth="1.5"/>
            <text x={W/2} y="122" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0C447C">MDB / Main CB</text>
            <text x={W/2} y="136" textAnchor="middle" fontSize="10" fill="#185FA5">CB {mCB}A MCCB · {feedCab.sz}mm²</text>
            <line x1={W/2} y1="146" x2={W/2} y2="156" stroke="#378ADD" strokeWidth="2"/>

            {/* Bus bar */}
            <line x1={20} y1="156" x2={W-20} y2="156" stroke="#378ADD" strokeWidth="2.5"/>
            <text x={24} y="152" fontSize="9" fill="#6c757d">Bus L/N 220V</text>

            {/* Earth symbol */}
            <line x1={W-30} y1="156" x2={W-30} y2="168" stroke="#1D9E75" strokeWidth="1.5"/>
            <line x1={W-40} y1="168" x2={W-20} y2="168" stroke="#1D9E75" strokeWidth="1.5"/>
            <line x1={W-37} y1="172" x2={W-23} y2="172" stroke="#1D9E75" strokeWidth="1"/>
            <line x1={W-34} y1="176" x2={W-26} y2="176" stroke="#1D9E75" strokeWidth="0.8"/>
            <text x={W-30} y="186" textAnchor="middle" fontSize="9" fill="#1D9E75">Earth ≤5Ω</text>

            {/* Circuit branches */}
            {circuits.map((c, ci) => {
              const col = Math.floor(ci / perCol);
              const row = ci % perCol;
              const cx = 20 + col * colW + colW / 2;
              const topY2 = TOP_Y;
              const boxY = topY2 + row * (BOX_H + GAP);
              const busConnX = Math.max(20, Math.min(W - 20, cx));
              const color = CAT_COLORS[c.items[0]?.it?.cat] || '#888780';
              const gnd = GND_TABLE[c.selCB] || 6;
              const shortName = c.name.length > 20 ? c.name.slice(0, 19) + '…' : c.name;

              return (
                <g key={c.id}>
                  {/* Drop line from bus */}
                  <line x1={busConnX} y1="156" x2={busConnX} y2={boxY} stroke={color} strokeWidth="0.8" strokeDasharray="3,2" opacity="0.6"/>

                  {/* CB symbol (rectangle on line) */}
                  <rect x={busConnX-5} y={boxY-10} width="10" height="8" rx="1" fill="white" stroke={color} strokeWidth="1"/>
                  <text x={busConnX} y={boxY-3} textAnchor="middle" fontSize="7" fill={color}>CB</text>

                  {/* Circuit box */}
                  <rect x={cx - colW/2 + 4} y={boxY} width={colW - 8} height={BOX_H} rx="4" fill="white" stroke={color} strokeWidth="1"/>
                  <text x={cx} y={boxY+13} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#212529">{shortName}</text>
                  <text x={cx} y={boxY+24} textAnchor="middle" fontSize="9" fill={color}>CB {c.selCB}A · {c.selCable}mm²</text>
                  <text x={cx} y={boxY+35} textAnchor="middle" fontSize="8.5" fill="#6c757d">{Math.round(c.tVA)} VA · I={c.I.toFixed(1)}A</text>
                  <text x={cx} y={boxY+46} textAnchor="middle" fontSize="8" fill="#1D9E75">PE: {gnd}mm² (เหลือง-เขียว)</text>
                </g>
              );
            })}

            {/* Legend */}
            <rect x="10" y={SVG_H - 30} width={W - 20} height="22" fill="#f8f9fa" rx="4"/>
            {Object.entries(CAT_COLORS).map(([cat, color], i) => {
              const labels = { L:'แสงสว่าง', R:'เต้ารับ', A:'แอร์', H:'น้ำอุ่น', K:'ครัว', M:'มอเตอร์', E:'พิเศษ' };
              return (
                <g key={cat}>
                  <rect x={18 + i * 100} y={SVG_H - 23} width="8" height="8" fill={color} rx="1"/>
                  <text x={30 + i * 100} y={SVG_H - 16} fontSize="9" fill="#555">{labels[cat]}</text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      <div className="nav-row">
        <button className="btn-secondary" onClick={onBack}>← Main CB</button>
        <button className="btn-primary" onClick={handlePrint}><Printer size={14}/> พิมพ์ / บันทึก</button>
      </div>
    </div>
  );
}
