export const CABLES = [
  { sz: 1.5, amp: { A1:14, A2:13, B1:17, B2:15, C:19, D1:22, D2:25, E:22, F:23 }, R: 12.1,  conduit: '3/4"' },
  { sz: 2.5, amp: { A1:18, A2:17, B1:23, B2:20, C:26, D1:29, D2:33, E:30, F:31 }, R: 7.41,  conduit: '3/4"' },
  { sz: 4,   amp: { A1:24, A2:22, B1:31, B2:27, C:35, D1:38, D2:44, E:40, F:42 }, R: 4.61,  conduit: '3/4"' },
  { sz: 6,   amp: { A1:31, A2:28, B1:40, B2:34, C:46, D1:47, D2:56, E:51, F:54 }, R: 3.08,  conduit: '1"'   },
  { sz: 10,  amp: { A1:41, A2:37, B1:54, B2:46, C:63, D1:63, D2:73, E:69, F:75 }, R: 1.83,  conduit: '1"'   },
  { sz: 16,  amp: { A1:54, A2:48, B1:73, B2:62, C:85, D1:81, D2:95, E:94, F:100}, R: 1.15,  conduit: '1-1/4"'},
  { sz: 25,  amp: { A1:70, A2:62, B1:95, B2:80, C:112,D1:104,D2:121,E:119,F:127}, R: 0.727, conduit: '1-1/2"'},
  { sz: 35,  amp: { A1:86, A2:77, B1:117,B2:99, C:138,D1:125,D2:146,E:148,F:158}, R: 0.524, conduit: '2"'   },
  { sz: 50,  amp: { A1:104,A2:92, B1:141,B2:118,C:168,D1:148,D2:173,E:180,F:192}, R: 0.387, conduit: '2"'   },
];

export const CB_STD = [6,10,15,16,20,25,32,40,50,63,80,100,125,160,200,250];

export const GND_TABLE = {
  6:6, 10:6, 15:6, 16:6, 20:4, 25:4, 32:6,
  40:10, 50:10, 63:16, 80:25, 100:35, 125:35, 160:50, 200:70, 250:95,
};

