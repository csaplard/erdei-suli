// Saját rajzok SVG-ben: a két segítő, az erdő és a virágok.
function bear(mood = 'happy') {
  const sleep = mood === 'sleep', wow = mood === 'wow';
  return `<svg viewBox="0 0 220 260" class="char" aria-hidden="true">
  <ellipse cx="110" cy="250" rx="78" ry="9" fill="#17352f" opacity=".25"/>
  <ellipse cx="70" cy="236" rx="27" ry="17" fill="#7a4a2b"/><ellipse cx="150" cy="236" rx="27" ry="17" fill="#6b3f24"/>
  <ellipse cx="110" cy="182" rx="64" ry="62" fill="#8d5733"/><path d="M110 120a64 62 0 0 1 0 124c34-22 34-102 0-124z" fill="#7a4a2b" opacity=".55"/>
  <ellipse cx="106" cy="190" rx="39" ry="42" fill="#e0b184"/>
  <g class="arm"><ellipse cx="45" cy="168" rx="17" ry="33" transform="rotate(24 45 168)" fill="#8d5733"/></g>
  <ellipse cx="174" cy="170" rx="17" ry="33" transform="rotate(-24 174 170)" fill="#7a4a2b"/>
  <circle cx="58" cy="42" r="22" fill="#8d5733"/><circle cx="58" cy="43" r="12" fill="#e0b184"/>
  <circle cx="162" cy="42" r="22" fill="#7a4a2b"/><circle cx="162" cy="43" r="12" fill="#cf9c6d"/>
  <ellipse cx="110" cy="82" rx="67" ry="59" fill="#9a6138"/><path d="M128 26a67 59 0 0 1 0 113c42-12 60-90 0-113z" fill="#7a4a2b" opacity=".4"/>
  <ellipse cx="110" cy="101" rx="33" ry="25" fill="#efc79b"/>
  <ellipse cx="110" cy="89" rx="12" ry="8.5" fill="#33211a"/><ellipse cx="106" cy="86" rx="4" ry="2" fill="#fff" opacity=".6"/>
  ${sleep ? '<path d="M72 76q10 8 20 0M128 76q10 8 20 0" stroke="#33211a" stroke-width="4.5" fill="none" stroke-linecap="round"/>'
    : '<g class="eyes"><circle cx="82" cy="73" r="8.5" fill="#33211a"/><circle cx="138" cy="73" r="8.5" fill="#33211a"/><circle cx="85" cy="70" r="3" fill="#fff"/><circle cx="141" cy="70" r="3" fill="#fff"/></g>'}
  <circle cx="61" cy="96" r="9" fill="#e98a6a" opacity=".55"/><circle cx="159" cy="96" r="9" fill="#e98a6a" opacity=".55"/>
  ${wow ? '<ellipse cx="110" cy="113" rx="9" ry="10" fill="#7d2f2a"/>' : '<path d="M97 106q13 14 26 0" stroke="#33211a" stroke-width="4" fill="none" stroke-linecap="round"/>'}
  <path d="M66 134q44 26 90-2l-4 17q-42 22-83 2z" fill="#2f8f86"/><path d="M76 145l-10 42 20-3 9-34z" fill="#247a72"/>
  </svg>`;
}
function fox(mood = 'happy') {
  const sleep = mood === 'sleep', wow = mood === 'wow';
  return `<svg viewBox="0 0 220 260" class="char" aria-hidden="true">
  <ellipse cx="110" cy="250" rx="78" ry="9" fill="#17352f" opacity=".25"/>
  <g class="tail"><path d="M152 226c52 6 72-42 50-92-6 30-24 42-48 46z" fill="#e8702a"/><path d="M202 134c13 30 10 52-3 68-6-16-4-44 3-68z" fill="#fff3e2"/></g>
  <path d="M66 240c-8-60 10-104 44-104s54 44 46 104z" fill="#ee7b33"/><path d="M118 137c30 6 45 48 38 103h-26c10-40 6-80-12-103z" fill="#d1601f" opacity=".7"/>
  <path d="M84 240c-6-46 8-78 26-78s32 32 26 78z" fill="#fff3e2"/>
  <g class="arm"><path d="M72 160c-22 4-34 24-30 46 12 4 22-2 26-12z" fill="#ee7b33"/><path d="M42 206c-1-8 0-14 3-19l22 9c-4 8-13 13-25 10z" fill="#4a2a20"/></g>
  <ellipse cx="86" cy="240" rx="21" ry="11" fill="#4a2a20"/><ellipse cx="136" cy="240" rx="21" ry="11" fill="#3b2019"/>
  <path d="M40 74L42 8 92 38z" fill="#ee7b33"/><path d="M49 56l2-31 24 15z" fill="#4a2a20"/>
  <path d="M180 74L178 8 128 38z" fill="#d1601f"/><path d="M171 56l-2-31-24 15z" fill="#4a2a20"/>
  <path d="M110 26c46 0 74 28 74 58 0 26-40 60-74 62-34-2-74-36-74-62 0-30 28-58 74-58z" fill="#f2843b"/>
  <path d="M36 88c22-6 44 2 58 24 6 10 10 20 16 34-34-2-70-32-74-58zM184 88c-22-6-44 2-58 24-6 10-10 20-16 34 34-2 70-32 74-58z" fill="#fff3e2"/>
  <ellipse cx="110" cy="128" rx="11" ry="8" fill="#33211a"/><ellipse cx="107" cy="125" rx="3.5" ry="2" fill="#fff" opacity=".6"/>
  ${sleep ? '<path d="M68 84q10 8 20 0M132 84q10 8 20 0" stroke="#33211a" stroke-width="4.5" fill="none" stroke-linecap="round"/>'
    : '<g class="eyes"><ellipse cx="79" cy="82" rx="8" ry="9.5" fill="#33211a"/><ellipse cx="141" cy="82" rx="8" ry="9.5" fill="#33211a"/><circle cx="82" cy="78" r="3" fill="#fff"/><circle cx="144" cy="78" r="3" fill="#fff"/></g>'}
  ${wow ? '<ellipse cx="110" cy="144" rx="7" ry="8" fill="#7d2f2a"/>' : '<path d="M98 139q12 11 24 0" stroke="#33211a" stroke-width="3.6" fill="none" stroke-linecap="round"/>'}
  <path d="M70 146q40 24 80 0l-3 16q-37 18-74 0z" fill="#7b3fa0"/>
  </svg>`;
}
const drawChar = (who, mood) => (who === 'misi' ? bear : fox)(mood);

