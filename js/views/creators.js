import {safe} from '../util.js';

export const SIMPUL_TEAM=Object.freeze([
 {name:'William Anthony',role:'Ketua Tim',area:'Arsitektur sistem dan integrasi',github:'wlmoi',image:'./assets/jakarta/wlmoi.png',link:'https://www.linkedin.com/in/wlmoi/'},
 {name:'Gregorius Yoga Robianto',role:'Full-Stack Engineer',area:'Aplikasi dan pipeline data',github:'greg20yoga-ops',image:'./assets/jakarta/greg20yoga-ops.png'},
 {name:'Bennaya Jonathan R. P. Siagian',role:'User Research',area:'Riset pengguna dan pitching',github:'sundaysiagian',image:'./assets/jakarta/sundaysiagian.jpg'},
 {name:'Brian Albar Hadian',role:'Verification',area:'Verifikasi dan kualitas sistem',github:'BrianHadianSTEI23',image:'./assets/jakarta/BrianHadianSTEI23.jpg'},
 {name:'Karol Yangqian Poetracahya',role:'Traffic Simulation',area:'Sistem informasi dan simulasi lalu lintas',github:'karolyangqian',image:'./assets/jakarta/karolyangqian.png'}
]);

function intersectionArt(){
  return `<svg class="crew-road" viewBox="0 0 400 270" aria-hidden="true">
    <defs>
      <g id="crew-car">
        <rect x="-24" y="-12" width="48" height="24" rx="8" fill="currentColor" stroke="#111321" stroke-width="2"/>
        <path fill="#1b2333" d="M-16 -8H11L15 0 11 8H-16Z"/>
        <rect x="-10" y="-9" width="17" height="18" rx="3" fill="currentColor"/>
        <path stroke="white" stroke-width="3" d="M20 -8v5M20 3v5"/>
      </g>
      <g id="crew-cross" stroke="#fafae8" stroke-width="13" stroke-dasharray="5 5"><path d="M150 70h100M150 200h100"/></g>
    </defs>
    <g transform="rotate(-12 200 135)">
      <path stroke="#fffbe4" stroke-width="116" d="M-50 135H450M200 -80V350"/>
      <path stroke="#202334" stroke-width="106" d="M-50 135H450M200 -80V350"/>
      <path stroke="#fff79c" stroke-width="2" stroke-dasharray="13 8" d="M-50 135H130M270 135H450M200 -80V65M200 205V350"/>
      <use href="#crew-cross"/><use href="#crew-cross" transform="rotate(90 200 135)"/>
      <g transform="translate(0 110)"><g class="crew-east"><use href="#crew-car" color="#ff4547"/><use x="-65" href="#crew-car" color="#fafffa"/></g></g>
      <g transform="translate(400 160) rotate(180)"><g class="crew-east"><use x="-28" href="#crew-car" color="#42eebb"/></g></g>
      <g transform="translate(225 0) rotate(90)"><g class="crew-south"><use href="#crew-car" color="#ffdb00"/></g></g>
      <g transform="translate(175 270) rotate(-90)"><g class="crew-south"><use href="#crew-car" color="#fff"/></g></g>
    </g>
    <g transform="translate(284 14)">
      <rect width="105" height="42" rx="20" fill="#0b0d18" stroke="#fff" stroke-width="3"/>
      <circle class="crew-red" cx="21" cy="21" r="12" fill="#ff4147"/>
      <circle class="crew-amber" cx="52" cy="21" r="12" fill="#ffdc00"/>
      <circle class="crew-green" cx="83" cy="21" r="12" fill="#25fa99"/>
    </g>
  </svg>`;
}

export function renderCrew(prefix=''){
  return `<div class="crew">
    <div class="crew-banner">
      <div class="crew-copy"><span>SI BRIDGES INDONESIA 2026</span><h2>iSeeDesignITB</h2>
      <p>Lima mahasiswa Institut Teknologi Bandung menguji cara membantu pengemudi memilih rute sebelum mencapai titik banjir.</p>
      <label><input type="checkbox"> Jeda animasi</label></div>
      ${intersectionArt()}
    </div>
    <div class="crew-list">${SIMPUL_TEAM.map((person,i)=>`<div class="crew-person">
      <div class="crew-portrait"><img width="92" height="92" loading="lazy" alt="" src="${prefix ? person.image.replace('./assets/jakarta/',prefix) : person.image}"><span>0${i+1}</span></div>
      <h3>${safe(person.name)}</h3><strong>${safe(person.role)}</strong><p>${safe(person.area)}</p>
      <div class="crew-links"><a target="_blank" rel="noopener noreferrer" aria-label="GitHub ${person.name}" href="https://github.com/${person.github}">GitHub ↗</a>
      ${person.link?`<a href="${person.link}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>`:''}</div>
    </div>`).join('')}</div>
  </div>`;
}

export function renderCreators(){
  return `<h1 class="crew-heading">About the Creators</h1>${renderCrew()}<button class="btn primary" data-route="overview" type="button">Kembali ke solusi</button>`;
}