export const LOAD_CATALOG = {
  // Lighting
  led_dl9:     { name:'LED Downlight 9W',     w:9,    pf:0.90, lm:810,  factor:1.25, ded:false, cat:'L', icon:'💡' },
  led_dl15:    { name:'LED Downlight 15W',    w:15,   pf:0.90, lm:1450, factor:1.25, ded:false, cat:'L', icon:'💡' },
  led_dl18:    { name:'LED Downlight 18W',    w:18,   pf:0.90, lm:1800, factor:1.25, ded:false, cat:'L', icon:'💡' },
  led_panel18: { name:'LED Panel 18W',        w:18,   pf:0.90, lm:1620, factor:1.25, ded:false, cat:'L', icon:'⬜' },
  led_panel36: { name:'LED Panel 36W',        w:36,   pf:0.90, lm:3240, factor:1.25, ded:false, cat:'L', icon:'⬜' },
  led_bulb9:   { name:'LED Bulb 9W',          w:9,    pf:0.90, lm:850,  factor:1.25, ded:false, cat:'L', icon:'💡' },
  led_tube18:  { name:'LED Tube T8 18W',      w:18,   pf:0.90, lm:1800, factor:1.25, ded:false, cat:'L', icon:'🌡' },
  led_spot7:   { name:'LED Spotlight 7W',     w:7,    pf:0.85, lm:560,  factor:1.25, ded:false, cat:'L', icon:'🔦' },
  // Receptacles
  rec_gen:     { name:'เต้ารับทั่วไป 2P+E',  w:150,  pf:0.90, factor:1.25, ded:false, cat:'R', icon:'🔌' },
  rec_tv:      { name:'ทีวี/Entertainment',   w:200,  pf:0.90, factor:1.25, ded:false, cat:'R', icon:'📺' },
  rec_kitchen: { name:'เต้าครัว ~1500W',      w:1500, pf:0.95, factor:1.25, ded:true,  cat:'R', icon:'🔌' },
  rec_wash:    { name:'เครื่องซักผ้า',        w:2000, pf:0.85, factor:1.25, ded:true,  cat:'R', icon:'👕' },
  rec_dryer:   { name:'เครื่องอบผ้า',         w:2500, pf:0.95, factor:1.25, ded:true,  cat:'R', icon:'👕' },
  rec_fridge:  { name:'ตู้เย็น',              w:150,  pf:0.85, factor:1.25, ded:true,  cat:'R', icon:'🧊' },
  rec_pc:      { name:'คอมพิวเตอร์/UPS',      w:400,  pf:0.90, factor:1.25, ded:false, cat:'R', icon:'💻' },
  rec_outdoor: { name:'เต้าภายนอก/สวน',       w:200,  pf:0.90, factor:1.25, ded:false, cat:'R', icon:'🔌' },
  // Air Conditioning
  ac_9k:       { name:'แอร์ 9,000 BTU',       w:870,  pf:0.85, factor:1.25, ded:true,  cat:'A', icon:'❄️' },
  ac_12k:      { name:'แอร์ 12,000 BTU',      w:1130, pf:0.85, factor:1.25, ded:true,  cat:'A', icon:'❄️' },
  ac_18k:      { name:'แอร์ 18,000 BTU',      w:1700, pf:0.85, factor:1.25, ded:true,  cat:'A', icon:'❄️' },
  ac_24k:      { name:'แอร์ 24,000 BTU',      w:2260, pf:0.85, factor:1.25, ded:true,  cat:'A', icon:'❄️' },
  ac_36k:      { name:'แอร์ 36,000 BTU',      w:3380, pf:0.85, factor:1.25, ded:true,  cat:'A', icon:'❄️' },
  // Hot Water
  hw_instant35:{ name:'น้ำอุ่น Instant 3500W',w:3500, pf:1.00, factor:1.25, ded:true,  cat:'H', icon:'🚿' },
  hw_instant55:{ name:'น้ำอุ่น Instant 5500W',w:5500, pf:1.00, factor:1.25, ded:true,  cat:'H', icon:'🚿' },
  hw_tank:     { name:'น้ำร้อนแบบถัง 2000W',  w:2000, pf:1.00, factor:1.25, ded:true,  cat:'H', icon:'🪣' },
  hw_heatpump: { name:'ฮีทปั๊มน้ำร้อน',       w:900,  pf:0.85, factor:1.25, ded:true,  cat:'H', icon:'♨️' },
  // Kitchen
  kt_micro:    { name:'ไมโครเวฟ',             w:1000, pf:0.95, factor:1.25, ded:false, cat:'K', icon:'📦' },
  kt_oven:     { name:'เตาอบไฟฟ้า 2000W',     w:2000, pf:1.00, factor:1.25, ded:true,  cat:'K', icon:'🍕' },
  kt_rice:     { name:'หม้อหุงข้าว',           w:700,  pf:0.95, factor:1.25, ded:false, cat:'K', icon:'🍚' },
  kt_kettle:   { name:'กาต้มน้ำ 1500W',        w:1500, pf:1.00, factor:1.25, ded:false, cat:'K', icon:'☕' },
  kt_hood:     { name:'เครื่องดูดควัน',        w:200,  pf:0.80, factor:1.25, ded:false, cat:'K', icon:'💨' },
  kt_dishw:    { name:'เครื่องล้างจาน 1800W',  w:1800, pf:0.95, factor:1.25, ded:true,  cat:'K', icon:'🍽' },
  kt_induc:    { name:'เตาแม่เหล็ก 2000W',     w:2000, pf:0.95, factor:1.25, ded:true,  cat:'K', icon:'🍳' },
  // Motors
  mo_pump05:   { name:'ปั๊มน้ำ 0.5HP',         w:373,  pf:0.80, factor:1.50, ded:true,  cat:'M', icon:'💧' },
  mo_pump1:    { name:'ปั๊มน้ำ 1HP',            w:746,  pf:0.80, factor:1.50, ded:true,  cat:'M', icon:'💧' },
  mo_pump2:    { name:'ปั๊มน้ำ 2HP',            w:1492, pf:0.80, factor:1.50, ded:true,  cat:'M', icon:'💧' },
  mo_fan:      { name:'พัดลมดูดอากาศ',          w:100,  pf:0.80, factor:1.25, ded:false, cat:'M', icon:'🌀' },
  mo_gate:     { name:'มอเตอร์ประตูรั้ว',       w:200,  pf:0.80, factor:1.25, ded:true,  cat:'M', icon:'🚪' },
  // Special
  ev_74:       { name:'EV Charger 7.4kW',      w:7400, pf:0.95, factor:1.25, ded:true,  cat:'E', icon:'⚡' },
  ev_33:       { name:'EV Charger 3.3kW',      w:3300, pf:0.95, factor:1.25, ded:true,  cat:'E', icon:'⚡' },
  solar_5k:    { name:'Solar Inverter 5kW',    w:5000, pf:0.95, factor:1.25, ded:true,  cat:'E', icon:'☀️' },
};

