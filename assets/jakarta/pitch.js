const modes = [
  ['Standard balanced', 'ARUS NORMAL', 'Seimbangkan antrean dari setiap arah.'],
  ['Corridor flush', 'JAGA SIMPANG TETAP KOSONG', 'Koordinasikan fase hijau sepanjang koridor agar antrean tidak menutup simpang sebelumnya.'],
  ['Disruption bypass', 'MUARA BARU TERGENANG. PILIH RUTE LAIN', 'Keluarkan ruas yang ditutup dari pilihan rute. Beri tahu pengemudi saat mereka masih bisa berbelok.'],
  ['Transit gate', 'BERI RUANG UNTUK BUS', 'Batasi arus masuk sementara agar antrean mobil tidak menutup akses halte.']
];
const buttons = document.querySelectorAll('#modes button');
function selectMode(index) {
  buttons.forEach((b,i) => b.setAttribute('aria-pressed', String(i === index)));
  ['mode','message','reason'].forEach((id,i) => {
    document.getElementById(id).textContent = modes[index][i];
  });
}
buttons.forEach((b,i) => b.onclick = () => selectMode(i));
selectMode(2);

const statusLine = document.querySelector('#video [role=status]');
for (const row of document.querySelectorAll('#video article')) {
  const videos = [...row.querySelectorAll('video')];
  const button = row.querySelector('button');
  const playing = () => videos.some(v => !v.paused);
  const update = () => button.textContent = playing() ? 'Jeda baris' : 'Putar ketiganya';
  for (const video of videos) {
    video.onplay = video.onpause = video.onended = update;
    video.onerror = () => statusLine.textContent = 'Video tidak tersedia. Periksa koneksi atau buka berkas MP4.';
  }
  button.onclick = async () => {
    if (playing()) return videos.forEach(v => v.pause());
    document.querySelectorAll('video').forEach(v => v.pause());
    statusLine.textContent = '';
    const results = await Promise.allSettled(videos.map(v => {
      v.currentTime = 0;
      return v.play();
    }));
    if (results.some(x => x.status === 'rejected')) statusLine.textContent = 'Gunakan kontrol tiap video untuk memutar secara terpisah.';
  };
}

// Keep the original anchors usable when scripts are unavailable.
const library = document.querySelector('#library');
const topics = [
  ['Jakarta','Bagaimana lampu adaptif bekerja?', 'Berita Jakarta menjelaskan penerapan ITCS. Bandingkan pengaturan simpang dengan usulan pengalihan lintas ruas.', 'simulasi'],
  ['Jakarta','Di mana genangan dilaporkan?', 'Lihat peta dan peringatan banjir BPBD. Status satu wilayah masih perlu diperiksa pada ruas yang akan dilalui.', 'simulasi'],
  ['Jakarta','Data air apa yang tersedia?', 'Pemprov DKI menjelaskan informasi pompa, pintu air dan laporan warga yang tersedia di Pantau Banjir.', 'video'],
  ['Jakarta','Siapa yang menindaklanjuti laporan?', 'Pelajari kanal pengaduan resmi dan koordinasi tindak lanjut melalui CRM Jakarta.', 'pilot'],
  ['Jakarta','Dari mana geometri jalan berasal?', 'OpenStreetMap menyediakan dasar peta. Arah lalu lintas dan izin belok perlu diverifikasi di lapangan.', 'cara'],
  ['Metode','Bagaimana simpang bertukar informasi?', 'MeshGraphNets menunjukkan bagaimana model belajar dari hubungan antarsimpul. Tim mengadaptasi gagasan ini untuk jaringan jalan.', 'bukti'],
  ['Metode','Bagaimana membagi jaringan kota?', 'X-MeshGraphNet menjelaskan pembagian graf dan simpul perbatasan. Jumlah partisi Jakarta masih berupa proyeksi.', 'bukti'],
  ['Metode','Bagaimana melatih banyak agen?', 'Riset MAPPO membahas pembelajaran kooperatif. Baca sebagai landasan metode pelatihan dalam pitch.', 'bukti'],
  ['Metode','Bagaimana menguji pengalihan rute?', 'Dokumentasi SUMO menjelaskan perhitungan ulang rute saat kondisi lalu lintas berubah.', 'simulasi'],
  ['Perangkat','Apa itu AMD Kria KR260?', 'Periksa spesifikasi papan pengembangan FPGA dari AMD sebelum membandingkan daya chip dan daya seluruh perangkat.', 'chip'],
  ['Perangkat','Apa yang sudah diukur tim?', 'Telusuri laporan uji KR260, jumlah siklus inferensi dan estimasi daya Vivado di repositori SIMPUL.', 'chip']
];
const query = document.querySelector('#query');
const filters = [...document.querySelectorAll('.categories button')];
const sources = [...library.querySelectorAll('a')].map((link,i)=>{
  const [category,title,description,target]=topics[i];
  const item=document.createElement('details');
  const summary=document.createElement('summary');
  const number=document.createElement('span');
  number.textContent=String(i+1).padStart(2,'0')+'   '+category;
  const question=document.createElement('strong');
  question.textContent=title;
  const publisher=document.createElement('span');
  publisher.textContent=link.textContent.replace('↗','').trim();
  summary.append(number,question,publisher);
  const note=document.createElement('p');
  note.textContent=description;
  const jump=document.createElement('a');
  jump.href='#'+target;
  jump.textContent=target==='simulasi'?'Coba simulasi ↑':'Lihat bagian terkait ↑';
  link.replaceWith(item);
  link.textContent='Buka sumber ↗';
  link.setAttribute('aria-label','Buka sumber '+publisher.textContent);
  item.append(summary,note,link,jump);
  return {item,category,keywords:item.textContent.toLowerCase()};
});
let active='Semua';
function filterSources(){
  const terms=query.value.toLowerCase().trim().split(/\s+/);
  let count=0;
  for(const {item,category,keywords} of sources){
    item.hidden=(active!=='Semua' && active!==category)||!terms.every(word=>keywords.includes(word));
    if(!item.hidden)count++;
  }
  filters.forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===active)));
  document.querySelector('#matches').textContent=count?count+' dari '+sources.length+' sumber':'Belum ada kecocokan. Coba kata lain.';
}
filters.forEach(b=>b.onclick=()=>{active=b.textContent;filterSources();});
query.oninput=filterSources;
document.querySelector('#clear').onclick=()=>{
  active='Semua';query.value='';sources.forEach(s=>s.item.open=false);filterSources();query.focus();
};
filterSources();
