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

const statusLine = document.querySelector('[role=status]');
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