export const ROOM_TEMPLATES = [
  { id:'bed1',    icon:'🛏',  name:'ห้องนอน 1',        defaultLoads:['led_dl9','rec_gen','ac_12k'] },
  { id:'bed2',    icon:'🛏',  name:'ห้องนอน 2',        defaultLoads:['led_dl9','rec_gen','ac_9k'] },
  { id:'bed3',    icon:'🛏',  name:'ห้องนอน 3',        defaultLoads:['led_dl9','rec_gen'] },
  { id:'master',  icon:'🛏',  name:'ห้องนอนใหญ่',      defaultLoads:['led_dl15','rec_gen','ac_18k','hw_instant35'] },
  { id:'living',  icon:'🛋',  name:'ห้องนั่งเล่น',     defaultLoads:['led_dl15','rec_gen','rec_tv','ac_18k'] },
  { id:'dining',  icon:'🍽',  name:'ห้องรับประทาน',    defaultLoads:['led_dl9','rec_gen'] },
  { id:'kitchen', icon:'🍳',  name:'ห้องครัว',         defaultLoads:['led_panel18','rec_kitchen','kt_rice','kt_kettle','kt_hood'] },
  { id:'bath1',   icon:'🚿',  name:'ห้องน้ำ 1',        defaultLoads:['led_dl9','hw_instant35','mo_fan'] },
  { id:'bath2',   icon:'🚿',  name:'ห้องน้ำ 2',        defaultLoads:['led_dl9','hw_instant35'] },
  { id:'bath3',   icon:'🚿',  name:'ห้องน้ำ 3',        defaultLoads:['led_dl9'] },
  { id:'garage',  icon:'🚗',  name:'โรงจอดรถ',         defaultLoads:['led_tube18','rec_gen','mo_gate','ev_74'] },
  { id:'laundry', icon:'👕',  name:'ห้องซักผ้า',       defaultLoads:['led_dl9','rec_wash','hw_tank'] },
  { id:'study',   icon:'📚',  name:'ห้องทำงาน/ห้องสมุด',defaultLoads:['led_panel18','rec_gen','rec_pc','ac_12k'] },
  { id:'corridor',icon:'🚶',  name:'ทางเดิน/บันได',   defaultLoads:['led_dl9'] },
  { id:'outdoor', icon:'🌳',  name:'ภายนอก/สวน',      defaultLoads:['rec_outdoor','mo_pump05'] },
  { id:'store',   icon:'📦',  name:'ห้องเก็บของ',      defaultLoads:['led_tube18'] },
  { id:'utility', icon:'🔧',  name:'ห้องเครื่อง/Utility',defaultLoads:['led_tube18','mo_pump1','hw_heatpump'] },
  { id:'maid',    icon:'🏠',  name:'ห้องพักคนรับใช้',  defaultLoads:['led_dl9','rec_gen','ac_9k'] },
];

export const LOAD_CATEGORIES = [
  { key:'L', label:'แสงสว่าง',      ids:['led_dl9','led_dl15','led_dl18','led_panel18','led_panel36','led_bulb9','led_tube18','led_spot7'] },
  { key:'R', label:'เต้ารับ',       ids:['rec_gen','rec_tv','rec_kitchen','rec_wash','rec_dryer','rec_fridge','rec_pc','rec_outdoor'] },
  { key:'A', label:'แอร์',          ids:['ac_9k','ac_12k','ac_18k','ac_24k','ac_36k'] },
  { key:'H', label:'น้ำอุ่น/ร้อน', ids:['hw_instant35','hw_instant55','hw_tank','hw_heatpump'] },
  { key:'K', label:'ครัว',          ids:['kt_micro','kt_oven','kt_rice','kt_kettle','kt_hood','kt_dishw','kt_induc'] },
  { key:'M', label:'มอเตอร์/ปั๊ม', ids:['mo_pump05','mo_pump1','mo_pump2','mo_fan','mo_gate'] },
  { key:'E', label:'พิเศษ',         ids:['ev_74','ev_33','solar_5k'] },
];

export const METHOD = 'B1';
export const TEMP_K = 0.94;
export const GROUP_K = 0.70;

export function calcCircuit(items, method = METHOD, tempK = TEMP_K, groupK = GROUP_K) {
  const dK = tempK * groupK;
  let tVA = 0;
  items.forEach(({ it, qty }) => { tVA += Math.round((it.w / it.pf) * qty); });
  const hasMotor = items.some(({ it }) => it.cat === 'M');
  const factor = hasMotor ? 1.50 : 1.25;
  const I = tVA / 220;
  const Id = I * factor;
  const recCab = CABLES.find(c => (c.amp[method] || 0) * dK >= Id) || CABLES[CABLES.length - 1];
  const Izd = (recCab.amp[method] || 0) * dK;
  const recCB = CB_STD.find(c => c >= Id && c <= Izd) || CB_STD[CB_STD.length - 1];
  return { tVA, I, Id, factor, recCable: recCab.sz, recCB, Izd };
}