function forest() {
  const pine = (x, y, h, c) => `<path d="M${x} ${y - h}l${h * .2} ${h * .36}h${-h * .07}l${h * .16} ${h * .3}h${-h * .08}l${h * .14} ${h * .34}h${-h * .7}l${h * .14} ${-h * .34}h${-h * .08}l${h * .16} ${-h * .3}h${-h * .07}z" fill="${c}"/>`;
  const round = (x, y, r, c, d) => `<rect x="${x - r * .13}" y="${y - r}" width="${r * .26}" height="${r}" fill="#6a4630"/><circle cx="${x}" cy="${y - r * 1.5}" r="${r}" fill="${c}"/><path d="M${x + r * .2} ${y - r * 2.45}a${r} ${r} 0 0 1 0 ${r * 1.9}c${r * .55} ${-r * .5} ${r * .5} ${-r * 1.4} 0 ${-r * 1.9}z" fill="${d}"/>`;
  const far = Array.from({ length: 22 }, (_, i) => pine(i * 76 - 10, 545 + (i * 37 % 30), 170 + (i * 53 % 90), '#8fbfae')).join('');
  const mid = Array.from({ length: 13 }, (_, i) => pine(i * 132 + 20, 610 + (i * 29 % 26), 240 + (i * 71 % 110), '#4f9382')).join('');
  return `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0d3"/><stop offset=".65" stop-color="#fbe6bd"/></linearGradient>
  <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ccb63"/><stop offset="1" stop-color="#5fa04a"/></linearGradient></defs>
  <rect width="1600" height="1000" fill="url(#sky)"/><circle cx="1180" cy="190" r="74" fill="#fff3c9"/>
  <path d="M160 190q30-44 78-22 44-40 84 6 46-4 50 34H140q-4-14 20-18zM700 120q24-34 62-16 34-30 66 4 36-2 40 28H684q-2-12 16-16z" fill="#fff" opacity=".8"/>
  ${far}<path d="M0 560q400-60 820-10t780-30v480H0z" fill="#a9cf86"/>${mid}
  <path d="M0 640q360-80 800-30t800-40v430H0z" fill="url(#gr)"/>
  ${round(95, 720, 118, '#2f7a5e', '#25664e')}${round(1500, 730, 132, '#2f7a5e', '#25664e')}
  <path d="M0 850q300-50 640-14t960-30v194H0z" fill="#4c8c42" opacity=".45"/>
  </svg>`;
}
const FLOWER_COLORS = ['#f25f5c', '#ffd23f', '#fff', '#c77dff', '#ff9f45', '#5fb0ff'];
function flowerSVG(i, size = 44) {
  const c = FLOWER_COLORS[i % FLOWER_COLORS.length], p = Array.from({ length: 6 }, (_, k) => `<ellipse cx="22" cy="10" rx="5.6" ry="9" fill="${c}" transform="rotate(${k * 60} 22 20)"/>`).join('');
  return `<svg width="${size}" height="${size * 1.45}" viewBox="0 0 44 64" aria-hidden="true"><path d="M22 22q3 20 0 40" stroke="#2f6b38" stroke-width="3.5" fill="none"/><path d="M22 48q10-10 14-4-4 9-14 8z" fill="#2f6b38"/>${p}<circle cx="22" cy="20" r="5.5" fill="${c === '#ffd23f' ? '#b8651b' : '#ffcf33'}"/></svg>`;
}
const ICON = {
  back: '<path d="M4 12L12 4l8 8M7 10v9h10v-9"/>', speak: '<path d="M4 9h4l5-4v14l-5-4H4zM16 9q3 3 0 6M18.500 6.500q5.500 5.500 0 11"/>',
  parent: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.200"/><circle cx="9" cy="17" r="2.200"/>', next: '<path d="M5 12h13M12 6l6 6-6 6"/>',
  again: '<path d="M19 12a7 7 0 1 1-2.500-5.400M17 3v4h-4"/>', book: '<path d="M12 6q-4-3-8-1v13q4-2 8 1 4-3 8-1V5q-4-2-8 1zv13"/>', help: '<path d="M9 9q0-3 3-3t3 3q0 2-3 3.500V14M12 18v.1"/>'
};
const icon = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
