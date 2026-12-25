// SOURCE MODULE: js/i18n.js
const LANGUAGE_KEY='simpul_language';
const SUPPORTED_LANGUAGES=Object.freeze(['en','id']);
let language=readLanguage();

const dictionary={
 en:{
  'nav.overview':'Overview','nav.cctv':'CCTV AI Live','nav.vehicles':'Vehicle Problem','nav.project':'How SIMPUL works','nav.observation':'Field Observation','nav.survey':'Survey Plan & Coverage','nav.operations':'Operational Follow-up','nav.monitor':'Monitoring & Data Log','nav.classification':'Classification & Review','nav.publicintel':'Public Context / OSINT','nav.diagnosis':'Obstacle Diagnosis','nav.context':'Map & Context Data','nav.mapview':'Interactive Corridor Map','nav.documents':'PDF Record Search','nav.contextplus':'Context Intelligence Lab','nav.simulation':'Scenario Simulation','nav.evaluation':'Plan & Impact','nav.insights':'Findings & Decisions','nav.business':'Business Studio','nav.pipeline':'Customer Acquisition','nav.equipment':'Equipment & Cost','nav.standards':'Standards & Evidence Quality','nav.reports':'Reports & Export','nav.integrations':'API & Integrations','nav.settings':'Settings & Data','nav.creators':'About the Creators',
  'nav.group.field':'Survey & Operations','nav.group.context':'Data & Context','nav.group.business':'Business Model','nav.group.evidence':'Documentation & Evidence','nav.group.system':'Integrations & System','nav.group.about':'About the Creators',
  'shell.workspace':'ACTIVE WORKSPACE','shell.local':'Local workspace - saved','shell.settings':'Project settings','shell.openNav':'Open navigation','shell.quickNav':'Quick navigation','shell.about':'About the Creators','shell.linkedin':'LinkedIn William Anthony',
  'language.english':'English','language.indonesian':'Indonesian',
  'map.selectNode':'Select a node to inspect','map.station':'MRT Fatmawati','map.zoneA':'Zone A','map.zoneB':'Zone B','map.zoneC':'Zone C','map.pickup':'Pickup area','map.stationDetail':'OpenStreetMap reference. Field verification is required.','map.zoneDetail':'Observer-defined survey reference point.','map.pickupDetail':'Illustrative pickup activity area.','map.cctv':'Open official Jakarta public CCTV','map.openMap':'Open interactive corridor map',
  'overview.eyebrow':'SIMPUL / FATMAWATI','overview.title':'Vehicles stop. Queues form. MRT access is affected.','overview.description':'SIMPUL traces vehicle activity, pickup space, queues, and pedestrian access before testing a street arrangement.','overview.heroEyebrow':'SI BRIDGES INDONESIA 2026 / ONE PROBLEM, ONE LOCATION','overview.heroTitle':'Why can pickup activity obstruct MRT access?','overview.heroDescription':'Start with observed vehicle activity: pickup, drop-off, and waiting. Check stopping duration and location, measure queues and pedestrian access, then test A0, A1, and A2. Every result shows its data source and validation limits.','overview.vehicleAction':'Explore vehicle problem','overview.mapAction':'Open corridor map','overview.guardrail':'No real-world traffic condition is claimed from illustrative data.','overview.flowTitle':'From vehicle problem to decision','overview.flowLabel':'PRIMARY FLOW','overview.steps':['Identify vehicle behavior','Measure the obstruction','Test an arrangement','Decide with evidence'],'overview.stepBodies':['Separate pickup, drop-off, and waiting activity. Check duration and impact.','The CCTV AI turns detections into volume, queue and pedestrian access per interval.','Compare existing A0, pickup area A1, and stopping rule A2.','Review queues, pedestrian access, and evidence quality before recommending.'],'overview.stepActions':['Review vehicles','Open diagnosis','Compare A0, A1, A2','Review decision'],'overview.evidenceTitle':'Observation evidence readiness','overview.evidenceLabel':'BASED ON STORED DATA','overview.evidenceReady':'Manual observations are stored and need further validation','overview.evidenceEmpty':'Not ready for field recommendation','overview.evidenceReadyText':'Manual input exists. Evaluation still needs review and model calibration.','overview.evidenceEmptyText':'Add manual survey results and interval measurements before drawing conclusions.','overview.manualEvents':'Manual events','overview.manualIntervals':'Manual intervals','overview.sessions':'Completed sessions','overview.illustrative':'Illustrative data','overview.review':'NEEDS REVIEW','overview.notValidated':'ILLUSTRATIVE / NOT VALIDATED','overview.record':'Open CCTV AI','overview.survey':'Survey plan','overview.quality':'Evidence quality','overview.locationTitle':'One location: MRT Fatmawati','overview.locationDescription':'Map of the three CCTV AI zones under the station.','overview.map':'Interactive map','overview.pdf':'Search PDF reports','overview.optionsTitle':'Three alternatives under test','overview.optionsDescription':'Compare interventions against equivalent traffic demand.','overview.a0':'Existing condition','overview.a0Text':'Baseline before intervention.','overview.a1':'Pickup area arrangement','overview.a1Text':'Optimize use of available space.','overview.a2':'Stopping location and duration rule','overview.a2Text':'Test a time limit or relocated point.','overview.compare':'Run comparison','overview.limit':'Quick results are simulation estimates, ready to calibrate with Fatmawati CCTV data.','overview.supportTitle':'Supporting features','overview.supportText':'Use the extended dashboard after understanding diagnosis and simulation. API integrations require server configuration.','overview.monitoring':'Monitoring','overview.classification':'Event classification','overview.reports':'Reports','overview.business':'Business model','overview.integrity':'Data integrity: simulation results and real CCTV AI detections are always labelled separately. No vehicle identity tracking, face recognition, or automatic violation finding.','overview.creatorsTitle':'About the Creators','overview.creatorsText':'Meet the team and review project roles in the final section of the application.','overview.creatorsAction':'Meet the team',
 },
 id:{
  'nav.overview':'Beranda','nav.cctv':'CCTV AI Live','nav.vehicles':'Masalah Kendaraan','nav.project':'Cara kerja SIMPUL','nav.observation':'Observasi lapangan','nav.survey':'Rencana survei & cakupan','nav.operations':'Tindak lanjut hambatan','nav.monitor':'Monitoring & data log','nav.classification':'Klasifikasi & Tinjauan','nav.publicintel':'Konteks Publik / OSINT','nav.diagnosis':'Diagnosis Hambatan','nav.context':'Peta & data konteks','nav.mapview':'Peta koridor interaktif','nav.documents':'Pencarian catatan PDF','nav.contextplus':'Context Intelligence Lab','nav.simulation':'Simulasi skenario','nav.evaluation':'Rencana & Dampak','nav.insights':'Temuan & keputusan','nav.business':'Business Studio','nav.pipeline':'Akuisisi pelanggan','nav.equipment':'Perangkat & biaya','nav.standards':'Standar & kualitas bukti','nav.reports':'Laporan & ekspor','nav.integrations':'API & integrasi','nav.settings':'Pengaturan & data','nav.creators':'About the Creators',
  'nav.group.field':'Survei & operasional','nav.group.context':'Data & konteks','nav.group.business':'Model bisnis','nav.group.evidence':'Dokumentasi & bukti','nav.group.system':'Integrasi & sistem','nav.group.about':'Tentang pembuat',
  'shell.workspace':'WORKSPACE AKTIF','shell.local':'Workspace lokal - tersimpan','shell.settings':'Pengaturan proyek','shell.openNav':'Buka navigasi','shell.quickNav':'Navigasi cepat','shell.about':'About the Creators','shell.linkedin':'LinkedIn William Anthony',
  'language.english':'English','language.indonesian':'Bahasa Indonesia',
  'map.selectNode':'Pilih node untuk melihat identitas','map.station':'MRT Fatmawati','map.zoneA':'Zona A','map.zoneB':'Zona B','map.zoneC':'Zona C','map.pickup':'Area jemput','map.stationDetail':'Referensi OpenStreetMap. Verifikasi lapangan diperlukan.','map.zoneDetail':'Titik referensi survei yang ditetapkan pengamat.','map.pickupDetail':'Area aktivitas jemput ilustratif.','map.cctv':'Buka CCTV publik resmi Jakarta','map.openMap':'Buka peta koridor interaktif',
  'overview.eyebrow':'SIMPUL / FATMAWATI','overview.title':'Kendaraan berhenti. Antrean terbentuk. Akses MRT terdampak.','overview.description':'SIMPUL menelusuri aktivitas kendaraan, ruang penjemputan, antrean, dan akses pejalan kaki sebelum menguji penataan.','overview.heroEyebrow':'SI BRIDGES INDONESIA 2026 / SATU MASALAH, SATU LOKASI','overview.heroTitle':'Mengapa aktivitas penjemputan dapat menghambat akses MRT?','overview.heroDescription':'Mulai dari aktivitas kendaraan yang teramati: menjemput, menurunkan, dan menunggu. Periksa durasi dan lokasi berhentinya, ukur antrean serta akses pejalan, lalu uji A0, A1, dan A2. Semua hasil menyatakan asal data dan batas validasinya.','overview.vehicleAction':'Analisis masalah kendaraan','overview.mapAction':'Buka peta koridor','overview.guardrail':'Tidak ada klaim kondisi lalu lintas nyata dari data ilustratif.','overview.flowTitle':'Dari masalah kendaraan menuju keputusan','overview.flowLabel':'ALUR UTAMA','overview.steps':['Identifikasi perilaku kendaraan','Ukur hambatan','Uji penataan','Putuskan dengan bukti'],'overview.stepBodies':['Bedakan aktivitas jemput, turun, dan menunggu. Periksa durasi serta dampaknya.','CCTV AI mengubah deteksi menjadi volume, antrean, dan akses pejalan kaki per interval.','Bandingkan A0 eksisting, A1 area jemput, dan A2 aturan berhenti.','Tinjau antrean, akses pejalan, dan mutu bukti sebelum rekomendasi.'],'overview.stepActions':['Periksa kendaraan','Buka diagnosis','Bandingkan A0, A1, A2','Tinjau keputusan'],'overview.evidenceTitle':'Kesiapan bukti pengamatan','overview.evidenceLabel':'BERDASARKAN DATA YANG TERSIMPAN','overview.evidenceReady':'Observasi manual tersimpan, perlu validasi lanjutan','overview.evidenceEmpty':'Belum siap untuk rekomendasi lapangan','overview.evidenceReadyText':'Ada input manual. Evaluasi masih membutuhkan peninjauan dan kalibrasi model.','overview.evidenceEmptyText':'Tambahkan hasil survei manual dan pengukuran interval sebelum menarik kesimpulan.','overview.manualEvents':'Kejadian manual','overview.manualIntervals':'Interval manual','overview.sessions':'Sesi selesai','overview.illustrative':'Data ilustratif','overview.review':'PERLU TINJAUAN','overview.notValidated':'ILUSTRATIF / BELUM TERVALIDASI','overview.record':'Buka CCTV AI','overview.survey':'Rencana survei','overview.quality':'Kualitas bukti','overview.locationTitle':'Satu lokasi: MRT Fatmawati','overview.locationDescription':'Peta tiga zona CCTV AI di bawah stasiun.','overview.map':'Peta interaktif','overview.pdf':'Cari laporan PDF','overview.optionsTitle':'Tiga alternatif yang diuji','overview.optionsDescription':'Bandingkan intervensi terhadap permintaan lalu lintas setara.','overview.a0':'Kondisi eksisting','overview.a0Text':'Titik pembanding sebelum intervensi.','overview.a1':'Penataan area jemput','overview.a1Text':'Optimasi pemanfaatan ruang yang tersedia.','overview.a2':'Aturan lokasi dan durasi berhenti','overview.a2Text':'Uji batas waktu atau perpindahan titik.','overview.compare':'Jalankan perbandingan','overview.limit':'Hasil cepat berupa estimasi simulasi, siap dikalibrasi dengan data CCTV Fatmawati.','overview.supportTitle':'Fitur pendukung','overview.supportText':'Gunakan dashboard lanjutan setelah alur diagnosis dan simulasi dipahami. Integrasi API memerlukan konfigurasi server.','overview.monitoring':'Monitoring','overview.classification':'Klasifikasi kejadian','overview.reports':'Laporan','overview.business':'Model bisnis','overview.integrity':'Integritas data: hasil simulasi dan deteksi CCTV AI nyata selalu diberi label terpisah. Tidak ada pelacakan identitas kendaraan, pengenalan wajah, atau penetapan pelanggaran otomatis.','overview.creatorsTitle':'About the Creators','overview.creatorsText':'Kenali tim dan pembagian perannya pada bagian terakhir aplikasi.','overview.creatorsAction':'Kenali tim',
 }
};

function readLanguage(){
 try{return SUPPORTED_LANGUAGES.includes(localStorage.getItem(LANGUAGE_KEY))?localStorage.getItem(LANGUAGE_KEY):'en';}
 catch{return 'en';}
}
function getLanguage(){return language;}
function setLanguage(next){
 language=SUPPORTED_LANGUAGES.includes(next)?next:'en';
 try{localStorage.setItem(LANGUAGE_KEY,language);}catch{}
 return language;
}
function t(key){return dictionary[language][key]??dictionary.en[key]??key;}
function labelForRoute(route,fallback){return t(`nav.${route}`)===`nav.${route}`?fallback:t(`nav.${route}`);}
function labelForGroup(id,fallback){return t(`nav.group.${id}`)===`nav.group.${id}`?fallback:t(`nav.group.${id}`);}


// SOURCE MODULE: js/views/intro.js
/** Presentation-only introduction; stages describe the existing prototype workflow. */

const INTRO_STAGES={
 en:Object.freeze([
  {label:'Observe',title:'Start with what is visible.',text:'The CCTV AI records vehicle activity, stopping duration and queues automatically. Real CCTV data and simulation are always labelled.',route:'cctv',cta:'Open CCTV AI'},
  {label:'Analyze',title:'Turn records into questions.',text:'Review patterns and evidence quality. The summary supports review; it does not determine violations or causation automatically.',route:'diagnosis',cta:'Open diagnosis'},
  {label:'Simulate',title:'Test options before changing the street.',text:'Compare A0, A1, and A2 under equivalent assumptions. The illustrative model is not calibrated for Fatmawati.',route:'simulation',cta:'Compare scenarios'},
  {label:'Evaluate',title:'People remain accountable for decisions.',text:'Review pedestrian access, queues, assumptions, and evidence quality. Use results for evaluation, not as proof of field impact.',route:'evaluation',cta:'Review evaluation'}
 ]),
 id:Object.freeze([
  {label:'Observasi',title:'Mulai dari yang terlihat.',text:'AI CCTV mencatat aktivitas kendaraan, durasi berhenti, dan antrean secara otomatis. Data CCTV nyata dan simulasi selalu diberi label.',route:'cctv',cta:'Buka CCTV AI'},
  {label:'Analisis',title:'Ubah catatan menjadi pertanyaan.',text:'Periksa pola dan kualitas bukti. Ringkasan membantu peninjauan, bukan menetapkan pelanggaran atau sebab secara otomatis.',route:'diagnosis',cta:'Periksa diagnosis'},
  {label:'Simulasi',title:'Uji pilihan sebelum menata.',text:'Bandingkan A0, A1, dan A2 pada asumsi yang setara. Model ilustratif belum terkalibrasi untuk Fatmawati.',route:'simulation',cta:'Bandingkan skenario'},
  {label:'Evaluasi',title:'Keputusan tetap pada manusia.',text:'Tinjau akses pejalan, antrean, asumsi, dan mutu bukti. Gunakan hasil sebagai bahan evaluasi, bukan bukti dampak lapangan.',route:'evaluation',cta:'Tinjau evaluasi'}
 ])
};
const INTRO_STAGE_DEFAULTS=INTRO_STAGES.en;
function getIntroStages(){return INTRO_STAGES[getLanguage()];}
function renderIntro(){const stages=getIntroStages(),english=getLanguage()==='en';return `<section class="simpul-intro" aria-labelledby="intro-title" data-intro-stage="0">
 <div class="intro-top"><span class="intro-crest-wrap"><span class="intro-mark"><img src="./assets/simpul-logo.jpg" alt="" width="28" height="28"></span>${english?'SIMPUL TOUR — PROTOTYPE WALKTHROUGH':'KENALI SIMPUL — TUR PROTOTYPE'}</span><button type="button" class="intro-skip" data-action="intro-skip">${english?'Skip intro':'Lewati intro'} ↓</button></div>
 <div class="intro-grid"><div class="intro-copy" aria-live="polite" aria-atomic="true"><div class="intro-count" id="intro-count">01 — 04 — ${stages[0].label.toUpperCase()}</div><h2 id="intro-title">${stages[0].title}</h2><p id="intro-description">${stages[0].text}</p><button class="intro-link" id="intro-destination" data-route="${stages[0].route}">${stages[0].cta} ↗</button></div>
 <div class="intro-scene" aria-hidden="true"><div class="intro-station">MRT<span>FATMAWATI</span></div><div class="intro-road"><i class="intro-vehicle v1"></i><i class="intro-vehicle v2"></i><i class="intro-vehicle v3"></i></div><div class="intro-walk"><i></i><i></i><i></i></div><div class="intro-scan"></div><div class="intro-scene-label">ILUSTRASI ALUR — BUKAN DATA LIVE</div><div class="intro-node n1">01</div><div class="intro-node n2">02</div><div class="intro-node n3">03</div><div class="intro-node n4">04</div></div></div>
 <div class="intro-chapters" role="group" aria-label="${english?'Introduction stages':'Tahap pengenalan'}">${stages.map((stage,index)=>`<button type="button" data-action="intro-stage" data-index="${index}" aria-pressed="${index===0}"><span>0${index+1}</span>${stage.label}</button>`).join('')}</div>
 <div class="intro-bottom"><div class="intro-controls"><button type="button" data-action="intro-prev" aria-label="${english?'Previous stage':'Tahap sebelumnya'}">←</button><button type="button" class="intro-play-button" data-action="intro-play" aria-pressed="false">${english?'Play tour':'Putar tour'}</button><button type="button" data-action="intro-next" aria-label="${english?'Next stage':'Tahap berikutnya'}">→</button><button type="button" data-action="intro-replay">${english?'Replay':'Ulangi'}</button></div><small>${english?'Guided feature tour — under 3 min — pausable':'Tour fitur — kurang dari 3 menit — bisa dijeda'}</small></div>
 </section><div id="intro-end" tabindex="-1"></div>`;}


// SOURCE MODULE: js/data.js
// Synthetic demonstration data. No entry is presented as a verified field measurement.
const initialData = () => ({
  version: 2,
  project: { id:'fatmawati-demo', name:'Koridor MRT Fatmawati', district:'Jakarta Selatan', status:'Demo sintetis', zone:'Akses penjemputan – koridor studi', description:'Lokasi pilot sesuai proposal; geometri dan observasi berikut adalah data ilustratif.' },
  observations: [
    {id:'evt-1001', at:'2026-11-13T07:05:00+07:00', type:'Jemput', vehicle:'Mobil', duration:55, zone:'Zona A', source:'demo', note:'Contoh event sintetis'},
    {id:'evt-1002', at:'2026-11-13T07:09:00+07:00', type:'Turun', vehicle:'Mobil', duration:24, zone:'Zona A', source:'demo', note:''},
    {id:'evt-1003', at:'2026-11-13T07:16:00+07:00', type:'Menunggu', vehicle:'Mobil', duration:110, zone:'Zona B', source:'demo', note:''},
    {id:'evt-1004', at:'2026-11-13T07:21:00+07:00', type:'Jemput', vehicle:'Motor', duration:42, zone:'Zona A', source:'demo', note:''},
    {id:'evt-1005', at:'2026-11-13T07:29:00+07:00', type:'Turun', vehicle:'Motor', duration:18, zone:'Zona C', source:'demo', note:''},
    {id:'evt-1006', at:'2026-11-13T07:36:00+07:00', type:'Menunggu', vehicle:'Mobil', duration:88, zone:'Zona B', source:'demo', note:''},
    {id:'evt-1007', at:'2026-11-13T07:42:00+07:00', type:'Jemput', vehicle:'Mobil', duration:63, zone:'Zona C', source:'demo', note:''},
    {id:'evt-1008', at:'2026-11-13T07:53:00+07:00', type:'Turun', vehicle:'Mobil', duration:31, zone:'Zona A', source:'demo', note:''}
  ],
  sessions:[ {id:'ses-demo', startedAt:'2026-11-13T07:00:00+07:00', endedAt:'2026-11-13T08:00:00+07:00', zone:'Zona A – C', source:'demo', status:'Selesai'} ],
  activeSession: null,
  fieldReadings: [],
  surveyProtocol: {zones:['Zona A','Zona B','Zona C'],periods:['Jam sibuk','Luar jam sibuk'],replicates:2,minMinutes:30,maxMinutes:60},
  sessionReviews: {},
  responseCases: [],
  responseAudit: [],
  fieldSettings: {dwellThresholdSec:60,maxQueue:15,maxDetour:150},
  decisions: [],
  comparisonScenario: 'A1',
  scenario: { traffic: 850, pickupShare:18, dwell:55, diversion:75, ruleDwell:20, pedestrianDetour:100, seeds:3 },
  finance: {sites:5, monthly:5000000, setup:35000000, pilots:0, pilotFee:20000000, conversions:65, churn:0, cloudMonthly:3600000, supportPerSite:550000, implementationCostPerSite:11500000, pilotCost:9000000, fixedMonthly:8500000, salesMonthly:3400000, newSitesPerMonth:0},
  pipeline: [
    {id:'lead-demo-a', name:'Contoh Organisasi A', segment:'Operator transit', stage:'Identifikasi', amount:0, contact:'Belum ada', next:'Validasi masalah operasional', demo:true},
    {id:'lead-demo-b', name:'Contoh Organisasi B', segment:'Konsultan transportasi', stage:'Wawancara', amount:0, contact:'Belum ada', next:'Susun pertanyaan discovery', demo:true}
  ],
  equipmentMode: 'phone',
  equipmentPrices: { phone:0, tripod:220000, powerbank:350000, cloud:3500000, pi:1350000, camera:900000, router:550000, storage:450000 },
  lastAnalysis: null,
  aiInsights: null,
  context: {query:'Stasiun MRT Fatmawati, Jakarta',results:[],nearby:null,weather:null},
  osintLookup: null,
  contextPlus: {historyDay:'2026-10-20',year:2026,destination:null},
  integrationStatus: null,
  history: [],
  notifications: [],
  activityLog: [],
  eventReviews: {},
  classificationAudit: [],
  policeFilter: {source:'all',priority:'all',zone:'all',review:'all'},
  vehicleView: {source:'demo',type:'all',zone:'all'},
  monitorFilter: {source:'all',zone:'all',range:'all'},
  monitorRemote: null,
  monitorAutoSync: false,
  pdfEvidence: {items:[],filters:{},lastImport:null,status:null},
  zonePins: {}
});
const views = [
  {id:'overview',label:'Beranda',icon:'layout-dashboard',group:'WORKSPACE'},
  {id:'cctv',label:'CCTV AI Live',icon:'cctv',group:'WORKSPACE'},
  {id:'vehicles',label:'Masalah Kendaraan',icon:'car-front',group:'WORKSPACE'},
  {id:'project',label:'Cara kerja SIMPUL',icon:'workflow',group:'WORKSPACE'},
  {id:'publicintel',label:'Konteks Publik / OSINT',icon:'newspaper',group:'WORKSPACE'},
  {id:'diagnosis',label:'Diagnosis Hambatan',icon:'scan-search',group:'WORKSPACE'},
  {id:'context',label:'Peta & data konteks',icon:'map-pinned',group:'WORKSPACE'},
  {id:'mapview',label:'Peta koridor interaktif',icon:'map',group:'WORKSPACE'},
  {id:'contextplus',label:'Context Intelligence Lab',icon:'waypoints',group:'WORKSPACE'},
  {id:'simulation',label:'Simulasi skenario',icon:'git-compare-arrows',group:'WORKSPACE'},
  {id:'evaluation',label:'Rencana & Dampak',icon:'clipboard-check',group:'WORKSPACE'},
  {id:'insights',label:'Temuan & keputusan',icon:'brain-circuit',group:'WORKSPACE'},
  {id:'reports',label:'Laporan & ekspor',icon:'files',group:'SISTEM'},
  {id:'integrations',label:'API & integrasi',icon:'plug-zap',group:'SISTEM'},
  {id:'settings',label:'Pengaturan & data',icon:'settings-2',group:'SISTEM'},
  {id:'creators',label:'About the Creators',icon:'users',group:'TENTANG'}
];


// SOURCE MODULE: js/store.js

const KEY = 'simpul_workspace_v2';
function sanitize(saved) {
 const initial=initialData();
 if (!saved || saved.version!==initial.version) return initial;
 const {edgeBenchmark,edgeData,...clean}=saved;
 return {...initial,...clean,
   project:{...initial.project,...saved.project},
   scenario:{...initial.scenario,...saved.scenario},
   finance:{...initial.finance,...saved.finance},
   equipmentPrices:Object.fromEntries(Object.keys(initial.equipmentPrices).map(k=>[k,Number(saved.equipmentPrices?.[k]??initial.equipmentPrices[k])])),
   equipmentMode:['phone','cloud','edge'].includes(saved.equipmentMode)?saved.equipmentMode:'phone',
   context:{...initial.context,...saved.context},
   contextPlus:{...initial.contextPlus,...saved.contextPlus},
   osintLookup: saved.osintLookup && typeof saved.osintLookup==='object'? {...saved.osintLookup,items:Array.isArray(saved.osintLookup.items)?saved.osintLookup.items.slice(0,15):[]} :null,
   monitorFilter:{...initial.monitorFilter,...saved.monitorFilter},
   activityLog:Array.isArray(saved.activityLog)?saved.activityLog.slice(-500):[],
   eventReviews:saved.eventReviews && typeof saved.eventReviews==='object' && !Array.isArray(saved.eventReviews)?saved.eventReviews:{},
   classificationAudit:Array.isArray(saved.classificationAudit)?saved.classificationAudit.slice(-1000):[],
   policeFilter:{...initial.policeFilter,...saved.policeFilter},
   vehicleView:{...initial.vehicleView,...saved.vehicleView},
   fieldReadings:Array.isArray(saved.fieldReadings)?saved.fieldReadings.filter(x=>x&&x.source==='manual').slice(-3000):[],
   fieldSettings:{...initial.fieldSettings,...saved.fieldSettings},
   surveyProtocol:{...initial.surveyProtocol,...saved.surveyProtocol},
   sessionReviews:saved.sessionReviews&&typeof saved.sessionReviews==='object'&&!Array.isArray(saved.sessionReviews)?saved.sessionReviews:{},
   responseCases:Array.isArray(saved.responseCases)?saved.responseCases.filter(x=>x&&typeof x==='object').slice(-1000):[],
   responseAudit:Array.isArray(saved.responseAudit)?saved.responseAudit.slice(-2500):[],
   decisions:Array.isArray(saved.decisions)?saved.decisions.slice(-100):[],
   comparisonScenario:['A0','A1','A2'].includes(saved.comparisonScenario)?saved.comparisonScenario:'A1',
   monitorRemote:saved.monitorRemote??null,
   pdfEvidence:{...initial.pdfEvidence,...(saved.pdfEvidence||{}),items:Array.isArray(saved.pdfEvidence?.items)?saved.pdfEvidence.items.filter(x=>x?.source==='uploaded_pdf').slice(-200):[]},
   zonePins:saved.zonePins&&typeof saved.zonePins==='object'&&!Array.isArray(saved.zonePins)?saved.zonePins:{},
   monitorAutoSync:saved.monitorAutoSync===true
 };
}
function readState(){try{return sanitize(JSON.parse(localStorage.getItem(KEY)));}catch{return initialData();}}
let state=readState();
let listeners=[];
function getState(){return state;}
function updateState(updater){state=sanitize(updater(state));try{localStorage.setItem(KEY,JSON.stringify(state));}catch(error){console.warn('Storage write failed',error);}listeners.forEach(f=>f(state));return state;}
function subscribe(fn){listeners.push(fn);return ()=>listeners=listeners.filter(x=>x!==fn);}
function resetState(){state=initialData();localStorage.setItem(KEY,JSON.stringify(state));listeners.forEach(f=>f(state));}
function exportState(){return JSON.stringify({exportedAt:new Date().toISOString(),type:'SIMPUL workspace backup',data:state},null,2)}
function importState(raw){let p=JSON.parse(raw),d=p.data??p;if(d.version!==2||!Array.isArray(d.observations)||!Array.isArray(d.pipeline))throw new Error('Format cadangan tidak sesuai.');updateState(()=>d);}


// SOURCE MODULE: js/diagnostics.js
/** Evidence-first diagnostics on interval data from the CCTV AI (source 'ai'), field entries ('manual')
 * or the labelled 3D simulation ('simulation', see js/sim-readings.js). Views never mix simulation with real data.
 * Never merge synthetic observation events with field readings or attribute causality to before/after changes.
 */
const finite = v => typeof v === 'number' && Number.isFinite(v);
const avg = xs => xs.length ? xs.reduce((a,b)=>a+b,0)/xs.length : null;
const round = (v,d=1) => v===null ? null : Number(v.toFixed(d));
const PERIODS=['Jam sibuk','Luar jam sibuk'];
const PHASES=['baseline','followup'];
const ANALYSABLE_SOURCES=Object.freeze(['manual','ai','simulation']);
/** Real interval data wins; the labelled simulation is only used when no real interval exists. */
function analysisReadings(stored=[],simulated=[]){
  const real=stored.filter(r=>r.source==='manual'||r.source==='ai');
  return real.length?{readings:stored,simulated:false}:{readings:simulated,simulated:true};
}
function summarizeReadings(records=[], filter={}) {
  const rows=records.filter(r=>ANALYSABLE_SOURCES.includes(r.source)&&PHASES.includes(r.phase)&&finite(r.minutes)&&r.minutes>0&&(!filter.phase||r.phase===filter.phase)&&(!filter.zone||r.zone===filter.zone)&&(!filter.period||r.period===filter.period)&&(!filter.scenario||r.scenario===filter.scenario));
  const minutes=rows.reduce((s,r)=>s+r.minutes,0);
  const count=k=>rows.reduce((s,r)=>s+Number(r[k]||0),0);
  const mean=k=>avg(rows.filter(r=>finite(r[k])).map(r=>r[k]));
  const capacity=rows.filter(r=>r.availableBays>0&&r.occupiedBays!==null&&r.occupiedBays!==undefined);
  return {
   samples:rows.length,minutes,zoneCount:new Set(rows.map(r=>r.zone)).size,periodCount:new Set(rows.map(r=>r.period)).size,
   passing:count('passingVehicles'),stopped:count('stoppedVehicles'),pedestrians:count('pedestrians'),
   trafficPerHour:minutes?round(count('passingVehicles')*60/minutes):null,
   stopPerHour:minutes?round(count('stoppedVehicles')*60/minutes):null,
   stopShare:count('passingVehicles')?round(count('stoppedVehicles')/count('passingVehicles')*100):null,
   avgQueue:round(mean('maxQueue')),peakQueue:rows.length?Math.max(...rows.map(r=>r.maxQueue)):null,
   meanAccess:round(mean('accessMeters')),
   blockedSamples:rows.filter(r=>r.blockedAccess===true).length,
   blockedPercent:rows.length?round(rows.filter(r=>r.blockedAccess===true).length*100/rows.length):null,
   capacitySamples:capacity.length,
   avgBayOccupancy:round(avg(capacity.map(r=>100*r.occupiedBays/r.availableBays))),
   rows
  };
}
/** Comparisons are paired on zone+period; only comparable strata are included. */
function comparePeriods(records=[],scenario='A1') {
  const baseline=summarizeReadings(records,{phase:'baseline'}),followup=summarizeReadings(records,{phase:'followup',scenario});
  const keys=new Set(baseline.rows.map(r=>r.zone+'|'+r.period));
  const comparable=[...keys].filter(key=>followup.rows.some(r=>r.zone+'|'+r.period===key));
  const select=(phase)=>summarizeReadings(records.filter(r=>comparable.includes(r.zone+'|'+r.period)),{phase,...(phase==='followup'?{scenario}:{})});
  const before=select('baseline'),after=select('followup');
  const dif=(k)=>before[k]===null||after[k]===null?null:round(after[k]-before[k]);
  const relative=(k)=>before[k]===null||after[k]===null||before[k]===0?null:round((after[k]-before[k])/before[k]*100);
  return {scenario,baseline,followup,comparable, before,after,
    comparableSamples:before.samples>0&&after.samples>0,
    changes:{trafficPerHour:dif('trafficPerHour'),stopPerHour:dif('stopPerHour'),stopPercent:relative('stopPerHour'),avgQueue:dif('avgQueue'),accessMeters:dif('meanAccess'),blockedPercentPoints:dif('blockedPercent')},
    limitations:['Perubahan sebelum/sesudah bersifat deskriptif dan tidak membuktikan dampak kausal.','Hanya zona dan jenis periode yang terdapat pada kedua fase yang dibandingkan.','Periksa perubahan permintaan, cuaca, hari, metode observasi, dan ketidakpastian sampel.']
  };
}
function diagnose(records=[],events=[],settings={}) {
 const base=summarizeReadings(records,{phase:'baseline'}),full=summarizeReadings(records),manual=events.filter(e=>e.source==='manual');
 const total=manual.length,wait=manual.filter(e=>e.type==='Menunggu'),threshold=Number(settings.dwellThresholdSec)||60;
 const long=manual.filter(e=>Number(e.duration)>threshold);
 const groups=[...new Set(base.rows.map(r=>r.zone))].map(zone=>({zone,...summarizeReadings(base.rows,{zone})})).sort((a,b)=>(b.stopPerHour??-1)-(a.stopPerHour??-1));
 const warnings=[];
 if(!base.samples)warnings.push({kind:'missing',title:'Belum ada pengukuran interval baseline',detail:'Data interval (volume, antrean, akses) akan terisi otomatis dari deteksi CCTV AI.'});
 if(wait.length)warnings.push({kind:'observed',title:`${wait.length} peristiwa menunggu tercatat`,detail:'Dari data kejadian yang tersimpan. Periksa posisi dan waktu terhadap arus utama.'});
 if(long.length)warnings.push({kind:'observed',title:`${long.length} peristiwa melewati ${threshold} detik`,detail:'Batas adalah ambang analisis yang dapat diubah, bukan ketentuan hukum lalu lintas.'});
 if(base.rows.some(r=>r.blockedAccess))warnings.push({kind:'observed',title:'Ada interval dengan hambatan akses pejalan kaki',detail:'Catat posisi dan lakukan inspeksi keselamatan sebelum merekomendasikan lokasi jemput.'});
 if(base.rows.some(r=>r.availableBays>0&&r.occupiedBays>=r.availableBays))warnings.push({kind:'observed',title:'Fasilitas jemput terisi penuh pada sedikitnya satu interval',detail:'Periksa ketersediaan ruang, perputaran kendaraan dan perpindahan penumpang.'});
 const hypotheses=[];
 if(base.samples===0)hypotheses.push({id:'H0',title:'Lengkapi baseline terlebih dahulu',basis:'Belum ada interval pengukuran volume, antrean dan akses.',next:'Hubungkan CCTV AI untuk mengisi data jam sibuk dan non-sibuk.',scenario:'A0'});
 if(wait.length||long.length)hypotheses.push({id:'H1',title:'Uji batas waktu tunggu/berhenti',basis:`${wait.length} kejadian Menunggu; ${long.length} kejadian melewati ambang ${threshold} detik`,next:'Bandingkan A2 dengan A0 menggunakan volume dan waktu kedatangan sebanding.',scenario:'A2'});
 if(base.rows.some(r=>r.availableBays>0&&r.occupiedBays>=r.availableBays)||base.stopPerHour!==null&&base.stopPerHour>0)hypotheses.push({id:'H2',title:'Periksa penataan ruang jemput yang sudah tersedia',basis:`${base.samples} interval baseline, ${base.stopped} kendaraan berhenti teramati`,next:'Verifikasi kapasitas area jemput dan detour pejalan sebelum menguji A1.',scenario:'A1'});
 if(base.rows.some(r=>r.blockedAccess))hypotheses.push({id:'H3',title:'Prioritaskan lintasan pejalan kaki',basis:`${base.blockedSamples} interval baseline tercatat akses terhalang`,next:'Cek jalur penyeberangan, akses disabilitas dan titik konflik langsung di lapangan.',scenario:'A1/A2'});
 return {base,full,groups,total,waiting:wait.length,long:long.length,threshold,warnings,hypotheses,completedSessions:0};
}
function evidenceGate(readings=[],sessions=[],events=[]) {
 const baseline=summarizeReadings(readings,{phase:'baseline'}),followup=summarizeReadings(readings,{phase:'followup'}),pairedGroups=['A0','A1','A2'].reduce((a,code)=>a+comparePeriods(readings,code).comparable.length,0);
 const completed=sessions.filter(s=>s.source==='manual'&&s.status==='Selesai').length;
 return {completed,baselineCount:baseline.samples,followupCount:followup.samples,pairedGroups,manualEvents:events.filter(e=>e.source==='manual').length,
  targetSessions:12, // proposed survey plan, not verified performance target
  checks:[{label:'Interval baseline berisi antrean dan akses',value:`${baseline.samples} interval`,met:baseline.samples>=2},
   {label:'Data pembanding sesudah intervensi',value:`${followup.samples} interval`,met:followup.samples>=2},
   {label:'Zona dan periode berpasangan',value:`${pairedGroups} pasangan skenario–zona–periode`,met:pairedGroups>0},
   {label:'Kalibrasi SUMO terhadap lapangan',value:'Belum terverifikasi',met:false}]
 };
}
function screenScenario(results,criteria={}) {
 const candidates=results?.scenarios||[],maxQueue=Number(criteria.maxQueue??15),maxDetour=Number(criteria.maxDetour??150);
 const ranked=candidates.map(s=>({ ...s, passesQueue:s.queue<=maxQueue,passesAccess:s.access<=maxDetour,eligible:s.queue<=maxQueue&&s.access<=maxDetour,
   caveat:results?.engine==='heuristic'?'Hanya screening model ilustratif': 'Keluaran simulator memerlukan validasi koridor' }));
 return ranked.sort((a,b)=>Number(b.eligible)-Number(a.eligible)||a.delay-b.delay);
}


// SOURCE MODULE: js/fatmawati-layout.js
/**
 * Schematic layout of the MRT Fatmawati station frontage, in metres.
 * x runs west -> east, z runs north -> south, y is height.
 * Derived from public photos of the station (illustrative only, NOT surveyed GIS).
 */
const LAYOUT = Object.freeze({
  xMin: -170,
  xMax: 170,
  // Arterial road beside the station (the analysed street). Eastbound; lane 0 = curb lane.
  southRoad: Object.freeze({z0: 0, z1: 10.5, lanes: Object.freeze([8.75, 5.25, 1.75])}),
  // Arterial on the far side of the toll. Westbound; lane 0 = curb lane.
  northRoad: Object.freeze({z0: -30, z1: -19.5, lanes: Object.freeze([-28.25, -24.75, -21.25])}),
  // Toll JORR in the middle: context only, never analysed.
  toll: Object.freeze({z0: -17, z1: -2.5, lanes: Object.freeze([
    Object.freeze({z: -4.3, dir: 1}), Object.freeze({z: -7.9, dir: 1}),
    Object.freeze({z: -11.6, dir: -1}), Object.freeze({z: -15.2, dir: -1})
  ])}),
  sidewalkS: Object.freeze({z0: 10.5, z1: 14.5}),
  sidewalkN: Object.freeze({z0: -33.5, z1: -30}),
  // Elevated station straddling the arterial road (~175 m x 22 m; platform ~25.6 m, roof ~34 m above the road).
  station: Object.freeze({x0: -88, x1: 87, z0: -1.5, z1: 21.5, mezz: 8.5, concourse: 15, platform: 25.6, top: 34.3,
    pillarRows: Object.freeze([-1.2, 15.1, 21.1])}),
  // Service lane under the station used as the dedicated pick-up area in A1.
  bay: Object.freeze({x0: -66, x1: 66, z0: 15.7, z1: 20.7, moveZ: 16.9, slotZ: 19.4, entryX: -60, exitX: 60,
    slots: Object.freeze([-44, -37, -30, -23, -16, -9, -2, 5, 12, 19, 26, 33, 40, 47])}),
  entrances: Object.freeze([Object.freeze({x: -44, z: 13}), Object.freeze({x: 44, z: 13})]),
  zones: Object.freeze([
    Object.freeze({id: 'Zona A', x0: -128, x1: -98, note: 'barat stasiun, titik henti informal'}),
    Object.freeze({id: 'Zona B', x0: -14, x1: 14, note: 'di bawah stasiun, depan pintu masuk'}),
    Object.freeze({id: 'Zona C', x0: 22, x1: 50, note: 'di bawah stasiun, sisi timur'})
  ]),
  bayZoneId: 'Area A1',
  halte: Object.freeze({x0: 76, x1: 96, stopX: 86})
});


// SOURCE MODULE: js/traffic-sim.js
/**
 * Microscopic traffic simulation of the MRT Fatmawati frontage (illustrative).
 *
 * Pure and deterministic for a given seed: no DOM, no store, no network.
 * Car-following uses the Intelligent Driver Model; lane changes use a simple
 * gap-acceptance rule. Numbers are NOT calibrated to field counts and must be
 * labelled as illustrative wherever they are shown.
 */


const SCENARIOS = Object.freeze({
  A0: Object.freeze({id: 'A0', label: 'A0 · Kondisi eksisting', short: 'Ojol dan kendaraan pribadi menaikkan/menurunkan penumpang di lajur kiri sekitar stasiun.'}),
  A1: Object.freeze({id: 'A1', label: 'A1 · Area jemput khusus', short: 'Naik-turun penumpang dipindah ke jalur khusus di bawah stasiun (kiss & ride).'}),
  A2: Object.freeze({id: 'A2', label: 'A2 · Aturan lokasi & durasi', short: 'Berhenti hanya di Zona B/C dengan batas durasi singkat; Zona A dilarang.'})
});

/** Time-of-day presets (vehicles/hour in the analysed direction). Scaled from the reported
 *  ~3,775 pcu/h peak on RA Kartini (Dishub DKI, Aug 2025); illustrative, not a field count. */
const TIME_PRESETS = Object.freeze({
  pagi: Object.freeze({id: 'pagi', label: 'Pagi sibuk', volume: 1900, pickupShare: 12}),
  siang: Object.freeze({id: 'siang', label: 'Siang', volume: 1300, pickupShare: 8}),
  sore: Object.freeze({id: 'sore', label: 'Sore pulang kerja', volume: 2100, pickupShare: 18})
});

const SPEC = Object.freeze({
  car: {len: 4.4, wid: 1.8, h: 1.5, v0: 11.5, s0: 2, T: 1.2, a: 1.6, b: 2.4},
  motorcycle: {len: 2, wid: 0.8, h: 1.4, v0: 12.5, s0: 1, T: 0.8, a: 2.2, b: 3},
  bus: {len: 12, wid: 2.5, h: 3.2, v0: 9.5, s0: 2.5, T: 1.5, a: 1.0, b: 2},
  truck: {len: 8, wid: 2.4, h: 3, v0: 9, s0: 2.5, T: 1.5, a: 0.9, b: 2}
});
const LEN = LAYOUT.xMax - LAYOUT.xMin;
const LANE_DROP_X = 118;          // median lane of the analysed road ends (narrowing near the toll access)
const CAR_COLORS = ['#f4f5f7', '#c9ced6', '#2b2f36', '#8c939e', '#b8322f', '#2f5fa8', '#e9e2d0', '#4a4f57'];
const OJOL_COLORS = ['#1fae4b', '#00a650'];

function simRng(seed){
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const simClamp = (x, a, b) => Math.min(b, Math.max(a, x));
const smooth = t => t * t * (3 - 2 * t);
const xToS = (x, dir) => dir > 0 ? x - LAYOUT.xMin : LAYOUT.xMax - x;
const sToX = (s, dir) => dir > 0 ? LAYOUT.xMin + s : LAYOUT.xMax - s;

/** Lane descriptors: road S (analysed, eastbound), N (westbound), T (toll, context), B (A1 bay). */
function buildLanes(){
  const lanes = [];
  LAYOUT.southRoad.lanes.forEach((z, i) => lanes.push({key: `S${i}`, road: 'S', idx: i, z, dir: 1}));
  LAYOUT.northRoad.lanes.forEach((z, i) => lanes.push({key: `N${i}`, road: 'N', idx: i, z, dir: -1}));
  LAYOUT.toll.lanes.forEach((l, i) => lanes.push({key: `T${i}`, road: 'T', idx: i, z: l.z, dir: l.dir}));
  return lanes;
}
const LANES = buildLanes();
const LANE_BY_KEY = Object.fromEntries(LANES.map(l => [l.key, l]));

function createSim(opts = {}){
  const o = {scenario: 'A0', volume: 2100, pickupShare: 18, dwell: 55, ruleDwell: 20, seed: 7, ...opts};
  if (!SCENARIOS[o.scenario]) o.scenario = 'A0';
  o.volume = simClamp(o.volume, 600, 3600);
  o.pickupShare = simClamp(o.pickupShare, 0, 60);
  o.dwell = simClamp(o.dwell, 10, 240);
  o.ruleDwell = simClamp(o.ruleDwell, 5, 120);
  const rand = simRng(o.seed);
  const sim = {
    o, rand, t: 0, nextId: 1, vehicles: [], peds: [],
    nextSpawn: Object.fromEntries(LANES.map(l => [l.key, rand() * 2])),
    nextBus: 8, nextPed: 0,
    bay: LAYOUT.bay.slots.map(() => null),
    live: {speed: 0, queue: 0, blocked: 0},
    stats: null
  };
  resetStats(sim);
  return sim;
}

function resetStats(sim){
  sim.stats = {from: sim.t, exited: 0, delaySum: 0, delayN: 0, speedSum: 0, speedN: 0,
    queueSum: 0, queueMax: 0, blockSum: 0, conflicts: 0, alight: 0, spill: 0, backlog: 0};
}

/* ------------------------------------------------------------------ spawning */
function pickClass(r){ return r < 0.56 ? 'car' : r < 0.94 ? 'motorcycle' : 'truck'; }

function stopPlan(sim, cls){
  const {o, rand} = sim;
  const zones = LAYOUT.zones;
  const dwell = () => simClamp(o.dwell * Math.exp((rand() - 0.5) * 1.1), 8, 240);
  let scenario = o.scenario;
  if (scenario === 'A1' && rand() < 0.1) scenario = 'A0';   // non-compliance
  if (scenario === 'A2' && rand() < 0.15) scenario = 'A0';
  if (scenario === 'A1') return {mode: 'bay', dwell: dwell()};
  if (scenario === 'A2'){
    const z = zones[1 + Math.floor(rand() * 2)];
    return {mode: 'curb', zone: z.id, stopX: z.x0 + 3 + rand() * (z.x1 - z.x0 - 6), dwell: Math.min(dwell(), o.ruleDwell + rand() * 10)};
  }
  const r = rand();
  const z = r < 0.42 ? zones[0] : r < 0.82 ? zones[1] : zones[2];
  const plan = {mode: 'curb', zone: z.id, stopX: z.x0 + 3 + rand() * (z.x1 - z.x0 - 6), dwell: dwell()};
  if (cls === 'motorcycle') plan.dwell *= 0.7;
  return plan;
}

function makeVehicle(sim, lane, cls, extra = {}){
  const spec = SPEC[cls];
  const r = sim.rand;
  return {
    id: `v${sim.nextId++}`, cls, spec, road: lane.road, lane: lane.idx, fromLane: lane.idx, prog: 1,
    dir: lane.dir, s: 0, v: spec.v0 * (0.75 + r() * 0.2), z: lane.z, yaw: lane.dir > 0 ? 0 : Math.PI,
    color: CAR_COLORS[Math.floor(r() * CAR_COLORS.length)], conf: 0.82 + r() * 0.16,
    state: 'drive', plan: null, dwellLeft: 0, dwellAcc: 0, spawnT: sim.t, cooldown: 0, kind: 'umum',
    v0: spec.v0 * (0.9 + r() * 0.2), ...extra
  };
}

function canSpawn(sim, lane, len){
  const arr = sim._idx?.get(lane.key);
  if (!arr || !arr.length) return true;
  return arr[0].s - arr[0].spec.len / 2 > len + 3;
}

function spawn(sim){
  const {o, rand} = sim;
  for (const lane of LANES){
    if (sim.t < sim.nextSpawn[lane.key]) continue;
    let rate;
    if (lane.road === 'S') rate = o.volume / 3600 * [0.3, 0.37, 0.33][lane.idx];
    else if (lane.road === 'N') rate = o.volume * 0.75 / 3600 / 3;
    else rate = 1700 / 3600;
    const cls = lane.road === 'T' ? (rand() < 0.85 ? 'car' : 'truck') : pickClass(rand());
    if (!canSpawn(sim, lane, SPEC[cls].len)){
      if (lane.road === 'S') sim.stats.backlog += 1;
      sim.nextSpawn[lane.key] = sim.t + 0.6;
      continue;
    }
    const extra = {};
    if (lane.road === 'S' && cls !== 'truck' && rand() * 100 < o.pickupShare){
      extra.plan = stopPlan(sim, cls);
      extra.state = 'seek';
      extra.kind = rand() < 0.7 ? 'ojol' : 'pribadi';
      if (extra.kind === 'ojol') extra.color = OJOL_COLORS[Math.floor(rand() * 2)];
    }
    if (lane.road === 'T') extra.v0 = 20 + rand() * 4;
    sim.vehicles.push(makeVehicle(sim, lane, cls, extra));
    sim.nextSpawn[lane.key] = sim.t - Math.log(1 - rand()) / Math.max(rate, 1e-4);
  }
  if (sim.t >= sim.nextBus){
    const lane = LANE_BY_KEY.S0;
    if (canSpawn(sim, lane, SPEC.bus.len)){
      sim.vehicles.push(makeVehicle(sim, lane, 'bus', {kind: 'transjakarta', color: '#1f5fbf', state: 'seek',
        plan: {mode: 'curb', zone: 'Halte TJ', stopX: LAYOUT.halte.stopX, dwell: 18 + rand() * 16, bus: true}}));
      sim.nextBus = sim.t + 80 + rand() * 60;
    } else sim.nextBus = sim.t + 2;
  }
}

/** Spawn an ojol that immediately stops at x on the curb lane (interactive "place" tool). */
function placeStoppedVehicle(sim, x, cls = 'motorcycle'){
  const lane = LANE_BY_KEY.S0;
  const spec = SPEC[cls];
  const s = xToS(simClamp(x, LAYOUT.xMin + 20, LAYOUT.xMax - 20), 1);
  for (const v of sim.vehicles){
    if (v.road === 'S' && (v.lane === 0 || (v.prog < 1 && v.fromLane === 0)) && Math.abs(v.s - s) < (v.spec.len + spec.len) / 2 + 1) return null;
  }
  const zone = LAYOUT.zones.find(z => x >= z.x0 && x <= z.x1)?.id || 'Di luar zona';
  const veh = makeVehicle(sim, lane, cls, {kind: 'ojol', color: OJOL_COLORS[0], s, v: 0, state: 'stopped',
    plan: {mode: 'curb', zone, stopX: x, dwell: 75}, dwellLeft: 75, placed: true});
  sim.vehicles.push(veh);
  addPassenger(sim, veh);
  return veh.id;
}

/* ------------------------------------------------------------------ helpers */
function occupies(v, road, idx){ return v.road === road && (v.lane === idx || (v.prog < 0.65 && v.fromLane === idx)); }

function buildIndex(sim){
  const idx = new Map();
  const push = (key, v) => { let a = idx.get(key); if (!a){ a = []; idx.set(key, a); } a.push(v); };
  for (const v of sim.vehicles){
    if (v.road === 'B'){ if (v.state !== 'bayStop') push('Bmove', v); continue; }
    push(v.road + v.lane, v);
    if (v.prog < 0.65 && v.fromLane !== v.lane) push(v.road + v.fromLane, v);
  }
  for (const a of idx.values()) a.sort((p, q) => p.s - q.s);
  sim._idx = idx;
}
function neighboursIn(arr, me){
  let lo = 0, hi = arr.length;
  while (lo < hi){ const m = (lo + hi) >> 1; if (arr[m].s < me.s) lo = m + 1; else hi = m; }
  let lead = null, follow = null;
  for (let i = lo; i < arr.length; i++) if (arr[i] !== me){ lead = arr[i]; break; }
  for (let i = lo - 1; i >= 0; i--) if (arr[i] !== me){ follow = arr[i]; break; }
  return {lead, follow};
}
function laneNeighbours(sim, me, road, idx){
  return neighboursIn(sim._idx.get(road + idx) || [], me);
}
const gapTo = (me, other) => other.s - other.spec.len / 2 - (me.s + me.spec.len / 2);

function idm(v, spec, v0, gap, dv){
  const sStar = spec.s0 + Math.max(0, v * spec.T + v * dv / (2 * Math.sqrt(spec.a * spec.b)));
  const free = 1 - Math.pow(Math.max(0, v) / v0, 4);
  const inter = gap > 0.05 ? (sStar / gap) ** 2 : 60;
  return simClamp(spec.a * (free - inter), -9, spec.a);
}

function laneIsOpen(road, idx, s){
  return !(road === 'S' && idx === 2 && sToX(s, 1) > LANE_DROP_X - 4);
}

function tryLaneChange(sim, v, target){
  if (target < 0 || target > 2 || v.prog < 1 || v.cooldown > 0) return false;
  if (!laneIsOpen(v.road, target, v.s)) return false;
  const {lead, follow} = laneNeighbours(sim, v, v.road, target);
  const moto = v.cls === 'motorcycle';
  const frontNeed = (moto ? 1.5 : 3) + v.v * (moto ? 0.3 : 0.6);
  if (lead && gapTo(v, lead) < frontNeed) return false;
  if (follow){
    const backGap = gapTo(follow, v);
    if (backGap < (moto ? 1.5 : 3) + follow.v * (moto ? 0.4 : 0.9)) return false;
  }
  v.fromLane = v.lane; v.lane = target; v.prog = 0; v.cooldown = moto ? 1.5 : 3;
  return true;
}

function addPassenger(sim, v){
  const x = sToX(v.s, v.dir);
  const fromZ = v.road === 'B' ? LAYOUT.bay.slotZ : v.z;
  const ent = LAYOUT.entrances.reduce((a, b) => Math.abs(b.x - x) < Math.abs(a.x - x) ? b : a);
  sim.peds.push({id: `p${sim.nextId++}`, x, z: fromZ, path: v.road === 'B'
    ? [[x, LAYOUT.station.z0 + 6]]
    : [[x, LAYOUT.sidewalkS.z0 + 1.5], [ent.x, ent.z]], speed: 1.1 + sim.rand() * 0.4, passenger: true});
  sim.stats.alight += 1;
  if (v.road === 'S' && v.lane >= 1) sim.stats.conflicts += 1;
}

function spawnBackgroundPed(sim){
  const r = sim.rand;
  const ent = LAYOUT.entrances[r() < 0.5 ? 0 : 1];
  const x = ent.x + (r() - 0.5) * 160;
  const z = LAYOUT.sidewalkS.z0 + 1 + r() * 2.5;
  const toStation = r() < 0.6;
  sim.peds.push(toStation
    ? {id: `p${sim.nextId++}`, x, z, path: [[ent.x, ent.z]], speed: 1.1 + r() * 0.5}
    : {id: `p${sim.nextId++}`, x: ent.x, z: ent.z, path: [[x, z]], speed: 1.1 + r() * 0.5});
}

/* ------------------------------------------------------------------ main step */
function bayFreeSlot(sim){
  for (let i = sim.bay.length - 1; i >= 0; i--) if (!sim.bay[i]) return i;
  return -1;
}

function tick(sim, dt){
  sim.t += dt;
  buildIndex(sim);
  spawn(sim);
  buildIndex(sim);
  if (sim.t >= sim.nextPed){ spawnBackgroundPed(sim); sim.nextPed = sim.t + 1.4 + sim.rand() * 1.6; }
  const L = LAYOUT, bayEntryS = xToS(L.bay.entryX, 1), bayExitS = xToS(L.bay.exitX, 1);

  for (const v of sim.vehicles){
    v.cooldown = Math.max(0, v.cooldown - dt);
    const x = sToX(v.s, v.dir);
    // ---- intent: lane choice
    if (v.road === 'S' && v.prog >= 1){
      if (v.state === 'seek' && v.plan){
        const targetS = v.plan.mode === 'bay' ? bayEntryS : xToS(v.plan.stopX, 1);
        if (v.plan.mode === 'bay' && v.s > bayEntryS - 160 && bayFreeSlot(sim) < 0 && !v.spilled){
          v.spilled = true; sim.stats.spill += 1;
          const z = L.zones[2];
          v.plan = {...v.plan, mode: 'curb', zone: z.id, stopX: z.x0 + 3 + sim.rand() * (z.x1 - z.x0 - 6)};
        }
        if (v.lane > 0 && v.s > targetS - 170) tryLaneChange(sim, v, v.lane - 1);
        if (v.s > targetS - 14){
          if (v.plan.mode === 'bay' && v.lane === 0) v.state = 'toBay';
          else if (v.plan.mode === 'curb' && v.lane <= 1) v.state = 'approach';
          else { v.state = 'drive'; v.plan = null; }
        }
      } else if (v.state === 'drive'){
        if (v.lane === 2 && x > LANE_DROP_X - 70) tryLaneChange(sim, v, 1);
        else {
          const {lead} = laneNeighbours(sim, v, 'S', v.lane);
          if (lead && lead.v < 1.5 && gapTo(v, lead) < 30){
            if (!tryLaneChange(sim, v, v.lane + 1) && v.lane > 0 && lead.state === 'stopped') tryLaneChange(sim, v, v.lane - 1);
          }
        }
      }
    }
    if (v.prog < 1){
      v.prog = Math.min(1, v.prog + dt / (v.cls === 'motorcycle' ? 1.2 : 2.4));
    }
    // ---- longitudinal
    if (v.state === 'stopped' || v.state === 'bayStop'){
      v.v = 0; v.dwellLeft -= dt; v.dwellAcc += dt;
      if (v.dwellLeft <= 0){
        if (v.state === 'bayStop'){ sim.bay[v.slot] = null; v.state = 'bayOut'; v.slot = -1; }
        else { v.state = 'drive'; v.plan = null; v.leftStop = true; }
      }
    } else {
      let v0 = v.v0, lead = null, gap = Infinity, dv = 0;
      if (v.road === 'B'){
        v0 = 5;
        lead = neighboursIn(sim._idx.get('Bmove') || [], v).lead;
      } else {
        lead = laneNeighbours(sim, v, v.road, v.lane).lead;
        if (v.prog < 0.65){
          const other = laneNeighbours(sim, v, v.road, v.fromLane).lead;
          if (other && (!lead || other.s < lead.s)) lead = other;
        }
      }
      if (lead){ gap = gapTo(v, lead); dv = v.v - lead.v; }
      // Virtual obstacles: stop point, bay entry, lane drop, bay exit merge.
      const obstacle = s => { const g = s - (v.s + v.spec.len / 2); if (g < gap){ gap = g; dv = v.v; } };
      if (v.state === 'approach') obstacle(xToS(v.plan.stopX, 1) + v.spec.len / 2);
      if (v.road === 'S' && v.lane === 2 && v.prog >= 1) obstacle(xToS(LANE_DROP_X, 1));
      if (v.state === 'toBay'){ v0 = Math.min(v0, 5); }
      if (v.road === 'B' && v.state === 'bay') obstacle(xToS(L.bay.slots[v.slot], 1) + v.spec.len / 2);
      if (v.road === 'B' && v.state === 'bayOut') obstacle(bayExitS + 2);
      const acc = idm(v.v, v.spec, v0, gap, dv);
      v.v = Math.max(0, v.v + acc * dt);
      v.s += v.v * dt;
    }
    // ---- state transitions
    if (v.state === 'approach' && v.v < 0.4 && Math.abs(xToS(v.plan.stopX, 1) - v.s) < 3){
      v.state = 'stopped'; v.dwellLeft = v.plan.dwell; v.dwellAcc = 0; v.v = 0;
      if (!v.plan.bus) addPassenger(sim, v);
    }
    if (v.state === 'toBay' && v.s >= bayEntryS){
      const slot = bayFreeSlot(sim);
      if (slot >= 0){ v.road = 'B'; v.state = 'bay'; v.slot = slot; sim.bay[slot] = v.id; v.rampT = 0; }
      else { v.state = 'drive'; v.plan = null; }
    }
    if (v.road === 'B' && v.state === 'bay' && v.v < 0.4 && Math.abs(xToS(L.bay.slots[v.slot], 1) - v.s) < 3){
      v.state = 'bayStop'; v.dwellLeft = v.plan.dwell; v.dwellAcc = 0; addPassenger(sim, v);
    }
    if (v.road === 'B' && v.state === 'bayOut' && v.s >= bayExitS - 7){
      const lane = LANE_BY_KEY.S0;
      const {lead, follow} = laneNeighbours(sim, v, 'S', 0);
      const okFront = !lead || gapTo(v, lead) > 4;
      const okBack = !follow || gapTo(follow, v) > 5 + follow.v * 1.1;
      if (okFront && okBack){ v.road = 'S'; v.lane = 0; v.fromLane = 0; v.prog = 1; v.state = 'drive'; v.plan = null; v.z = lane.z; v.rampT = 0; v.leftStop = true; }
    }
    // ---- lateral position + heading
    if (v.road === 'B'){
      v.rampT = Math.min(1, (v.rampT || 0) + dt / 3);
      const targetZ = v.state === 'bayStop' ? L.bay.slotZ : L.bay.moveZ;
      v.z += (targetZ - v.z) * Math.min(1, dt * 1.6);
    } else if (v.road !== 'B'){
      const lz = LANE_BY_KEY[`${v.road}${v.lane}`].z, fz = LANE_BY_KEY[`${v.road}${v.fromLane}`].z;
      const nz = fz + (lz - fz) * smooth(v.prog);
      const stopOffset = v.state === 'stopped' && v.road === 'S' && v.lane === 0 ? 0.6 : 0;
      v.z = nz + stopOffset;
    }
    const dz = v.prevZ === undefined ? 0 : v.z - v.prevZ;
    const dx = Math.max(0.01, v.v * dt);
    v.yaw = (v.dir > 0 ? 0 : Math.PI) + (v.dir > 0 ? 1 : -1) * Math.atan2(dz, dx) * 0.8;
    v.prevZ = v.z;
    v.x = sToX(v.s, v.dir);
  }

  // ---- exits + stats
  const keep = [];
  for (const v of sim.vehicles){
    if (v.s > LEN + 10){
      if (v.road === 'S' && sim.t > sim.stats.from){
        sim.stats.exited += 1;
        if (!v.plan && !v.leftStop && v.cls !== 'bus'){ sim.stats.delaySum += Math.max(0, (sim.t - v.spawnT) - LEN / v.v0); sim.stats.delayN += 1; }
      }
      continue;
    }
    keep.push(v);
  }
  sim.vehicles = keep;
  for (const p of sim.peds){
    const target = p.path[0];
    if (!target){ p.done = true; continue; }
    const dx = target[0] - p.x, dz = target[1] - p.z, d = Math.hypot(dx, dz);
    if (d < 0.4) p.path.shift();
    else { p.x += dx / d * p.speed * dt; p.z += dz / d * p.speed * dt; p.heading = Math.atan2(dz, dx); }
  }
  sim.peds = sim.peds.filter(p => !p.done && p.path.length);
  sample(sim, dt);
}

function sample(sim, dt){
  const st = sim.stats;
  let speedSum = 0, speedN = 0, blocked = 0, queue = 0;
  const perLane = [[], [], []];
  for (const v of sim.vehicles){
    if (v.road !== 'S') continue;
    if (v.state === 'stopped') blocked += 1;
    if (v.x > -130 && v.x < 130 && v.state !== 'stopped'){ speedSum += v.v; speedN += 1; }
    perLane[v.lane].push(v);
  }
  for (const lane of perLane){
    lane.sort((a, b) => a.s - b.s);
    let start = null, prev = null;
    for (const v of lane){
      const slow = v.v < 2 || v.state === 'stopped';
      if (slow && prev && start && v.s - v.spec.len / 2 - (prev.s + prev.spec.len / 2) < 12){ queue = Math.max(queue, v.s + v.spec.len / 2 - (start.s - start.spec.len / 2)); }
      else if (slow){ start = v; }
      else start = null;
      prev = slow ? v : null;
    }
  }
  const k = Math.min(1, dt * 0.5);
  sim.live.speed += ((speedN ? speedSum / speedN * 3.6 : 40) - sim.live.speed) * k;
  sim.live.queue = queue;
  sim.live.blocked = blocked;
  if (sim.t <= st.from) return;
  st.speedSum += speedSum * dt; st.speedN += speedN * dt;
  st.queueSum += queue * dt; st.queueMax = Math.max(st.queueMax, queue);
  st.blockSum += blocked * dt;
}

function stepSim(sim, dt){
  let rem = Math.min(dt, 2);
  while (rem > 1e-6){ const d = Math.min(0.1, rem); tick(sim, d); rem -= d; }
}

function simMetrics(sim){
  const st = sim.stats, span = Math.max(1, sim.t - st.from);
  return {
    seconds: span,
    avgSpeedKmh: st.speedN ? st.speedSum / st.speedN * 3.6 : 0,
    avgQueueM: st.queueSum / span,
    maxQueueM: st.queueMax,
    avgBlocked: st.blockSum / span,
    throughputVph: st.exited * 3600 / span,
    delaySec: st.delayN ? st.delaySum / st.delayN : 0,
    conflictsPerHour: st.conflicts * 3600 / span,
    alightPerHour: st.alight * 3600 / span,
    spill: st.spill,
    live: {...sim.live}
  };
}

/** Run one scenario headless (fast-forward) and return its metrics after warm-up. */
function runScenario(opts, seconds = 600, warmup = 120){
  const sim = createSim(opts);
  for (let t = 0; t < warmup; t += 0.5) stepSim(sim, 0.5);
  resetStats(sim);
  for (let t = 0; t < seconds; t += 0.5) stepSim(sim, 0.5);
  return simMetrics(sim);
}



// SOURCE MODULE: js/sim-readings-data.js
/** Generated by tools/gen_sim_readings.mjs from the SIMPUL traffic simulation. Do not edit by hand.
 * Interval data per zone, period and scenario; labelled source:'simulation', never field data. */
const SIM_READINGS=Object.freeze([
  {"id":"sim-A0-peak-A","at":"2026-11-16T10:00:00.000Z","recordedAt":"2026-11-16T10:00:00.000Z","phase":"baseline","scenario":"A0","period":"Jam sibuk","zone":"Zona A","minutes":10,"passingVehicles":315,"stoppedVehicles":25,"maxQueue":15,"accessMeters":84,"pedestrians":12,"blockedAccess":true,"availableBays":0,"occupiedBays":0,"source":"simulation","sessionId":null,"note":"Simulasi CCTV AI"},
  {"id":"sim-A0-peak-B","at":"2026-11-16T10:00:00.000Z","recordedAt":"2026-11-16T10:00:00.000Z","phase":"baseline","scenario":"A0","period":"Jam sibuk","zone":"Zona B","minutes":10,"passingVehicles":297,"stoppedVehicles":12,"maxQueue":9,"accessMeters":59,"pedestrians":12,"blockedAccess":false,"availableBays":0,"occupiedBays":0,"source":"simulation","sessionId":null,"note":"Simulasi CCTV AI"},
  {"id":"sim-A0-peak-C","at":"2026-11-16T10:00:00.000Z","recordedAt":"2026-11-16T10:00:00.000Z","phase":"baseline","scenario":"A0","period":"Jam sibuk","zone":"Zona C","minutes":10,"passingVehicles":295,"stoppedVehicles":4,"maxQueue":7,"accessMeters":23,"pedestrians":12,"blockedAccess":false,"availableBays":0,"occupiedBays":0,"source":"simulation","sessionId":null,"note":"Simulasi CCTV AI"},
  {"id":"sim-A1-peak-A","at":"2026-11-16T10:00:00.000Z","recordedAt":"2026-11-16T10:00:00.000Z","phase":"followup","scenario":"A1","period":"Jam sibuk","zone":"Zona A","minutes":10,"passingVehicles":368,"stoppedVehicles":2,"maxQueue":6,"accessMeters":20,"pedestrians":20,"blockedAccess":true,"availableBays":14,"occupiedBays":11,"source":"simulation","sessionId":null,"note":"Simulasi CCTV AI"},
  {"id":"sim-A1-peak-B","at":"2026-11-16T10:00:00.000Z","recordedAt":"2026-11-16T10:00:00.000Z","phase":"followup","scenario":"A1","period":"Jam sibuk","zone":"Zona B","minutes":10,"passingVehicles":309,"stoppedVehicles":5,"maxQueue":3,"accessMeters":20,"pedestrians":20,"blockedAccess":false,"availableBays":14,"occupiedBays":11,"source":"simulation","sessionId":null,"note":"Simulasi CCTV AI"},
  {"id":"sim-A1-peak-C","at":"2026-11-16T10:00:00.000Z","recordedAt":"2026-11-16T10:00:00.000Z","phase":"followup","scenario":"A1","period":"Jam sibuk","zone":"Zona C","minutes":10,"passingVehicles":308,"stoppedVehicles":2,"maxQueue":3,"accessMeters":20,"pedestrians":20,"blockedAccess":false,"availableBays":14,"occupiedBays":11,"source":"simulation","sessionId":null,"note":"Simulasi CCTV AI"},
  {"id":"sim-A2-peak-A","at":"2026-11-16T10:00:00.000Z","recordedAt":"2026-11-16T10:00:00.000Z","phase":"followup","scenario":"A2","period":"Jam sibuk","zone":"Zona A","minutes":10,"passingVehicles":322,"stoppedVehicles":5,"maxQueue":8,"accessMeters":84,"pedestrians":15,"blockedAccess":true,"availableBays":0,"occupiedBays":0,"source":"simulation","sessionId":null,"note":"Simulasi CCTV AI"},
  {"id":"sim-A2-peak-B","at":"2026-11-16T10:00:00.000Z","recordedAt":"2026-11-16T10:00:00.000Z","phase":"followup","scenario":"A2","period":"Jam sibuk","zone":"Zona B","minutes":10,"passingVehicles":313,"stoppedVehicles":17,"maxQueue":12,"accessMeters":59,"pedestrians":15,"blockedAccess":true,"availableBays":0,"occupiedBays":0,"source":"simulation","sessionId":null,"note":"Simulasi CCTV AI"},
  {"id":"sim-A2-peak-C","at":"2026-11-16T10:00:00.000Z","recordedAt":"2026-11-16T10:00:00.000Z","phase":"followup","scenario":"A2","period":"Jam sibuk","zone":"Zona C","minutes":10,"passingVehicles":309,"stoppedVehicles":24,"maxQueue":10,"accessMeters":23,"pedestrians":15,"blockedAccess":true,"availableBays":0,"occupiedBays":0,"source":"simulation","sessionId":null,"note":"Simulasi CCTV AI"},
  {"id":"sim-A0-offpeak-A","at":"2026-11-16T06:00:00.000Z","recordedAt":"2026-11-16T06:00:00.000Z","phase":"baseline","scenario":"A0","period":"Luar jam sibuk","zone":"Zona A","minutes":10,"passingVehicles":230,"stoppedVehicles":6,"maxQueue":4,"accessMeters":84,"pedestrians":5,"blockedAccess":true,"availableBays":0,"occupiedBays":0,"source":"simulation","sessionId":null,"note":"Simulasi CCTV AI"},
  {"id":"sim-A0-offpeak-B","at":"2026-11-16T06:00:00.000Z","recordedAt":"2026-11-16T06:00:00.000Z","phase":"baseline","scenario":"A0","period":"Luar jam sibuk","zone":"Zona B","minutes":10,"passingVehicles":232,"stoppedVehicles":6,"maxQueue":3,"accessMeters":59,"pedestrians":5,"blockedAccess":false,"availableBays":0,"occupiedBays":0,"source":"simulation","sessionId":null,"note":"Simulasi CCTV AI"},
  {"id":"sim-A0-offpeak-C","at":"2026-11-16T06:00:00.000Z","recordedAt":"2026-11-16T06:00:00.000Z","phase":"baseline","scenario":"A0","period":"Luar jam sibuk","zone":"Zona C","minutes":10,"passingVehicles":232,"stoppedVehicles":5,"maxQueue":3,"accessMeters":23,"pedestrians":5,"blockedAccess":false,"availableBays":0,"occupiedBays":0,"source":"simulation","sessionId":null,"note":"Simulasi CCTV AI"},
  {"id":"sim-A1-offpeak-A","at":"2026-11-16T06:00:00.000Z","recordedAt":"2026-11-16T06:00:00.000Z","phase":"followup","scenario":"A1","period":"Luar jam sibuk","zone":"Zona A","minutes":10,"passingVehicles":237,"stoppedVehicles":0,"maxQueue":0,"accessMeters":20,"pedestrians":5,"blockedAccess":false,"availableBays":14,"occupiedBays":5,"source":"simulation","sessionId":null,"note":"Simulasi CCTV AI"},
  {"id":"sim-A1-offpeak-B","at":"2026-11-16T06:00:00.000Z","recordedAt":"2026-11-16T06:00:00.000Z","phase":"followup","scenario":"A1","period":"Luar jam sibuk","zone":"Zona B","minutes":10,"passingVehicles":218,"stoppedVehicles":0,"maxQueue":2,"accessMeters":20,"pedestrians":5,"blockedAccess":false,"availableBays":14,"occupiedBays":5,"source":"simulation","sessionId":null,"note":"Simulasi CCTV AI"},
  {"id":"sim-A1-offpeak-C","at":"2026-11-16T06:00:00.000Z","recordedAt":"2026-11-16T06:00:00.000Z","phase":"followup","scenario":"A1","period":"Luar jam sibuk","zone":"Zona C","minutes":10,"passingVehicles":214,"stoppedVehicles":0,"maxQueue":2,"accessMeters":20,"pedestrians":5,"blockedAccess":false,"availableBays":14,"occupiedBays":5,"source":"simulation","sessionId":null,"note":"Simulasi CCTV AI"},
  {"id":"sim-A2-offpeak-A","at":"2026-11-16T06:00:00.000Z","recordedAt":"2026-11-16T06:00:00.000Z","phase":"followup","scenario":"A2","period":"Luar jam sibuk","zone":"Zona A","minutes":10,"passingVehicles":226,"stoppedVehicles":0,"maxQueue":0,"accessMeters":84,"pedestrians":6,"blockedAccess":false,"availableBays":0,"occupiedBays":0,"source":"simulation","sessionId":null,"note":"Simulasi CCTV AI"},
  {"id":"sim-A2-offpeak-B","at":"2026-11-16T06:00:00.000Z","recordedAt":"2026-11-16T06:00:00.000Z","phase":"followup","scenario":"A2","period":"Luar jam sibuk","zone":"Zona B","minutes":10,"passingVehicles":220,"stoppedVehicles":9,"maxQueue":3,"accessMeters":59,"pedestrians":6,"blockedAccess":false,"availableBays":0,"occupiedBays":0,"source":"simulation","sessionId":null,"note":"Simulasi CCTV AI"},
  {"id":"sim-A2-offpeak-C","at":"2026-11-16T06:00:00.000Z","recordedAt":"2026-11-16T06:00:00.000Z","phase":"followup","scenario":"A2","period":"Luar jam sibuk","zone":"Zona C","minutes":10,"passingVehicles":217,"stoppedVehicles":11,"maxQueue":3,"accessMeters":23,"pedestrians":6,"blockedAccess":false,"availableBays":0,"occupiedBays":0,"source":"simulation","sessionId":null,"note":"Simulasi CCTV AI"}
].map(r=>Object.freeze(r)));


// SOURCE MODULE: js/sim-readings.js
/**
 * Interval data from the 3D traffic simulation, in the same shape the CCTV AI will send.
 * Used by Obstacle Diagnosis and Plan & Impact only while no real AI/field intervals
 * exist, and always labelled `source:'simulation'`. Nothing here is written to the store.
 *
 * Each run simulates one period (peak = evening commute, off-peak = midday) for one
 * scenario (A0 baseline, A1/A2 follow-up) with the same seed, so before/after pairs are
 * matched on zone + period. Deterministic: the same inputs always give the same numbers.
 */




const SIM_INTERVAL_MINUTES=10;
const SIM_PERIOD_RUNS=Object.freeze([
  Object.freeze({period:'Jam sibuk',preset:TIME_PRESETS.sore,hour:17}),
  Object.freeze({period:'Luar jam sibuk',preset:TIME_PRESETS.siang,hour:13})
]);
const SIM_PHASE_RUNS=Object.freeze([['A0','baseline'],['A1','followup'],['A2','followup']]);
const SIM_SEED=11,SIM_WARMUP_SEC=90,SIM_STEP=0.5,SIM_QUEUE_UPSTREAM_M=60;
// Fixed reference day so the ledger reads like one observation day (not a claim about a real date).
const SIM_DAY='2026-11-16';

function simAccessMeters(zone,scenario){
  if(scenario==='A1')return 20; // dedicated bay under the station, next to the stairs
  const centre=(zone.x0+zone.x1)/2;
  const nearest=Math.min(...LAYOUT.entrances.map(e=>Math.abs(e.x-centre)));
  return Math.round(nearest+15);
}

/** One simulated interval per zone for a scenario + period. */
function simulateInterval(scenario,phase,run,minutes=SIM_INTERVAL_MINUTES){
  const sim=createSim({scenario,volume:run.preset.volume,pickupShare:run.preset.pickupShare,seed:SIM_SEED});
  for(let t=0;t<SIM_WARMUP_SEC;t+=SIM_STEP)stepSim(sim,SIM_STEP);
  const alightStart=sim.stats.alight;
  const zones=LAYOUT.zones.map(z=>({z,passing:new Set(),stops:new Set(),midRoad:new Set(),maxQueue:0}));
  let bayPeak=0,sampleClock=0;
  for(let t=0;t<minutes*60;t+=SIM_STEP){
    stepSim(sim,SIM_STEP);
    sampleClock+=SIM_STEP;
    const sample=sampleClock>=2;if(sample)sampleClock=0;
    let inBay=0;
    for(const v of sim.vehicles){
      if(v.state==='bayStop')inBay++;
      if(v.road!=='S'||!Number.isFinite(v.x))continue;
      for(const zs of zones){
        if(v.x>=zs.z.x0&&v.x<=zs.z.x1)zs.passing.add(v.id);
        if(v.state==='stopped'&&v.plan?.zone===zs.z.id){zs.stops.add(v.id);if(v.lane>=1)zs.midRoad.add(v.id);}
      }
    }
    bayPeak=Math.max(bayPeak,inBay);
    if(sample)for(const zs of zones){
      const queue=sim.vehicles.filter(v=>v.road==='S'&&v.state!=='stopped'&&v.v<2&&v.x>=zs.z.x0-SIM_QUEUE_UPSTREAM_M&&v.x<=zs.z.x1).length;
      zs.maxQueue=Math.max(zs.maxQueue,queue);
    }
  }
  const pedestrians=sim.stats.alight-alightStart;
  const at=new Date(`${SIM_DAY}T${String(run.hour).padStart(2,'0')}:00:00+07:00`).toISOString();
  const bays=scenario==='A1'?LAYOUT.bay.slots?.length||14:0;
  return zones.map(zs=>Object.freeze({
    id:`sim-${scenario}-${run.period==='Jam sibuk'?'peak':'offpeak'}-${zs.z.id.slice(-1)}`,
    at,recordedAt:at,phase,scenario,period:run.period,zone:zs.z.id,minutes,
    passingVehicles:zs.passing.size,stoppedVehicles:zs.stops.size,maxQueue:zs.maxQueue,
    accessMeters:simAccessMeters(zs.z,scenario),pedestrians:Math.round(pedestrians/zones.length),
    blockedAccess:zs.midRoad.size>0,availableBays:bays,occupiedBays:bays?Math.min(bays,bayPeak):0,
    source:'simulation',sessionId:null,note:'Simulasi CCTV AI'
  }));
}

function simJobs(){return SIM_PERIOD_RUNS.flatMap(run=>SIM_PHASE_RUNS.map(([scenario,phase])=>({scenario,phase,run})));}

/** All simulated intervals at once (used by tests and non-browser callers). */
function computeSimReadings(minutes=SIM_INTERVAL_MINUTES){
  return simJobs().flatMap(j=>simulateInterval(j.scenario,j.phase,j.run,minutes));
}
/** Precomputed intervals shipped with the app (regenerate: node tools/gen_sim_readings.mjs). */
function getSimReadings(){return SIM_READINGS;}


// SOURCE MODULE: js/util.js
const rupiah=n=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(Number(n)||0);
const compact=n=>new Intl.NumberFormat('id-ID',{notation:'compact',maximumFractionDigits:1}).format(Number(n)||0);
const num=n=>new Intl.NumberFormat('id-ID',{maximumFractionDigits:1}).format(Number(n)||0);
const pct=n=>(Number(n)||0).toFixed(1).replace('.',',')+'%';
const shortDate=s=>new Intl.DateTimeFormat('id-ID',{day:'2-digit',month:'short',year:'numeric'}).format(new Date(s));
const clock=s=>new Intl.DateTimeFormat('id-ID',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Jakarta'}).format(new Date(s));
const safe=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const clamp=(x,min,max)=>Math.min(max,Math.max(min,Number(x)||0));
const uid=(prefix='id')=>`${prefix}-${Math.random().toString(36).slice(2,10)}`;
function download(name,content,mime='application/json'){const blob=new Blob([content],{type:mime});const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download=name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),3000)}
const nowIso=()=>new Date().toISOString();
const isDemo=s=>s?.source==='demo';
function icon(name,size=20){
const paths={
 'cpu':'<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9zM9 1v4m6-4v4M9 19v4m6-4v4M19 9h4m-4 6h4M1 9h4m-4 6h4"/>',
 'plug-zap':'<path d="M12 3v7l-3 2 4 1-2 8 6-11-4-1 1-6M5 5l3 3m11-3-3 3"/>',
 'clipboard-list':'<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4a3 3 0 0 1 6 0M9 10h6M9 14h6M9 18h4"/>',
 'layout-dashboard':'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 'scan-line':'<path d="M4 7V5a2 2 0 0 1 2-2h3M15 3h3a2 2 0 0 1 2 2v2M20 17v2a2 2 0 0 1-2 2h-3M9 21H6a2 2 0 0 1-2-2v-2M4 12h16"/>',
 'git-compare-arrows':'<path d="M3 6h17M20 6l-3-3M20 6l-3 3M21 18H4m0 0 3-3m-3 3 3 3"/>',
 'brain-circuit':'<path d="M12 18V5a3 3 0 0 0-6 0 3 3 0 0 0-2 5 4 4 0 0 0 0 7 3 3 0 0 0 5 3l3-2Zm0 0V5a3 3 0 0 1 6 0 3 3 0 0 1 2 5 4 4 0 0 1 0 7 3 3 0 0 1-5 3l-3-2Z"/>',
 'chart-no-axes-combined':'<path d="m3 17 6-6 4 4 8-8M17 7h4v4M3 3v18h18"/>',
 'users':'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
 'smartphone':'<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M11 18h2"/>',
 'map':'<path d="M3 5 9 3l6 3 6-2v15l-6 2-6-3-6 2V5ZM9 3v15m6-12v15"/>',
 'file-text':'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Zm0 0v6h6M8 13h8M8 17h8"/>',
 'files':'<path d="M6 3h9l4 4v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM14 3v5h5M8 13h8M8 17h7"/>',
 'settings-2':'<path d="M4 7h16M4 17h16M8 4v6M16 14v6"/>',
 'arrow-right':'<path d="M5 12h14m-6-6 6 6-6 6"/>',
 'arrow-up-right':'<path d="M7 17 17 7M7 7h10v10"/>',
 'chevron-right':'<path d="m9 18 6-6-6-6"/>',
 'chevron-down':'<path d="m6 9 6 6 6-6"/>',
 'plus':'<path d="M12 5v14M5 12h14"/>',
 'minus':'<path d="M5 12h14"/>',
 'play':'<path d="m8 5 11 7-11 7V5Z"/>',
 'clock':'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 'map-pin':'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM12 10h.01"/>',
 'shield-check':'<path d="M12 2 4 5v6c0 5.5 4 9 8 11 4-2 8-5.5 8-11V5l-8-3Zm-4 10 3 3 5-6"/>',
 'activity':'<path d="M2 12h4l3-7 5 14 3-7h5"/>',
 'car':'<path d="m5 11 2-6h10l2 6M4 11h16v7H4zm2 7v2m12-2v2M7 14h.01M17 14h.01"/>',
 'route':'<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-8h6"/>',
 'target':'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 'check':'<path d="m5 12 4 4L19 6"/>',
 'alert-circle':'<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 17h.01"/>',
 'info':'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',
 'download':'<path d="M12 3v12m-4-4 4 4 4-4M4 17v4h16v-4"/>',
 'refresh-cw':'<path d="M20 7v5h-5M4 17v-5h5M6 9a7 7 0 0 1 12-2l2 5M4 12l2 5a7 7 0 0 0 12-2"/>',
 'more-horizontal':'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
 'menu':'<path d="M3 6h18M3 12h18M3 18h18"/>',
 'x':'<path d="M5 5 19 19M19 5 5 19"/>',
 'search':'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
 'calculator':'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M7 6h10v4H7zm1 8h1m4 0h1m4 0h.01M8 18h1m4 0h1m4 0h.01"/>',
 'layers':'<path d="m12 2 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
 'database':'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 4 18 4 18 0V5M3 12c0 4 18 4 18 0"/>',
 'cloud':'<path d="M20 17a4 4 0 0 0-1-7.87A7 7 0 0 0 5 10a4 4 0 0 0 0 8h13"/>',
 'external-link':'<path d="M13 5h6v6M19 5l-9 9M19 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4"/>',
 'trash-2':'<path d="M3 6h18M8 6V4h8v2m3 0-1 15H6L5 6m5 4v7m4-7v7"/>',
 'filter':'<path d="M3 4h18l-7 8v8l-4-2v-6L3 4Z"/>',
 'copy':'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
 'sliders-horizontal':'<path d="M4 7h16M4 17h16M9 4v6M15 14v6"/>',
 'file-check':'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Zm0 0v6h6M8 15l3 3 5-6"/>',
 'wifi-off':'<path d="M2 2l20 20M8 9a11 11 0 0 1 9-1M4 12a17 17 0 0 1 6-3m4 4a6 6 0 0 1 4 2M12 20h.01"/>',
 'sparkles':'<path d="m12 3 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6ZM20 17v5m-2-3h4"/>',
 'cctv':'<path d="M3 7.5 15.5 4l2 6.5L5 14 3 7.5ZM17 7.6l3.5-1 1 3.4-3.6 1M7 13.5 8 18H3m5 0v3"/>',
 'video':'<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-3v10l-6-3"/>',
 'upload':'<path d="M12 15V3m-5 5 5-5 5 5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
 'pause':'<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
 'eye':'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 'radar':'<path d="M19.1 4.9A10 10 0 1 0 22 12M16.2 7.8A6 6 0 1 0 18 12M12 12l7-7"/><circle cx="12" cy="12" r="1.5"/>',
 'car-front':'<path d="m5 11 1.6-4.4A2 2 0 0 1 8.5 5h7a2 2 0 0 1 1.9 1.6L19 11M3 17v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4H3Zm2 0v2m14-2v2M7 14h.01M17 14h.01"/>',
 'scan-search':'<path d="M4 7V5a2 2 0 0 1 2-2h3M15 3h3a2 2 0 0 1 2 2v2M20 17v2a2 2 0 0 1-2 2h-3M9 21H6a2 2 0 0 1-2-2v-2"/><circle cx="11" cy="11" r="3"/><path d="m16 16-2.8-2.8"/>',
 'map-pinned':'<path d="M18 8c0 4.5-6 9-6 9s-6-4.5-6-9a6 6 0 0 1 12 0Z"/><circle cx="12" cy="8" r="2"/><path d="M8.7 14.5 4 16v6l5-2 6 2 5-2v-6l-4.7 1.5"/>',
 'clipboard-check':'<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4a3 3 0 0 1 6 0M9 14l2 2 4-4"/>',
 'arrow-down':'<path d="M12 5v14m-6-6 6 6 6-6"/>',
 'arrow-left':'<path d="M19 12H5m6 6-6-6 6-6"/>',
 'calendar-check':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4m8-4v4M3 10h18m-12 5 2 2 4-4"/>',
 'check-circle':'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
 'clipboard-plus':'<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4a3 3 0 0 1 6 0M12 11v6m-3-3h6"/>',
 'cloud-sun':'<path d="M12 2v2M4.9 4.9l1.4 1.4M20 12h2M17.7 6.3l1.4-1.4M15.9 11.4A4 4 0 0 0 8.5 9M17 21H8a5 5 0 1 1 4.5-7.2A4 4 0 1 1 17 21Z"/>',
 'download-cloud':'<path d="M12 12v9m-4-4 4 4 4-4M20 16.6A5 5 0 0 0 18 7h-1.3A8 8 0 1 0 4 15.2"/>',
 'upload-cloud':'<path d="M12 21v-9m-4 4 4-4 4 4M20 16.6A5 5 0 0 0 18 7h-1.3A8 8 0 1 0 4 15.2"/>',
 'file-check-2':'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Zm0 0v6h6M9 15l2 2 4-4"/>',
 'gauge':'<path d="m12 14 4-4M3.3 19a10 10 0 1 1 17.4 0"/><circle cx="12" cy="14" r="1.5"/>',
 'linkedin':'<rect x="2" y="2" width="20" height="20" rx="3"/><path d="M7 10v7M7 7h.01M11 17v-7m0 3a3 3 0 0 1 6 0v4"/>',
 'list-checks':'<path d="m3 6 2 2 3-3M3 13l2 2 3-3M11 6h10M11 13h10M11 20h10"/>',
 'list-clock':'<path d="M3 6h11M3 12h7M3 18h7"/><circle cx="17" cy="16" r="5"/><path d="M17 14v2l1.5 1"/>',
 'locate-fixed':'<path d="M2 12h3m14 0h3M12 2v3m0 14v3"/><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3"/>',
 'maximize':'<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',
 'newspaper':'<path d="M4 22h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9h4M10 6h6M10 10h6M10 14h6M10 18h3"/>',
 'save':'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',
 'send':'<path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z"/>',
 'shield-alert':'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10ZM12 8v4m0 4h.01"/>',
 'train-front':'<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 10h14M9 14h.01M15 14h.01M8 21l2-4m6 4-2-4"/>',
 'waypoints':'<circle cx="12" cy="4.5" r="2.5"/><circle cx="4.5" cy="19.5" r="2.5"/><circle cx="19.5" cy="19.5" r="2.5"/><path d="M10.6 6.6 5.9 17.4M13.4 6.6l4.7 10.8M7 19.5h10"/>',
 'bike':'<circle cx="5.5" cy="17" r="3.5"/><circle cx="18.5" cy="17" r="3.5"/><path d="M15 6h2l3 11M5.5 17 9 10h6l-3 7M9 10 8 7H6"/>',
 'workflow':'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/>'};
return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||paths.info}</svg>`;
}


// SOURCE MODULE: js/views/shared.js

const pageHead=(eyebrow,title,description,actions='')=>`<header class="main-head"><div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p>${description}</p></div>${actions?`<div class="head-buttons">${actions}</div>`:''}</header>`;
const note=(body,kind='')=>`<div class="banner-note ${kind}">${icon(kind==='warning'?'alert-circle':'info',17)}<div>${body}</div></div>`;
const cardHeading=(title,description='',right='')=>`<header class="card-title"><div><h2>${title}</h2>${description?`<p>${description}</p>`:''}</div>${right}</header>`;
const button=(text,action,klass='')=>`<button type="button" class="btn ${klass}" data-action="${action}">${text}</button>`;
const tag=(text,klass='')=>`<span class="tag ${klass}">${safe(text)}</span>`;
const statCard=(ico,label,value,foot,variant='')=>`<article class="card"><div class="stat-top"><div class="stat-icon ${variant}">${icon(ico,19)}</div>${tag('PROYEK SINTETIS','slate')}</div><div class="stat-label">${label}</div><div class="stat-value">${value}</div><div class="stat-foot">${foot}</div></article>`;
const emptyState=(title,description,action='')=>`<div class="no-data"><div class="empty-icon">${icon('database',22)}</div><strong>${title}</strong><div>${description}</div>${action?`<div style="margin-top:17px">${action}</div>`:''}</div>`;
const rangeField=(id,label,min,max,val,step=1,suffix='')=>`<div class="field"><label for="${id}">${label}</label><div class="slider-row"><input id="${id}" class="scenario-input" type="range" min="${min}" max="${max}" step="${step}" value="${val}"/><strong data-range-out="${id}">${val}${suffix}</strong></div><div class="range-help"><span>${min}${suffix}</span><span>${max}${suffix}</span></div></div>`;
const numberField=(id,label,value,step=1,desc='',min=0)=>`<div class="field"><label for="${id}">${label}</label><input class="control" id="${id}" type="number" min="${min}" step="${step}" value="${value}" />${desc?`<small>${desc}</small>`:''}</div>`;
const selectField=(id,label,options,selected)=>`<div class="field"><label for="${id}">${label}</label><select id="${id}" class="control">${options.map(x=>`<option value="${safe(x)}" ${selected===x?'selected':''}>${safe(x)}</option>`).join('')}</select></div>`;


// SOURCE MODULE: js/views/diagnosis.js





const fmtDiag=x=>x===null||x===undefined?'-':num(x);
const viewDate=x=>{try{return `${shortDate(x)} / ${clock(x)} WIB`;}catch{return '-'}};
const warnings=(flags)=>flags.length?flags.map(x=>`<div class="dia-alert ${x.kind}">${icon(x.kind==='missing'?'alert-circle':'alert-triangle',18)}<div><strong>${safe(x.title)}</strong><p>${safe(x.detail)}</p></div></div>`).join(''):'<div class="dia-alert positive">Belum ada indikator masalah pada data yang tercatat. Ini bukan bukti bahwa koridor bebas hambatan.</div>';
function bars(groups){if(!groups.length)return `<div class="dia-empty">Belum ada baseline. Data interval dari CCTV AI akan menampilkan zona yang memerlukan perhatian.</div>`;
 const max=Math.max(1,...groups.map(x=>x.stopPerHour||0));return `<div class="dia-zones">${groups.map(g=>`<div class="dia-zone"><div class="dia-zone-head"><strong>${safe(g.zone)}</strong><span>${g.samples} interval / ${fmtDiag(g.minutes)} menit</span></div><div class="dia-bar-wrap"><div class="dia-bar" style="width:${Math.max(1,Math.round(100*(g.stopPerHour||0)/max))}%"></div></div><div class="dia-zone-meta"><span>Berhenti: ${fmtDiag(g.stopPerHour)} kejadian/jam</span><span>Antrean maks.: ${fmtDiag(g.peakQueue)} kendaraan</span><span>Okupansi ruang: ${fmtDiag(g.avgBayOccupancy)}${g.avgBayOccupancy===null?'':'%'}</span></div></div>`).join('')}</div>`}
function renderDiagnosis(){
 const s=getState(),src=analysisReadings(s.fieldReadings,getSimReadings()),readings=src.readings,d=diagnose(readings,s.observations,s.fieldSettings),gate=evidenceGate(readings,s.sessions,s.observations),b=d.base,f=d.full;
 return `${pageHead('ANALISIS / IDENTIFIKASI HAMBATAN','Diagnosis Hambatan','Telusuri sumber hambatan kendaraan yang menjemput, menurunkan, dan menunggu penumpang berdasarkan data interval dari deteksi CCTV AI.',`${button(`${icon('cctv',16)} Buka CCTV AI`,'goto-cctv','primary')} ${button(`${icon('download',15)} Ekspor CSV`,'export-field-readings')}`)}
${src.simulated?`<div class="sim-source-banner">${icon('cctv',18)}<div><strong>Sumber data: Simulasi CCTV AI</strong><span>Interval ${SIM_INTERVAL_MINUTES} menit per zona (jam sibuk &amp; luar jam sibuk) dihasilkan otomatis dari simulasi lalu lintas 3D Fatmawati, dengan format yang sama seperti keluaran model AI. Akan diganti otomatis oleh deteksi CCTV AI nyata.</span></div>${tag('SIMULASI','gold')}</div>`:''}<section class="dia-hero"><div><span class="dia-kicker">MENGAPA SIMPUL DIBUTUHKAN</span><h2>Titik jemput dapat padat.<br/><em>Akses menuju MRT harus tetap terjaga.</em></h2><p>Periksa hubungan antara aktivitas berhenti, ketersediaan ruang tepi jalan, antrean, dan hambatan akses pejalan kaki sebelum menguji A0, A1, dan A2.</p><div class="dia-hero-actions">${button('Lihat deteksi CCTV AI','goto-cctv','light')} ${button('Evaluasi alternatif','goto-evaluation','outline-light')}</div></div><div class="dia-chain"><div><small>01 / INPUT</small><b>Kendaraan berhenti</b><span>jumlah, durasi, titik kejadian</span></div>${icon('arrow-down',17)}<div><small>02 / KONDISI</small><b>Ruang & antrean</b><span>kapasitas zona, antrean maksimum</span></div>${icon('arrow-down',17)}<div><small>03 / DAMPAK</small><b>Akses ke MRT</b><span>jarak tempuh & hambatan pejalan</span></div></div></section>
${note('<strong>Makna angka:</strong> baseline di bawah menghitung data interval yang masuk ke SIMPUL; nantinya terisi otomatis dari deteksi CCTV AI. Selama model AI belum terhubung, interval berasal dari simulasi lalu lintas 3D Fatmawati dan diberi label SIMULASI; simulasi dan data AI nyata <strong>tidak</strong> pernah dicampur. Jumlah berhenti per jam adalah normalisasi durasi pengamatan, bukan pengukuran tundaan kendaraan atau bukti sebab-akibat.')}
<div class="dia-stats"><article class="dia-stat"><span>INTERVAL BASELINE</span><strong>${b.samples}</strong><small>${fmtDiag(b.minutes)} menit data</small></article><article class="dia-stat"><span>AKTIVITAS BERHENTI</span><strong>${fmtDiag(b.stopPerHour)}</strong><small>kejadian/jam</small></article><article class="dia-stat"><span>ANTREAN MAKSIMUM</span><strong>${fmtDiag(b.peakQueue)}</strong><small>kendaraan pada interval</small></article><article class="dia-stat"><span>AKSES TERHAMBAT</span><strong>${fmtDiag(b.blockedPercent)}${b.blockedPercent===null?'':'%'}</strong><small>proporsi interval teramati</small></article></div>
<div class="dia-grid"><section class="dia-panel"><div class="dia-panel-head"><div><span class="dia-kicker dark">HOTSPOT / DURASI-TERNORMALISASI</span><h3>Perbandingan aktivitas per zona</h3><p>Hanya fase sebelum intervensi. Zona dengan durasi observasi berbeda dibandingkan menggunakan kejadian/jam.</p></div>${tag('BASELINE','blue')}</div>${bars(d.groups)}</section>
<section class="dia-panel"><div class="dia-panel-head"><div><span class="dia-kicker dark">MEKANISME / FIELD EVIDENCE</span><h3>Indikator yang perlu ditindaklanjuti</h3><p>Ambang durasi ditetapkan tim untuk analisis, bukan regulasi.</p></div></div><div class="dia-alerts">${warnings(d.warnings)}</div><div class="dia-threshold"><label for="field-dwell-threshold">Ambang durasi berhenti <strong>${fmtDiag(d.threshold)} detik</strong></label><input id="field-dwell-threshold" class="control" type="number" min="5" max="600" step="5" value="${d.threshold}" /></div></section></div>
<section class="dia-panel dia-hypotheses"><div class="dia-panel-head"><div><span class="dia-kicker dark">DIAGNOSIS → ACTIONABLE HYPOTHESIS</span><h3>Langkah analisis yang disarankan</h3><p>Aturan transparan dari data yang tersedia; bukan rekomendasi AI atau keputusan rekayasa final.</p></div>${button('Buka perbandingan alternatif','goto-evaluation','primary')}</div><div class="dia-hypothesis-grid">${d.hypotheses.map(h=>`<article class="dia-hypothesis"><span>${safe(h.id)} / HIPOTESIS KERJA</span><strong>${safe(h.title)}</strong><p>${safe(h.basis)}</p><div><small>Tindakan berikutnya</small><b>${safe(h.next)}</b></div><em>${safe(h.scenario)}</em></article>`).join('')}</div></section>
<div class="dia-grid dia-data-grid"><section class="dia-panel"><div class="dia-panel-head"><div><span class="dia-kicker dark">DATA INTERVAL</span><h3>Ledger interval data</h3><p>Fase baseline dan tindak lanjut dicatat terpisah. Sumber utama: deteksi CCTV AI.</p></div>${button(`${icon('upload-cloud',15)} Sinkronkan`,'sync-field-readings')}</div>
<div class="table-wrap"><table class="data-table dia-table"><thead><tr><th>Waktu diamati</th><th>Fase</th><th>Skenario</th><th>Zona & periode</th><th>Durasi</th><th>Lewat</th><th>Berhenti</th><th>Antrean</th><th>Akses</th><th></th></tr></thead><tbody>${[...readings].reverse().slice(0,35).map(r=>`<tr><td>${safe(viewDate(r.at))}</td><td>${tag(r.phase==='baseline'?'SEBELUM':'SESUDAH',r.phase==='baseline'?'blue':'')}</td><td>${safe(r.scenario||'Tidak ditandai')}</td><td>${safe(r.zone)}<div class="dia-cell-minor">${safe(r.period)}</div></td><td>${fmtDiag(r.minutes)} mnt</td><td>${fmtDiag(r.passingVehicles)}</td><td>${fmtDiag(r.stoppedVehicles)}</td><td>${fmtDiag(r.maxQueue)}</td><td>${fmtDiag(r.accessMeters)} m</td><td>${r.source==='simulation'?tag('SIMULASI',''):`<button class="btn sm" data-action="delete-field-reading" data-id="${safe(r.id)}" title="Hapus interval">${icon('trash-2',14)}</button>`}</td></tr>`).join('')}</tbody></table>${!readings.length?'<div class="dia-empty">Belum ada interval data. Hubungkan CCTV AI untuk mengisi volume, antrean, dan akses per zona.</div>':''}</div></section>
<section class="dia-panel"><div class="dia-panel-head"><div><span class="dia-kicker dark">KELENGKAPAN BUKTI</span><h3>Evidence readiness</h3><p>Kelengkapan data interval sebelum dan sesudah intervensi.</p></div></div><div class="dia-readiness">${gate.checks.map(c=>`<div class="dia-check"><span class="dia-check-icon ${c.met?'met':''}">${icon(c.met?'check':'circle-dashed',15)}</span><div><strong>${safe(c.label)}</strong><small>${safe(c.value)}</small></div></div>`).join('')}</div><div class="dia-gate-note">Belum memenuhi semua pemeriksaan bukan berarti studi gagal. Artinya kesimpulan belum layak diperlakukan sebagai rekomendasi operasional yang tervalidasi.</div></section></div><details class="cctv-dev dia-dev" id="dia-dev"><summary>${icon('plug-zap',16)} Untuk tim AI: format data interval</summary><p>Model CCTV AI mengirim ringkasan per zona dan periode (volume lewat, kendaraan berhenti, antrean maksimum, jarak akses). Tombol di bawah hanya untuk menguji format data, bukan pencatatan lapangan.</p>${button(`${icon('plus',15)} Masukkan interval uji`,'add-field-reading','')}</details>`
}
const fieldReadingModal=()=>`<div class="modal-header"><div><div class="eyebrow">SURVEI / INTERVAL TERUKUR</div><h2>Tambah pengamatan interval</h2></div><button class="btn sm" type="button" data-action="close-modal" aria-label="Tutup">${icon('x')}</button></div><form id="field-reading-form"><p class="helper">Masukkan hasil hitung manual untuk satu zona dan periode. Catat sebelum atau sesudah intervensi; jangan mengisi perkiraan sebagai pengamatan.</p><div class="form-grid"><div class="field"><label for="fld-observed-at">Awal interval (waktu lokal perangkat)</label><input required id="fld-observed-at" class="control" type="datetime-local" value="${new Date(Date.now()-30*60000-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16)}" /></div><div class="field"><label for="fld-phase">Fase pengamatan</label><select id="fld-phase" class="control"><option value="baseline">Sebelum intervensi (baseline)</option><option value="followup">Sesudah intervensi (follow-up)</option></select></div><div class="field"><label for="fld-scenario">Kondisi saat diamati</label><select id="fld-scenario" class="control"><option value="A0">A0 – kondisi eksisting</option><option value="A1">A1 – pemanfaatan area jemput</option><option value="A2">A2 – aturan berhenti</option></select></div><div class="field"><label for="fld-period">Periode</label><select id="fld-period" class="control">${PERIODS.map(p=>`<option>${p}</option>`).join('')}</select></div><div class="field"><label for="fld-zone">Zona</label><select id="fld-zone" class="control"><option>Zona A</option><option>Zona B</option><option>Zona C</option></select></div><div class="field"><label for="fld-minutes">Durasi pengamatan (menit)</label><input required id="fld-minutes" class="control" type="number" min="5" max="240" value="30" /></div><div class="field"><label for="fld-passing">Kendaraan lewat (unit)</label><input required id="fld-passing" class="control" type="number" min="0" max="50000" value="0" /></div><div class="field"><label for="fld-stopped">Kendaraan berhenti (unit)</label><input required id="fld-stopped" class="control" type="number" min="0" max="50000" value="0" /></div><div class="field"><label for="fld-queue">Antrean maksimum (kendaraan)</label><input required id="fld-queue" class="control" type="number" min="0" max="2000" value="0" /></div><div class="field"><label for="fld-access">Jarak/detour akses pejalan (meter)</label><input required id="fld-access" class="control" type="number" min="0" max="10000" value="0" /></div><div class="field"><label for="fld-pedestrians">Pejalan kaki teramati (orang)</label><input required id="fld-pedestrians" class="control" type="number" min="0" max="50000" value="0" /></div><div class="field"><label for="fld-blocked">Akses pejalan terhalang?</label><select id="fld-blocked" class="control"><option value="no">Tidak</option><option value="yes">Ya</option></select></div><div class="field"><label for="fld-bays">Kapasitas ruang jemput (unit, 0 = tidak diketahui)</label><input required id="fld-bays" class="control" type="number" min="0" max="1000" value="0" /></div><div class="field"><label for="fld-occupied">Ruang jemput terisi (unit)</label><input required id="fld-occupied" class="control" type="number" min="0" max="1000" value="0" /></div></div><div class="field" style="margin-top:12px"><label for="fld-note">Keterangan pengamatan</label><textarea id="fld-note" class="control" maxlength="400" placeholder="Lokasi, kondisi akses, cuaca, atau catatan pengukuran (tanpa identitas pribadi)"></textarea></div><p class="helper">Waktu pengamatan diisi sesuai awal interval; waktu penyimpanan dicatat otomatis secara terpisah. Fase sebelum harus A0; setelah pilih kondisi yang benar-benar telah diterapkan. Untuk perbandingan adil, gunakan definisi zona, metode, durasi dan periode yang konsisten. Pengamatan manual memerlukan izin serta prosedur keselamatan.</p><div class="modal-foot"><button type="button" class="btn" data-action="close-modal">Batal</button><button type="submit" class="btn primary">${icon('check',16)} Simpan interval</button></div></form>`;


// SOURCE MODULE: js/pilot.js
/**
 * Pilot survey coverage and evidence-quality rules.
 * Proposal basis: 12 sessions of 30–60 min. Zone/period allocation below is
 * a configurable planning ASSUMPTION, not a requirement dictated by the PDF.
 * All counts come from explicitly reviewed, non-synthetic manual sessions.
 */
const DEFAULT_PROTOCOL = Object.freeze({
  zones:['Zona A','Zona B','Zona C'],
  periods:['Jam sibuk','Luar jam sibuk'],
  replicates:2,
  minMinutes:30,
  maxMinutes:60
});

function normalizeProtocol(input={}) {
  const zones=Array.isArray(input.zones)?input.zones.filter(x=>DEFAULT_PROTOCOL.zones.includes(x)):DEFAULT_PROTOCOL.zones;
  const periods=Array.isArray(input.periods)?input.periods.filter(x=>DEFAULT_PROTOCOL.periods.includes(x)):DEFAULT_PROTOCOL.periods;
  const replicates=Number(input.replicates??2);
  const minMinutes=Number(input.minMinutes??30),maxMinutes=Number(input.maxMinutes??60);
  if(!zones.length || !periods.length || !Number.isInteger(replicates)||replicates<1||replicates>5||
     !Number.isInteger(minMinutes)||!Number.isInteger(maxMinutes)||minMinutes<5||maxMinutes>240||maxMinutes<minMinutes) {
    throw new Error('Protokol survei tidak valid. Periksa zona, periode, replikasi, dan batas menit.');
  }
  return {zones:[...new Set(zones)],periods:[...new Set(periods)],replicates,minMinutes,maxMinutes};
}
function sessionQuality(session,review,events=[],protocol=DEFAULT_PROTOCOL) {
  const reasons=[];
  if(session?.source!=='manual')reasons.push('Bukan sesi manual');
  if(!protocol.zones.includes(session?.zone))reasons.push('Zona tidak tercakup protokol');
  if(!protocol.periods.includes(session?.period))reasons.push('Periode belum diberi label');
  const start=Date.parse(session?.startedAt??''),end=Date.parse(session?.endedAt??'');
  const duration=Number.isFinite(start)&&Number.isFinite(end)?(end-start)/60000:null;
  if(duration===null||duration<=0)reasons.push('Sesi belum selesai atau timestamp tidak sah');
  else if(duration<protocol.minMinutes||duration>protocol.maxMinutes)reasons.push('Durasi di luar batas protokol');
  const sessionEvents=events.filter(x=>x.source==='manual'&&x.sessionId===session?.id);
  const inconsistent=sessionEvents.filter(x=>x.zone!==session?.zone || !Number.isFinite(Date.parse(x.at??'')) || Date.parse(x.at)<start || Date.parse(x.at)>end);
  if(inconsistent.length)reasons.push(`${inconsistent.length} kejadian terhubung memiliki zona atau waktu di luar sesi`);
  if(!sessionEvents.length && review?.zeroConfirmed!==true)reasons.push('Tidak ada kejadian; konfirmasi observasi nol secara eksplisit melalui review.');
  if(review?.status!=='approved')reasons.push('Belum disetujui melalui peninjauan internal');
  if(review?.status==='approved'&&!String(review?.reviewer||'').trim())reasons.push('Label peninjau tidak ada');
  return {accepted:!reasons.length,minutes:duration,events:sessionEvents.length,reasons};
}
function surveyCoverage(state) {
  const protocol=normalizeProtocol(state.surveyProtocol||DEFAULT_PROTOCOL);
  const reviews=state.sessionReviews||{};
  const observations=state.observations||[];
  const rows=(state.sessions||[]).filter(s=>s.source==='manual').map(session=>({
    session,...sessionQuality(session,reviews[session.id],observations,protocol)
  }));
  const slots=[];
  for(const zone of protocol.zones)for(const period of protocol.periods){
    const eligible=rows.filter(r=>r.accepted&&r.session.zone===zone&&r.session.period===period);
    slots.push({zone,period,target:protocol.replicates,completed:Math.min(eligible.length,protocol.replicates),available:eligible.length});
  }
  const target=slots.reduce((s,r)=>s+r.target,0);
  const completed=slots.reduce((s,r)=>s+r.completed,0);
  const pending=rows.filter(r=>!r.accepted).length;
  const issues=[];
  if(!completed)issues.push('Belum ada sesi manual yang memenuhi protokol dan ditinjau internal.');
  if(completed<target)issues.push(`${target-completed} slot observasi masih belum terpenuhi.`);
  if(pending)issues.push(`${pending} sesi manual belum memenuhi seluruh kriteria.`);
  const baseline=(state.fieldReadings||[]).filter(r=>r.source==='manual'&&r.phase==='baseline').length;
  if(!baseline)issues.push('Belum ada interval baseline manual untuk kalibrasi lalu lintas.');
  return {protocol,slots,rows,target,completed,pending,baseline,coveragePct:target?Math.round(completed/target*100):0,issues,
    // A complete survey schedule is *not* sufficient to validate a digital twin.
    surveyReady:completed===target&&baseline>0,
    calibrationVerified:false};
}
function exportSurveyCoverage(state){
  const c=surveyCoverage(state);
  return {schema:'simpul.survey_coverage.v1',generatedAt:new Date().toISOString(),projectId:state.project?.id||null,
    scope:'Local planning and review only; not evidence of third-party approval or SUMO validation.',
    protocol:c.protocol,slots:c.slots,summary:{target:c.target,completed:c.completed,coveragePct:c.coveragePct,baselineIntervals:c.baseline,calibrationVerified:false},
    sessionAssessments:c.rows.map(r=>({id:r.session.id,zone:r.session.zone,period:r.session.period,
      startedAt:r.session.startedAt,endedAt:r.session.endedAt,minutes:r.minutes,eventCount:r.events,
      accepted:r.accepted,reviewStatus:state.sessionReviews?.[r.session.id]?.status||'pending',reasons:r.reasons}))};
}


// SOURCE MODULE: js/classification.js
/** Operational event classification for transit curbside monitoring.
 * This is deterministic triage, never an automated legal violation finding.
 * Unknown fields remain unknown; no personal identifiers are used.
 */
const ZONE_CONTEXT = Object.freeze({
  unknown:'Rambu / fungsi area belum diperiksa',
  designated_pickup:'Area naik-turun yang ditetapkan (perlu verifikasi)',
  general_road:'Tepi jalan umum',
  signed_no_stopping:'Rambu larangan berhenti teramati',
  signed_no_parking:'Rambu larangan parkir teramati'
});
const IMPACT_STATUS = Object.freeze({unknown:'Belum diperiksa',yes:'Teramati',no:'Tidak teramati'});
const REVIEW_STATUS = Object.freeze({
  pending:'Belum ditinjau',
  needs_evidence:'Bukti tambahan diperlukan',
  context_reviewed:'Konteks telah ditinjau',
  field_check:'Perlu pemeriksaan lapangan',
  closed:'Ditutup (catatan internal)'
});
const EVENT_TYPES = Object.freeze({Jemput:'Penjemputan',Turun:'Penurunan',Menunggu:'Menunggu penumpang'});
const PRIORITY = Object.freeze({P1:'P1 / Periksa keselamatan',P2:'P2 / Tinjau hambatan',P3:'P3 / Observasi berulang',P4:'P4 / Pemantauan rutin'});
const TERNARY=new Set(['yes','no','unknown']);
const normalizeSignal=value=>TERNARY.has(value)?value:'unknown';
function classifyTrafficEvent(event,review=null){
  const context=Object.hasOwn(ZONE_CONTEXT,event?.zoneContext)?event.zoneContext:'unknown';
  const lane=normalizeSignal(event?.laneBlocked),pedestrian=normalizeSignal(event?.pedestrianBlocked),queue=normalizeSignal(event?.queueObserved);
  const duration=Number(event?.duration)||0;
  const signVerified=event?.signageVerified===true && Boolean(String(event?.evidenceReference||'').trim());
  let priority='P4',cause='Belum ada dampak terkonfirmasi; pemantauan rutin.';
  if(pedestrian==='yes') {priority='P1';cause='Akses pejalan kaki dilaporkan terhalang. Perlu pemeriksaan keselamatan.';}
  else if(lane==='yes'||queue==='yes'){priority='P2';cause='Hambatan lajur atau antrean dilaporkan teramati.';}
  else if(event?.type==='Menunggu'&&duration>=120){priority='P3';cause='Durasi menunggu panjang; evaluasi pola dan kapasitas penjemputan.';}
  let ruleFlag='unknown',ruleDescription='Belum cukup bukti mengenai aturan yang berlaku pada titik dan waktu pengamatan.';
  if(context==='signed_no_stopping'&&signVerified){ruleFlag='review_rule';ruleDescription='Ada catatan rambu larangan berhenti terverifikasi oleh pengamat; pemeriksaan konteks dan kewenangan tetap diperlukan.';}
  else if(context==='signed_no_parking'&&signVerified){ruleFlag='interpretation_needed';ruleDescription='Rambu larangan parkir tercatat; aktivitas berhenti/menunggu tidak boleh otomatis disamakan dengan parkir.';}
  else if(context==='designated_pickup'&&signVerified){ruleFlag='area_documented';ruleDescription='Area penjemputan tercatat, namun kesesuaian perilaku tetap membutuhkan pemeriksaan aturan setempat.';}
  else if(context!=='unknown' && !signVerified){ruleDescription='Konteks lokasi dicatat tetapi belum didukung referensi rambu/fasilitas yang diperiksa.';}
  return {
    eventId:String(event?.id||''),activity:EVENT_TYPES[event?.type]||'Aktivitas lain',
    zone:String(event?.zone||'Tidak diketahui'),source:event?.source==='manual'?'manual':'demo',
    priority,priorityLabel:PRIORITY[priority],priorityReason:cause,
    context,contextLabel:ZONE_CONTEXT[context],ruleFlag,ruleDescription,
    impact:{lane,pedestrian,queue},
    evidenceStatus:event?.source!=='manual'?'SYNTHETIC':signVerified?'CONTEXT_RECORDED':'FIELD_UNVERIFIED',
    reviewStatus:REVIEW_STATUS[review?.status]?review.status:'pending',
    reviewLabel:REVIEW_STATUS[review?.status]||REVIEW_STATUS.pending,
    legalConclusion:'NOT_DETERMINED'
  };
}
function classifyTrafficDataset(observations=[],reviews={}){
  return observations.map(event=>({event,classification:classifyTrafficEvent(event,reviews?.[event.id]),review:reviews?.[event.id]||null}));
}
function trafficClassSummary(observations=[],reviews={}){
  const classified=classifyTrafficDataset(observations,reviews);
  const manual=classified.filter(x=>x.event.source==='manual');
  return {
    total:classified.length,manual:manual.length,synthetic:classified.length-manual.length,
    priorities:Object.fromEntries(['P1','P2','P3','P4'].map(p=>[p,manual.filter(x=>x.classification.priority===p).length])),
    ruleReview:manual.filter(x=>['review_rule','interpretation_needed'].includes(x.classification.ruleFlag)).length,
    pending:manual.filter(x=>x.classification.reviewStatus==='pending').length,
    reviewed:manual.filter(x=>x.classification.reviewStatus!=='pending').length
  };
}
function makePoliceReviewBundle(state){
  const records=classifyTrafficDataset(state.observations,state.eventReviews).filter(x=>x.event.source==='manual');
  return {
    schema:'simpul.operational_traffic_review.v1',generatedAt:new Date().toISOString(),
    project:{id:state.project?.id||'unknown',name:state.project?.name||'unknown'},
    purpose:'Operational traffic and pedestrian-access review only; not enforcement evidence or automated offence determination.',
    legalConclusion:'NOT_DETERMINED',
    sourcePolicy:'Manual observation records only; synthetic samples excluded. Free-text notes and personal identifiers omitted.',
    records:records.map(x=>({id:x.event.id,at:x.event.at,zone:x.event.zone,activity:x.event.type,vehicleCategory:x.event.vehicle,durationSec:x.event.duration,
      fieldContext:x.classification.context,observedImpact:x.classification.impact,
      contextReference:x.event.evidenceReference||null,signageVerifiedByObserver:x.event.signageVerified===true,
      operationalPriority:x.classification.priority,priorityReason:x.classification.priorityReason,
      ruleReviewFlag:x.classification.ruleFlag,ruleReviewExplanation:x.classification.ruleDescription,
      evidenceStatus:x.classification.evidenceStatus,reviewStatus:x.classification.reviewStatus,
      reviewedAt:x.review?.at||null,reviewerLabel:x.review?.reviewer||null,
      legalConclusion:'NOT_DETERMINED'})),
    reviewAudit:(state.classificationAudit||[]).filter(x=>records.some(r=>r.event.id===x.eventId)).map(x=>({eventId:x.eventId,at:x.at,action:x.action,status:x.status,reviewer:x.reviewer})),
    disclaimer:'Not an official police record. Review by an authorized official and verify the applicable road signs, context and jurisdiction before any enforcement action.'
  };
}


// SOURCE MODULE: js/operations.js
/** Action board: operational response, not traffic law adjudication. */

const CASE_STATUSES=Object.freeze({
  open:'Perlu ditugaskan',assigned:'Ditugaskan',checking:'Pemeriksaan lapangan',resolved:'Selesai ditindaklanjuti',dismissed:'Ditutup tanpa tindakan'
});
function actionableEvents(state){
  return (state.observations||[]).filter(e=>e.source==='manual')
    .map(event=>({event,assessment:classifyTrafficEvent(event,state.eventReviews?.[event.id])}))
    .filter(x=>['P1','P2'].includes(x.assessment.priority));
}
function operationalBoard(state,at=new Date()){
  const candidates=actionableEvents(state),events=new Map((state.observations||[]).filter(x=>x.source==='manual').map(x=>[x.id,x]));
  const cases=(state.responseCases||[]).map(record=>{
    const event=events.get(record.eventId)||null;
    const assessment=event?classifyTrafficEvent(event,state.eventReviews?.[event.id]):null;
    const overdue=Boolean(record.dueAt&&Number.isFinite(Date.parse(record.dueAt))&&Date.parse(record.dueAt)<at.getTime()&&!['resolved','dismissed'].includes(record.status));
    return {...record,event,assessment,overdue,sourceMissing:!event};
  });
  return {candidates,cases,open:cases.filter(x=>!['resolved','dismissed'].includes(x.status)).length,
    overdue:cases.filter(x=>x.overdue).length,
    unassigned:candidates.filter(c=>!cases.some(x=>x.eventId===c.event.id)).length,
    closed:cases.filter(x=>['resolved','dismissed'].includes(x.status)).length};
}
function validateCaseDraft({eventId,owner,action,dueAt},state){
  const candidate=actionableEvents(state).find(x=>x.event.id===eventId);
  if(!candidate)throw new Error('Hanya kejadian manual prioritas P1/P2 yang dapat menjadi tindak lanjut.');
  if((state.responseCases||[]).some(c=>c.eventId===eventId))throw new Error('Kejadian ini sudah memiliki catatan tindak lanjut.');
  if(String(owner||'').trim().length<2||String(action||'').trim().length<10)throw new Error('Isi penanggung jawab dan rencana tindakan minimal 10 karakter.');
  if(dueAt && (!Number.isFinite(Date.parse(dueAt))||Date.parse(dueAt)<Date.now()-60000))throw new Error('Batas tindak lanjut harus tanggal/waktu yang sah dan tidak di masa lalu.');
  return {eventId,owner:String(owner).trim().slice(0,80),action:String(action).trim().slice(0,350),dueAt:dueAt?new Date(dueAt).toISOString():null};
}
function validateCaseUpdate(record,status,reason){
  if(!record)throw new Error('Kasus operasional tidak ditemukan.');
  if(!Object.hasOwn(CASE_STATUSES,status))throw new Error('Status tindak lanjut tidak dikenal.');
  if(['resolved','dismissed'].includes(status)&&String(reason||'').trim().length<10)throw new Error('Penutupan memerlukan alasan minimal 10 karakter.');
  return {status,reason:String(reason||'').trim().slice(0,500)};
}
function exportOperations(state){
  const board=operationalBoard(state);
  return {schema:'simpul.operational_response.v1',generatedAt:new Date().toISOString(),
    notice:'Internal operational follow-up only; does not establish an offense or official police action.',
    cases:board.cases.filter(c=>!c.sourceMissing).map(c=>({id:c.id,eventId:c.eventId,eventAt:c.event.at,zone:c.event.zone,
      observedActivity:c.event.type,priority:c.assessment.priority,status:c.status,createdAt:c.createdAt,dueAt:c.dueAt,updatedAt:c.updatedAt||null,
      evidenceStatus:c.assessment.evidenceStatus,legalConclusion:'NOT_DETERMINED'})),
    statusHistory:(state.responseAudit||[]).filter(x=>board.cases.some(c=>!c.sourceMissing&&c.id===x.caseId)).map(x=>({caseId:x.caseId,eventId:x.eventId,at:x.at,status:x.status,action:x.action}))};
}


// SOURCE MODULE: js/analytics.js

function observationStats(obs){
  const n=obs.length, total=obs.reduce((s,e)=>s+(Number(e.duration)||0),0);
  return {count:n,avgDwell:n?total/n:0,pickup:obs.filter(e=>e.type==='Jemput').length,dropoff:obs.filter(e=>e.type==='Turun').length,waiting:obs.filter(e=>e.type==='Menunggu').length,real:obs.filter(e=>e.source==='manual').length,synthetic:obs.filter(e=>e.source==='demo').length,zoneCount:new Set(obs.map(e=>e.zone)).size};
}
/** Transparent illustrative capacity/queue heuristic. NOT a SUMO simulation or validated traffic model. */
function heuristicSimulation(p){
  const t=clamp(p.traffic,100,1800), pickup=clamp(p.pickupShare,0,60)/100;
  const baselineDwell=clamp(p.dwell,5,300), redirected=clamp(p.diversion,0,100)/100;
  const ruleDwell=clamp(p.ruleDwell,5,300), pedestrianDetour=clamp(p.pedestrianDetour,0,900);
  function run(code,stopsOnRoad,dwell,detour){
    const blockHours=(t*pickup*stopsOnRoad*dwell)/3600;
    const pressure=1-Math.exp(-blockHours*0.72);
    const capacity=1450*(1-0.50*pressure);
    const ratio=t/capacity;
    // Stylized congestion curve calibrated to no field data.
    const delay=6+9*ratio/(Math.max(0.12,1-Math.min(.88,ratio)))+Math.max(0,ratio-1)*135;
    const queue=Math.max(0,Math.round((Math.max(0,t-capacity)*.09)+Math.max(0,delay-12)*.23));
    return {id:code,delay:+delay.toFixed(1),queue,capacity:Math.round(capacity),events:Math.round(t*pickup),access:Math.round(detour),estimated:true, model:'Ilustrasi matematis, bukan keluaran SUMO'};
  }
  const a0=run('A0',1,baselineDwell,pedestrianDetour),a1=run('A1',1-redirected,baselineDwell,pedestrianDetour+Math.round(redirected*65)),a2=run('A2',1,Math.min(baselineDwell,ruleDwell),pedestrianDetour);
  return {engine:'heuristic',evidence:'synthetic',createdAt:new Date().toISOString(),assumptions:{...p},scenarios:[a0,a1,a2],valid:false,message:'Hasil ilustratif dari rumus antrean sederhana. Bukan prediksi atau validasi kondisi Fatmawati; simulasi SUMO sesungguhnya membutuhkan backend dan kalibrasi data lapangan.'};
}
function compareScenarios(results){if(!results?.scenarios?.length)return null;const s=results.scenarios;const a=s.find(x=>x.id==='A0')||s[0];return s.map(x=>({...x,delayChange:a.delay?100*(x.delay-a.delay)/a.delay:0,queueChange:a.queue?100*(x.queue-a.queue)/a.queue:0}));}
function rankScenarios(results){const list=compareScenarios(results)||[];return [...list].sort((a,b)=>((a.delay/70)*.6+(a.queue/70)*.25+(a.access/400)*.15)-((b.delay/70)*.6+(b.queue/70)*.25+(b.access/400)*.15));}
function eventByType(obs){const s=observationStats(obs);return[{name:'Jemput',count:s.pickup,color:'teal'},{name:'Turun',count:s.dropoff,color:'blue'},{name:'Menunggu',count:s.waiting,color:'navy'}]}


// SOURCE MODULE: js/views/evaluation.js






const fmtEval=v=>v===null||v===undefined?'-':num(v);
const sign=v=>v===null?'-':(v>0?'+':'')+num(v);
const statusLabel={draft:'Draft internal',review:'Dalam kajian',pilot:'Pilot terencana',closed:'Ditutup'};
const scenarioNames={A0:'Kondisi eksisting',A1:'Optimasi area jemput',A2:'Aturan durasi berhenti'};
const cmpCard=(name,before,after,change,unit='',lowerBetter=true)=>{
 const trend=change===null?'unknown':change===0?'neutral':(lowerBetter?change<0:change>0)?'good':'bad';
 return `<div class="eval-comparison"><span>${name}</span><div class="eval-metrics"><strong>${fmtEval(before)} <small>${unit}</small></strong>${icon('arrow-right',15)}<strong>${fmtEval(after)} <small>${unit}</small></strong></div><div class="eval-delta ${trend}">${change===null?'Belum dapat dibandingkan':sign(change)+' '+unit+' (selisih deskriptif)'}</div></div>`;
};
function renderEvaluation(){
 const s=getState(),src=analysisReadings(s.fieldReadings,getSimReadings()),p=comparePeriods(src.readings,s.comparisonScenario),gate=evidenceGate(src.readings,s.sessions,s.observations),res=s.lastAnalysis||heuristicSimulation(s.scenario),options=screenScenario(res,s.fieldSettings),last=s.decisions?.at(-1),measured=p.comparableSamples;
 return `${pageHead('REKAYASA / DECISION WORKFLOW','Rencana Intervensi & Dampak','Uji alternatif penjemputan, periksa batas akses pejalan kaki, catat keputusan tim, dan bandingkan hasil setelah implementasi.',`${button(`${icon('clipboard-plus',16)} Catat keputusan tim`,'add-decision','primary')}`)}
<section class="eval-hero"><div class="eval-hero-mark">${icon('git-compare-arrows',25)}</div><div><span class="dia-kicker">PENGAMBILAN KEPUTUSAN / A0 - A2</span><h2>Kurangi hambatan kendaraan.<br/>Lindungi akses pengguna MRT.</h2><p>Alternatif yang dipilih perlu memenuhi kendala kelancaran, aksesibilitas, keselamatan, dan bukti pengamatan. Model heuristik hanya dipakai untuk screening, bukan izin implementasi.</p></div></section>
${note('<strong>Provenance:</strong> skor dan status kelayakan di bawah berasal dari parameter skenario serta ambang yang ditetapkan pengguna. Hasilnya berupa <strong>proyeksi simulasi untuk membandingkan skenario</strong>; prediksi lapangan menyusul setelah kalibrasi dengan data CCTV. Catatan keputusan tidak menggantikan persetujuan pihak berwenang.')}
<div class="eval-step-nav"><span class="active">01 / Diagnosa</span>${icon('arrow-right',14)}<span>02 / Bandingkan</span>${icon('arrow-right',14)}<span>03 / Tinjau</span>${icon('arrow-right',14)}<span>04 / Verifikasi sesudah</span></div>
<div class="eval-layout"><section class="dia-panel"><div class="dia-panel-head"><div><span class="dia-kicker dark">SCREENING / PEMBATAS</span><h3>Kriteria operasional tim</h3><p>Ini merupakan ambang studi yang dapat diubah, bukan standar teknis pemerintah.</p></div></div><div class="eval-criteria"><div class="field"><label for="guard-queue">Batas antrean maksimum (kendaraan)</label><input id="guard-queue" class="control" type="number" min="0" max="1000" value="${fmtEval(s.fieldSettings.maxQueue)}"/></div><div class="field"><label for="guard-detour">Batas akses/detour (m)</label><input id="guard-detour" class="control" type="number" min="0" max="2000" value="${fmtEval(s.fieldSettings.maxDetour)}" /></div></div><div class="eval-safety"><strong>${icon('shield-check',17)} Gerbang kualitas bukti</strong><p>${gate.baselineCount} interval baseline dan ${gate.followupCount} tindak lanjut. Kalibrasi lokal SUMO belum dibuktikan.</p><div class="eval-microbar"><div style="width:${Math.min(100,Math.round(gate.completed/12*100))}%"></div></div></div></section>
<section class="dia-panel"><div class="dia-panel-head"><div><span class="dia-kicker dark">SKENARIO / PERBANDINGAN</span><h3>Mana yang layak dipelajari lebih lanjut?</h3><p>Sumber ${res.engine==='heuristic'?'rumus simulasi':'SUMO pada jaringan koridor uji'}; kalibrasi lokasi dengan data CCTV menyusul.</p></div>${tag(res.engine==='heuristic'?'MODEL SIMULASI':'SUMO KORIDOR UJI','gold')}</div>
<div class="eval-scenario-list">${options.map(a=>`<div class="eval-option ${a.eligible?'eligible':'risk'}"><div class="eval-option-title"><div><span class="eval-id">${a.id}</span><strong>${safe(scenarioNames[a.id]||a.id)}</strong></div><span class="eval-option-state">${a.eligible?'Lolos ambang input':'Perlu tinjauan'}</span></div><div class="eval-opt-metrics"><span>Delay model <strong>${fmtEval(a.delay)} s</strong></span><span>Antrean model <strong>${fmtEval(a.queue)}</strong></span><span>Akses model <strong>${fmtEval(a.access)} m</strong></span></div><div class="eval-option-foot">${a.eligible?'Lolos kriteria numerik yang ditetapkan, tetapi tetap memerlukan verifikasi.':'Salah satu batas antrean atau akses yang ditetapkan terlampaui.'}</div></div>`).join('')}</div><div class="form-actions">${button('Ubah simulasi A0/A1/A2','goto-simulation')}</div></section></div>
<div class="eval-section-title"><div><span class="dia-kicker dark">MEASURE / BEFORE–AFTER</span><h3>Evaluasi dampak dari data CCTV AI, bukan asumsi</h3></div><div class="eval-phase-actions"><label>Bandingkan A0 dengan <select class="control" id="compare-scenario"><option value="A1" ${s.comparisonScenario==='A1'?'selected':''}>A1 – area jemput</option><option value="A2" ${s.comparisonScenario==='A2'?'selected':''}>A2 – aturan berhenti</option><option value="A0" ${s.comparisonScenario==='A0'?'selected':''}>A0 – kondisi kontrol</option></select></label>${button(`${icon('cctv',15)} Data dari CCTV AI`,'goto-cctv','primary')}</div></div>
<div class="eval-compare-status">${measured?`<span class="eval-status-ready">${icon('check-circle',16)} ${p.comparable.length} kombinasi zona–periode dapat dibandingkan</span>`:`<span class="eval-status-pending">${icon('alert-circle',16)} Belum ada pasangan data sebelum dan sesudah pada zona + periode yang sama</span>`}<small>${p.baseline.samples} baseline; ${p.followup.samples} follow-up ${safe(s.comparisonScenario)}. ${src.simulated?'Sumber: simulasi CCTV AI (label SIMULASI); akan diganti otomatis oleh deteksi CCTV AI nyata.':'Sumber: data interval CCTV AI.'}</small></div>
<div class="eval-comparison-grid">${cmpCard('Kendaraan berhenti per jam',p.before.stopPerHour,p.after.stopPerHour,p.changes.stopPerHour,'unit/jam')}${cmpCard('Antrean rata-rata maksimum',p.before.avgQueue,p.after.avgQueue,p.changes.avgQueue,'kendaraan')}${cmpCard('Rerata jarak akses pejalan',p.before.meanAccess,p.after.meanAccess,p.changes.accessMeters,'m')}${cmpCard('Interval akses terhalang',p.before.blockedPercent,p.after.blockedPercent,p.changes.blockedPercentPoints,'p.p.')}</div>
<div class="eval-disclaimer"><div>${icon('info',19)}</div><div><strong>Interpretasi hasil</strong><p>Selisih ini bersifat deskriptif. Perubahan belum membuktikan bahwa intervensi penyebabnya. Periksa volume lalu lintas, cuaca, hari, jam, metodologi, serta rentang ketidakpastian sebelum membentuk kesimpulan. Angka tidak ditampilkan jika tidak ada kelompok pembanding yang sepadan.</p></div></div>
<div class="eval-layout eval-last"><section class="dia-panel"><div class="dia-panel-head"><div><span class="dia-kicker dark">DECISION REGISTER</span><h3>Catatan pilihan intervensi</h3><p>Keputusan internal tim dengan jejak alasan; bukan persetujuan otoritas lalu lintas.</p></div>${tag(`${s.decisions.length} catatan`,'slate')}</div>
${!s.decisions.length?'<div class="dia-empty">Belum ada catatan keputusan. Dokumentasikan alasan memilih atau menolak A0/A1/A2.</div>':`<div class="eval-decisions">${[...s.decisions].reverse().slice(0,8).map(x=>`<div class="eval-decision"><div><strong>${safe(x.scenario)} / ${safe(scenarioNames[x.scenario]||'')}</strong><span>${safe(statusLabel[x.status]||'Draft')} / ${safe(shortDate(x.at))}</span></div><p>${safe(x.reason)}</p><small>Penanggung jawab: ${safe(x.owner)} / Tindak lanjut: ${safe(x.nextAction||'Belum ditetapkan')}</small></div>`).join('')}</div>`}</section>
<section class="dia-panel"><div class="dia-panel-head"><div><span class="dia-kicker dark">WORKFLOW / FIELD PILOT</span><h3>Tahapan keputusan yang bertanggung jawab</h3><p>Urutan berikut dipakai untuk memastikan hasil benar-benar menjawab masalah.</p></div></div><ol class="eval-checklist"><li><strong>Baseline terukur</strong><span>CCTV AI mengumpulkan volume, dwell, antrean, dan akses pada jam sibuk serta non-sibuk.</span></li><li><strong>Uji dan kalibrasi</strong><span>Cocokkan SUMO dengan data CCTV AI pada periode terpisah; ulang beberapa seed.</span></li><li><strong>Tinjau alternatif</strong><span>Periksa aksesibilitas dan keselamatan sebelum mengusulkan lokasi atau aturan berhenti.</span></li><li><strong>Persetujuan berwenang</strong><span>Implementasi di jalan publik harus mengikuti prosedur pihak terkait.</span></li><li><strong>Ukur sesudah</strong><span>Bandingkan deteksi CCTV AI pada zona dan periode setara setelah intervensi.</span></li></ol></section></div>`
}
const decisionModal=()=>`<div class="modal-header"><div><div class="eyebrow">DECISION LOG / KAJIAN INTERNAL</div><h2>Catat pilihan tim</h2></div><button class="btn sm" data-action="close-modal" type="button">${icon('x')}</button></div><form id="decision-form"><div class="form-grid"><div class="field"><label for="dec-scenario">Alternatif</label><select id="dec-scenario" class="control"><option value="A0">A0 – kondisi eksisting</option><option value="A1">A1 – area penjemputan</option><option value="A2">A2 – aturan berhenti</option></select></div><div class="field"><label for="dec-status">Status kajian internal</label><select id="dec-status" class="control"><option value="draft">Draft internal</option><option value="review">Dalam kajian</option><option value="pilot">Pilot terencana (perlu izin)</option><option value="closed">Ditutup</option></select></div></div><div class="field" style="margin-top:14px"><label for="dec-owner">Penanggung jawab tim</label><input required id="dec-owner" maxlength="100" class="control" placeholder="Peran / tim pengkaji" /></div><div class="field" style="margin-top:14px"><label for="dec-reason">Alasan berbasis bukti / risiko yang masih terbuka</label><textarea id="dec-reason" required maxlength="700" class="control" placeholder="Sebutkan sumber data, batas akses, dan ketidakpastian."></textarea></div><div class="field" style="margin-top:14px"><label for="dec-next">Tindak lanjut</label><input id="dec-next" maxlength="200" class="control" placeholder="Contoh: verifikasi kapasitas ruang jemput, wawancara pengelola"/></div><p class="helper">Menyimpan keputusan ini tidak menyatakan intervensi sudah diizinkan atau diterapkan. Hanya catatan kajian tim.</p><div class="modal-foot"><button type="button" class="btn" data-action="close-modal">Batal</button><button class="btn primary" type="submit">${icon('check',16)} Simpan catatan</button></div></form>`;


// SOURCE MODULE: js/standards.js
// SIMPUL international-practice module: quality gates and interoperable export.
// These are implementation controls; they do NOT establish ISO/WCAG certification.
const iso = value => { const parsed=new Date(value); return Number.isFinite(parsed.getTime())?parsed.toISOString():null; };
const tzAware = value => typeof value==='string' && /(Z|[+-]\d{2}:?\d{2})$/i.test(value) && iso(value)!==null;
const unique = items => new Set(items).size===items.length;
const asNum = value => typeof value==='number' && Number.isFinite(value) && value>=0;
const STANDARD_REFERENCES = [
 {code:'ISO 37120:2018',name:'City services & quality of life',application:'Konteks indikator mobilitas perkotaan; metrik SIMPUL adalah indikator studi lokal, bukan otomatis indikator ISO.',status:'Referensi metodologis',url:'https://www.iso.org/standard/68498.html'},
 {code:'ISO 37122:2019',name:'Smart city indicators',application:'Prinsip indikator terdefinisi dengan sumber, periode, dan metode yang dapat ditinjau.',status:'Referensi metodologis',url:'https://www.iso.org/standard/69050.html'},
 {code:'ISO 39001:2012',name:'Road traffic safety management',application:'Tinjauan risiko dan akses sebelum usulan perubahan pengaturan lalu lintas; bukan sertifikasi sistem.',status:'Referensi keselamatan',url:'https://www.iso.org/standard/44958.html'},
 {code:'ISO 19157-1:2023',name:'Geospatial data quality',application:'Pemeriksaan keterisian, konsistensi, validitas, dan provenance lokasi.',status:'Prinsip kualitas data',url:'https://www.iso.org/standard/78900.html'},
 {code:'ISO 8601-1:2019',name:'Date/time interchange',application:'Ekspor waktu pengamatan dan pencatatan ke UTC ISO 8601 dengan jejak zona waktu asal.',status:'Diterapkan pada ekspor',url:'https://www.iso.org/standard/70907.html'},
 {code:'RFC 7946',name:'GeoJSON',application:'Titik lokasi studi sebagai WGS84 [longitude, latitude], hanya jika koordinat tersedia; bukan posisi masing-masing event.',status:'Diterapkan pada ekspor',url:'https://www.rfc-editor.org/rfc/rfc7946'},
 {code:'W3C PROV-O',name:'Data provenance',application:'Identitas sumber, waktu, data turunan, metode dan status bukti dalam export bundle.',status:'Pemetaan provenance',url:'https://www.w3.org/TR/prov-o/'},
 {code:'WCAG 2.2 AA',name:'Web accessibility',application:'Target keyboard, kontras, focus state, label, dan responsivitas; memerlukan audit manual serta otomatis.',status:'Target, belum diaudit',url:'https://www.w3.org/TR/WCAG22/'}
];
const REGULATORY_REFERENCES = [
 {code:'UU No. 22 Tahun 2009',article:'Pasal 118',title:'Larangan berhenti yang mengganggu lalu lintas',summary:'Melarang kendaraan berhenti di lokasi tertentu, termasuk lokasi yang mengganggu keselamatan, ketertiban, dan kelancaran lalu lintas.',relevance:'Membantu memetakan aktivitas berhenti dan dampaknya pada koridor studi.',source:'Kementerian Keuangan Republik Indonesia',tone:'teal'},
 {code:'UU No. 22 Tahun 2009',article:'Pasal 287 ayat (1) dan (3)',title:'Rambu, marka, berhenti dan parkir',summary:'Mengatur sanksi pelanggaran rambu, marka, serta tata cara berhenti dan parkir.',relevance:'Menjadi konteks saat hasil observasi ditinjau oleh pihak berwenang.',source:'Kementerian Keuangan Republik Indonesia',tone:'amber'},
 {code:'Perda DKI Jakarta No. 5 Tahun 2014',article:'Pasal 38',title:'Parkir pada ruang milik jalan',summary:'Melarang parkir pada ruang milik jalan tanpa marka atau rambu parkir yang sesuai.',relevance:'Mendukung pemeriksaan kesesuaian lokasi berhenti dengan penataan ruang jalan.',source:'Jakarta Services',tone:'blue'},
 {code:'Perda DKI Jakarta No. 5 Tahun 2014',article:'Pasal 95',title:'Tindakan atas pelanggaran transportasi',summary:'Menjadi dasar tindakan terhadap sejumlah pelanggaran transportasi, termasuk parkir tidak pada tempatnya dan aktivitas angkutan umum pada lokasi yang tidak ditetapkan.',relevance:'Memberi konteks kebijakan untuk tindak lanjut manual, bukan keputusan otomatis SIMPUL.',source:'Pemerintah Provinsi DKI Jakarta',tone:'violet'},
 {code:'UU No. 27 Tahun 2022',article:'Pasal 17',title:'Kamera pemantau dan perlindungan privasi',summary:'Mengatur penggunaan kamera pemantau di ruang publik, termasuk tujuan pengelolaan informasi lalu lintas dan perlindungan privasi.',relevance:'Menjadi pengingat untuk minimisasi data, izin pengumpulan, dan perlindungan subjek data.',source:'Kerangka perlindungan data Indonesia',tone:'rose'}
];
function assessQuality(state){
 const observations=(state.observations||[]).filter(x=>x?.source==='manual');
 const intervals=(state.fieldReadings||[]).filter(x=>x?.source==='manual');
 const all=[...observations,...intervals];
 const invalidTime=all.filter(x=>!tzAware(x.at)|| (x.recordedAt&&!tzAware(x.recordedAt)));
 const ids=all.map(x=>x.id);
 const invalidNumeric=intervals.filter(x=>!Number.isInteger(Number(x.minutes))||Number(x.minutes)<5||Number(x.minutes)>240 || ['passingVehicles','stoppedVehicles','maxQueue','accessMeters','pedestrians','availableBays','occupiedBays'].some(k=>!asNum(Number(x[k]))));
 const invalidCapacity=intervals.filter(x=>Number(x.occupiedBays)>Number(x.availableBays)&&Number(x.availableBays)>0);
 const invalidPhase=intervals.filter(x=>x.phase==='baseline'&&x.scenario!=='A0'||x.phase==='followup'&&x.scenario==='A0');
 const pairs=[];
 const base=new Set(intervals.filter(x=>x.phase==='baseline'&&x.scenario==='A0').map(x=>`${x.zone}|${x.period}`));
 for(const x of intervals.filter(x=>x.phase==='followup'&&['A1','A2'].includes(x.scenario))){if(base.has(`${x.zone}|${x.period}`))pairs.push(x)}
 const observedSessions=(state.sessions||[]).filter(x=>x.source==='manual'&&x.endedAt);
 const issues=[];
 if(!all.length) issues.push({severity:'block',code:'NO_FIELD_DATA',message:'Belum ada observasi manual. Data sintetis tidak digunakan untuk evidence review.'});
 if(invalidTime.length)issues.push({severity:'block',code:'INVALID_TIME',message:`${invalidTime.length} rekaman memiliki timestamp tidak valid atau tanpa zona waktu.`});
 if(!unique(ids))issues.push({severity:'block',code:'DUPLICATE_ID',message:'ID rekaman tidak unik di dataset manual.'});
 if(invalidNumeric.length)issues.push({severity:'block',code:'INVALID_METRIC',message:`${invalidNumeric.length} interval memiliki nilai numerik di luar kontrak input.`});
 if(invalidCapacity.length)issues.push({severity:'block',code:'CAPACITY_CONFLICT',message:`${invalidCapacity.length} interval memiliki okupansi ruang jemput melebihi kapasitas tercatat; perlu konfirmasi.`});
 if(invalidPhase.length)issues.push({severity:'block',code:'SCENARIO_CONFLICT',message:'Penandaan baseline dan skenario tidak konsisten.'});
 if(observedSessions.length<12)issues.push({severity:'review',code:'SESSION_TARGET',message:`${observedSessions.length}/12 sesi manual selesai; angka 12 adalah rencana sampel pada proposal, bukan syarat ISO.`});
 if(!pairs.length)issues.push({severity:'review',code:'NO_MATCHED_FOLLOWUP',message:'Belum ada pasangan before–after pada zona dan periode yang sama.'});
 issues.push({severity:'review',code:'INDEPENDENT_VALIDATION',message:'Data kalibrasi/validasi terpisah, anotasi ground truth, serta kesesuaian jaringan SUMO belum dibuktikan.'});
 issues.push({severity:'review',code:'SAFETY_REVIEW',message:'Persetujuan rekayasa lalu lintas dan audit aksesibilitas pejalan kaki belum diverifikasi.'});
 const blocks=issues.filter(x=>x.severity==='block');
 return {status:blocks.length?'not_ready':'exploratory_only',manualEvents:observations.length,manualIntervals:intervals.length,completedManualSessions:observedSessions.length,syntheticEvents:(state.observations||[]).filter(x=>x?.source==='demo').length,matchedFollowups:pairs.length,invalidTime:invalidTime.length,duplicateIds:ids.length-new Set(ids).size,issues,scope:'Data manual saja; tidak ada validasi kalibrasi, klaim sebab-akibat, atau sertifikasi'};
}
function buildStandardsBundle(state){
 const quality=assessQuality(state);
 const obs=(state.observations||[]).filter(x=>x.source==='manual').map(x=>({id:x.id,observed_at_utc:iso(x.at),source_timestamp:x.at,category:x.type,vehicle_category:x.vehicle,zone:x.zone,dwell_seconds:Number(x.duration),source:'manual',session_id:x.sessionId||null,note:x.note||''}));
 const fields=(state.fieldReadings||[]).filter(x=>x.source==='manual').map(x=>({id:x.id,observed_at_utc:iso(x.at),recorded_at_utc:x.recordedAt?iso(x.recordedAt):null,source_timestamp:x.at,phase:x.phase,scenario:x.scenario,period:x.period,zone:x.zone,observation_minutes:Number(x.minutes),passing_vehicles:Number(x.passingVehicles),stopped_vehicles:Number(x.stoppedVehicles),stopping_events_per_hour:Number(x.minutes)>0?Number((Number(x.stoppedVehicles)*60/Number(x.minutes)).toFixed(3)):null,max_queue_vehicles:Number(x.maxQueue),pedestrian_access_distance_m:Number(x.accessMeters),pedestrians_observed:Number(x.pedestrians),access_blocked:Boolean(x.blockedAccess),available_pickup_bays:Number(x.availableBays),occupied_pickup_bays:Number(x.occupiedBays),source:'manual',session_id:x.sessionId||null,note:x.note||''}));
 const generatedAt=new Date().toISOString();
 return {schema:'https://simpul.local/schemas/evidence-bundle/v1',schema_version:'1.0.0',generated_at_utc:generatedAt,report_kind:'research_evidence_export',validation_status:'NOT_FIELD_VALIDATED',project:{id:state.project.id,name:state.project.name,district:state.project.district,spatial_reference:'WGS84 / EPSG:4326 only if coordinate supplied'},data_provenance:{manual_only:true,synthetic_records_excluded:quality.syntheticEvents,source_data_types:['manual_observation','manual_interval'],source_version:'SIMPUL v0.9',basis:'Local project proposal; independent calibration/validation pending'},quality,units:{observation_minutes:'min',dwell_seconds:'s',stopping_events_per_hour:'events/h',pedestrian_access_distance_m:'m',passing_vehicles:'vehicle count',max_queue_vehicles:'vehicle count'},observations:obs,field_intervals:fields,provenance:{'@context':{'prov':'http://www.w3.org/ns/prov#','dcterms':'http://purl.org/dc/terms/'},'@graph':[...obs,...fields].map(x=>({'@id':`urn:simpul:record:${encodeURIComponent(x.id)}`,'@type':'prov:Entity','prov:generatedAtTime':x.recorded_at_utc||x.observed_at_utc,'dcterms:source':'manual field input', 'dcterms:identifier':x.id}))},limitations:['ISO references inform design, not certification','No confirmed Fatmawati SUMO calibration','No independent field validation','Before/after metrics are descriptive, not causal','Manual observations are not automatically verified']};
}
function buildProjectGeoJSON(state){
 const geo=state.project?.geo, lat=Number(geo?.lat), lon=Number(geo?.lon);
 if(!geo||!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)throw new Error('Koordinat lokasi proyek belum tersedia atau tidak valid. Pilih lokasi pada halaman Peta terlebih dahulu.');
 return {type:'FeatureCollection',name:'SIMPUL study reference (not observed event coordinates)',features:[{type:'Feature',id:state.project.id,geometry:{type:'Point',coordinates:[lon,lat]},properties:{name:state.project.name,location_type:'project_reference_point',coordinate_accuracy:'not_verified',observation_location:'not_per_event',source:'user-selected geocoding',recorded_at_utc:new Date().toISOString()}}]};
}
function buildExecutiveBriefHTML(state){
 const q=assessQuality(state);
 const escape=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const rows=[['Manual event records',q.manualEvents],['Manual interval records',q.manualIntervals],['Completed manual sessions',q.completedManualSessions],['Matched before-after follow-ups',q.matchedFollowups],['Synthetic events excluded',q.syntheticEvents]];
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SIMPUL | International Research Brief</title><style>
 @page{size:A4;margin:18mm}*{box-sizing:border-box}body{margin:0;font:12px/1.6 Arial,sans-serif;color:#1b3354;background:#f0f4f7}.sheet{max-width:800px;margin:20px auto;padding:40px 48px;background:#fff;box-shadow:0 6px 22px #17265e12}header{border-top:9px solid #0961ad;padding-top:20px}.eyebrow{color:#0961ad;font-size:10px;letter-spacing:1.5px;font-weight:800}h1{font-size:30px;line-height:1.2;margin:14px 0;color:#042573}h2{font-size:15px;margin-top:27px;color:#042573;border-bottom:1px solid #e1e9ee;padding-bottom:6px}p{margin:9px 0}table{border-collapse:collapse;width:100%;margin:15px 0}th,td{text-align:left;padding:8px 10px;border-bottom:1px solid #e6edf1}th{background:#042573;color:#fff}.warn{background:#fcf7eb;border-left:4px solid #d19c42;padding:14px}.foot{font-size:10px;color:#71869c;margin-top:30px;padding-top:12px;border-top:1px solid #dce8ed}@media print{body{background:#fff}.sheet{box-shadow:none;margin:0;max-width:none;padding:0}}</style></head><body><article class="sheet"><header><div class="eyebrow">SIMPUL / iSeeDesignITB / STUDY TECHNICAL BRIEF</div><h1>Mobility Access &amp; Pickup Management</h1><p><b>Case study:</b> ${escape(state.project?.name)} / ${escape(state.project?.district)}</p><p><b>Prepared (UTC):</b> ${escape(new Date().toISOString())}</p></header>
 <div class="warn"><b>Evidence status: ${q.status==='not_ready'?'NOT READY':'EXPLORATORY ONLY'}</b><p>This document is generated from a research prototype. No real-world impact, certified standard conformance, traffic safety approval, or calibrated SUMO model is claimed.</p></div>
 <h2>1. Problem and intended users</h2><p>SIMPUL is a mobile-first decision-support system for assessing vehicle pickup, drop-off and waiting activity near MRT Fatmawati, Jakarta, while monitoring implications for pedestrian access. Intended users include field surveyors, transport analysts, and transit operators.</p>
 <h2>2. Engineering workflow</h2><p>Field observations → deterministic/AI-assisted analysis → A0 existing conditions, A1 pickup area optimization, A2 stopping rule evaluation → human review and follow-up measurement.</p>
 <h2>3. Evidence inventory</h2><table><thead><tr><th>Data category</th><th>Count</th></tr></thead><tbody>${rows.map(([a,b])=>`<tr><td>${escape(a)}</td><td>${escape(b)}</td></tr>`).join('')}</tbody></table><p>Time representations follow ISO 8601 conventions; spatial exports use GeoJSON per RFC 7946 where reference coordinates exist. Data source metadata and caveats accompany the machine-readable evidence bundle.</p>
 <h2>4. Quality findings</h2><table><thead><tr><th>Level</th><th>Finding</th></tr></thead><tbody>${q.issues.map(x=>`<tr><td>${escape(x.severity.toUpperCase())}</td><td>${escape(x.message)}</td></tr>`).join('')}</tbody></table>
 <h2>5. Verification still required</h2><p>Independent vehicle-count annotations, calibrated and separately validated SUMO geometry/demand, accessibility and safety review, authorized field data collection, and a defensible before-after study are required before operational deployment.</p>
 <h2>6. Standard references</h2><p>${STANDARD_REFERENCES.map(x=>escape(x.code)).join(' / ')}. These references inform engineering practices only; this application is not certified against any of them.</p>
 <footer class="foot">Automatically generated / SIMPUL research prototype / No personal identifiers included in this brief / Methodology and field data require independent review.</footer></article></body></html>`;
}


// SOURCE MODULE: js/finance.js
const nonneg=x=>Math.max(0,Number(x)||0);
/**
 * Forward-looking financial assumptions. Not booked revenue or actual invoices.
 * 12-month model: assume opening sites are onboarded and billed for all 12 months;
 * incremental monthly signups begin at month 1 and are billed from that month.
 * Pilot conversions shown separately, not added to subscribed sites unless chosen by user.
 */
function forecast(f){
  const count=Math.floor(nonneg(f.sites)),newPerMonth=nonneg(f.newSitesPerMonth),churn=Math.min(100,nonneg(f.churn))/100;
  const monthly=nonneg(f.monthly), setup=nonneg(f.setup),pilotFee=nonneg(f.pilotFee),pilots=nonneg(f.pilots);
  let active=count;const rows=[];
  for(let i=1;i<=12;i++){
    // Existing opening sites are present from month 1; additional signups join from month 2.
    const newSites=i===1?0:newPerMonth;
    active=Math.max(0,active*(1-churn)+newSites);
    const pilotCount=i===1?pilots:0;
    const setupRevenue=(i===1?count:newSites)*setup;
    const recurring=active*monthly;
    const pilotRevenue=pilotCount*pilotFee;
    const revenue=setupRevenue+recurring+pilotRevenue;
    const direct=nonneg(f.cloudMonthly)+active*nonneg(f.supportPerSite)+(i===1?count:newSites)*nonneg(f.implementationCostPerSite)+pilotCount*nonneg(f.pilotCost);
    const fixed=nonneg(f.fixedMonthly)+nonneg(f.salesMonthly);
    const costs=direct+fixed;
    rows.push({month:i,active,recurring,setupRevenue,pilotRevenue,revenue,direct,fixed,costs,grossProfit:revenue-direct,net:revenue-costs});
  }
  const sum=k=>rows.reduce((s,r)=>s+r[k],0);
  const revenue=sum('revenue'),grossProfit=sum('grossProfit'),net=sum('net'),direct=sum('direct'),costs=sum('costs');
  const mrr=rows[11].recurring,arr=mrr*12;
  const breakEven=rows.find(r=>r.net>=0)?.month??null;
  let cumulative=0;let cashBreakEven=null;
  for(const r of rows){cumulative+=r.net;if(cashBreakEven===null&&cumulative>=0)cashBreakEven=r.month;}
  return {rows,revenue,grossProfit,net,direct,costs,grossMargin:revenue?grossProfit/revenue*100:0,netMargin:revenue?net/revenue*100:0,mrr,arr,breakEven,cashBreakEven,yearEndSites:rows[11].active,recurringTotal:sum('recurring'),setupTotal:sum('setupRevenue'),pilotTotal:sum('pilotRevenue')};
}
function directCostShare(f,siteCount){const count=Math.max(0,Number(siteCount)||0);const cloud=nonneg(f.cloudMonthly),support=count*nonneg(f.supportPerSite),fixed=nonneg(f.fixedMonthly),sales=nonneg(f.salesMonthly);const tot=cloud+support+fixed+sales||1;return [{label:'Cloud',value:cloud/tot*100,amount:cloud,css:'a'},{label:'Dukungan pelanggan',value:support/tot*100,amount:support,css:'b'},{label:'Operasional',value:fixed/tot*100,amount:fixed,css:'c'},{label:'Akuisisi',value:sales/tot*100,amount:sales,css:'d'}]}


// SOURCE MODULE: js/views/reports.js


function makeReport(){const s=getState(),o=observationStats(s.observations),r=s.lastAnalysis||heuristicSimulation(s.scenario),f=forecast(s.finance);return {meta:{title:'SIMPUL – Laporan kajian demonstrasi',createdAt:new Date().toISOString(),project:s.project.name,classification:'DATA SINTETISNSTRASI / BELUM TERVALIDASI',source:'Proposal SIMPUL iSeeDesignITB'},observations:{summary:o,records:s.observations},fieldAssessment:{manualIntervals:s.fieldReadings,baselineDiagnosis:diagnose(s.fieldReadings,s.observations,s.fieldSettings),beforeAfter:Object.fromEntries(['A0','A1','A2'].map(x=>[x,comparePeriods(s.fieldReadings,x)])),evidenceGate:evidenceGate(s.fieldReadings,s.sessions,s.observations),screeningCriteria:s.fieldSettings},internalDecisionLog:s.decisions,scenarios:r,financialModel:{assumptions:s.finance,forecast:f},evidenceQuality:assessQuality(s),limitations:['Kondisi Fatmawati belum diverifikasi dengan observasi lapangan yang memadai.','Model browser merupakan ilustrasi heuristik, bukan keluaran SUMO.','Jika backend SUMO digunakan, jaringannya adalah jaringan sintetis, belum terkalibrasi terhadap lokasi sebenarnya.','Pengamatan sebelum-sesudah bersifat deskriptif dan tidak cukup untuk membuktikan kausalitas.','Prediksi tidak sama dengan hasil implementasi.','Harga dan revenue merupakan asumsi bisnis, bukan transaksi.']};}
function renderReports(){const s=getState(),o=observationStats(s.observations),r=s.lastAnalysis||heuristicSimulation(s.scenario),f=forecast(s.finance);return `${pageHead('DOCUMENTATION / EVIDENCE','Laporan & Ekspor','Unduh data dan hasil analisis beserta asumsi yang diperlukan untuk mereproduksi evaluasi.',`${button(`${icon('download')} Unduh JSON lengkap`,'export-report','primary')}`)}
${note('<strong>Periksa keterbatasan sebelum dibagikan:</strong> laporan memuat hasil simulasi dan/atau deteksi CCTV AI beserta asumsinya, sehingga dapat direproduksi dan dikalibrasi lebih lanjut.')}
<div class="cards three">${[['Ekspor observasi','CSV untuk ditinjau atau dikalibrasi lebih lanjut.','export-observations','database'],['Laporan proyek','JSON: asumsi, rekaman, skenario, dan keterbatasan.','export-report','files']].map(x=>`<article class="card"><div class="stat-top"><div class="stat-icon">${icon(x[3],20)}</div>${tag('READY','blue')}</div><h2 style="font-size:13px;color:#273a5d">${x[0]}</h2><p class="helper">${x[1]}</p><div style="margin-top:15px">${button(`${icon('download')} Unduh` ,x[2])}</div></article>`).join('')}</div>
<div class="section-h"><h2>Ekspor dengan standar data internasional</h2></div><section class="card"><p class="helper">Untuk pertukaran dengan analis atau institusi lain, gunakan evidence bundle (UTC, unit SI, provenance, data deteksi) dan GeoJSON untuk titik referensi lokasi proyek. Keduanya tidak mengklaim validasi lapangan.</p><div class="head-buttons" style="margin-top:14px">${button('Unduh evidence bundle','export-evidence-package','primary')}${button('GeoJSON lokasi studi','export-study-geojson')}${button('Executive brief (EN)','export-executive-brief')}</div></section><div class="section-h"><h2>Ringkasan lampiran bukti</h2></div><div class="two-cols"><section class="card">${cardHeading('Informasi studi','Sumber: workspace browser')}<div class="result-pill"><span>Proyek</span><strong>${safe(s.project.name)}</strong></div><div class="result-pill"><span>Data observasi</span><strong>${o.count} kejadian</strong></div><div class="result-pill"><span>Data nyata</span><strong>${o.real} kejadian</strong></div><div class="result-pill"><span>Keluaran skenario</span><strong>${r.engine==='sumo'?'SUMO sintetis':'Model heuristik'}</strong></div><div class="result-pill"><span>Status kajian</span><strong>Menunggu validasi CCTV</strong></div></section></div>
<div class="section-h"><h2>Ringkasan bukti verifikasi dan kekurangan</h2></div><section class="card"><ul class="list-clean">${[['Peta dan geometri','Peta skematis antarmuka hanya ilustrasi. Data OSM perlu diverifikasi dan diatribusikan pada peta produksi.'],['Deteksi peristiwa','Model CCTV AI belum diuji nilai F1-nya. Perlu ground truth dan anotasi independen.'],['Kalibrasi SUMO','Belum tersedia data observasi dan model ruas Fatmawati yang tervalidasi.'],['Analisis SI / Gemini','Integrasi cloud dapat ditambahkan pada backend; demo browser tidak mengaku sebagai keluaran Gemini.'],['Manfaat bagi pengguna','Perlu uji waktu kerja serta wawancara penerimaan dengan pengguna aktual.']].map(x=>`<li><div class="li-ico">${icon('alert-circle',15)}</div><div><strong>${x[0]}</strong><p>${x[1]}</p></div></li>`).join('')}</ul></section>`}


// SOURCE MODULE: js/vehicle-problem.js
/** Vehicle-first operational diagnostics, using only logged events.
 * This module never identifies drivers or assigns offences. The observer's
 * yes/no/unknown impact fields are retained exactly (unknown != no).
 */
const ACTIVITIES=Object.freeze(['Jemput','Turun','Menunggu']);
const ACTIVITY_NAMES=Object.freeze({Jemput:'Menjemput penumpang',Turun:'Menurunkan penumpang',Menunggu:'Menunggu penumpang'});
const impactFields=Object.freeze({lane:'laneBlocked',pedestrian:'pedestrianBlocked',queue:'queueObserved'});
const numeric=value=>(value===null||value===undefined||value==='')?null:(Number.isFinite(Number(value))&&Number(value)>=0?Number(value):null);
function vehicleProblemSummary(events=[],filter={},thresholdSec=60){
 const source=filter.source==='manual'?'manual':'demo';
 const available=events.filter(e=>e?.source===source);
 const zones=[...new Set(available.map(e=>e.zone).filter(Boolean))].sort();
 const filtered=available.filter(e=>(!filter.type||filter.type==='all'||e.type===filter.type)&&(!filter.zone||filter.zone==='all'||e.zone===filter.zone));
 const threshold=Math.max(5,Math.min(600,Number(thresholdSec)||60));
 const counts=Object.fromEntries(ACTIVITIES.map(k=>[k,filtered.filter(e=>e.type===k).length]));
 const validDurations=filtered.map(e=>numeric(e.duration)).filter(x=>x!==null);
 const avgDwell=validDurations.length?Math.round(validDurations.reduce((a,b)=>a+b,0)/validDurations.length):null;
 const overThreshold=filtered.filter(e=>numeric(e.duration)!==null&&numeric(e.duration)>threshold).length;
 const impacts=Object.fromEntries(Object.entries(impactFields).map(([key,field])=>{
   const yes=filtered.filter(e=>e[field]==='yes').length;
   const no=filtered.filter(e=>e[field]==='no').length;
   return [key,{yes,no,unknown:filtered.length-yes-no}];
 }));
 const zoneRows=[...new Set(filtered.map(e=>e.zone).filter(Boolean))].map(zone=>{
   const group=filtered.filter(e=>e.zone===zone),known=group.filter(e=>e.pedestrianBlocked==='yes'||e.laneBlocked==='yes'||e.queueObserved==='yes').length;
   return {zone,count:group.length,waiting:group.filter(e=>e.type==='Menunggu').length,aboveThreshold:group.filter(e=>numeric(e.duration)!==null&&numeric(e.duration)>threshold).length,knownImpact:known};
 }).sort((a,b)=>b.knownImpact-a.knownImpact||b.aboveThreshold-a.aboveThreshold||b.count-a.count);
 const hypotheses=[];
 if(!filtered.length){hypotheses.push({code:'A0',title:'Kumpulkan bukti awal',reason:'Belum ada kejadian untuk filter yang dipilih.',action:'Mulai observasi kendaraan pada zona dan periode yang terdefinisi.'});}
 else {
   if(counts.Menunggu>0||overThreshold>0)hypotheses.push({code:'A2',title:'Uji aturan durasi dan lokasi berhenti',reason:`${counts.Menunggu} laporan menunggu dan ${overThreshold} durasi di atas ambang analitis ${threshold} detik.`,action:'Periksa durasi dan titik berhenti, lalu bandingkan A2 dengan A0 melalui simulasi.'});
   if(zoneRows.length)hypotheses.push({code:'A1',title:'Periksa kapasitas dan penempatan area jemput',reason:`${zoneRows[0].zone} memiliki ${zoneRows[0].count} kejadian pada filter ini.`,action:'Ukur kapasitas area jemput dan akses sebelum menguji pemanfaatan fasilitas pada A1.'});
   if(impacts.pedestrian.yes>0||impacts.lane.yes>0)hypotheses.unshift({code:'SAFETY',title:'Prioritaskan inspeksi keselamatan',reason:`${impacts.pedestrian.yes} laporan akses pejalan kaki terhalang; ${impacts.lane.yes} laporan lajur terhalang.`,action:'Lakukan tinjauan manusia di lapangan sebelum menyimpulkan kelayakan penataan.'});
 }
 return {source,sourceCount:available.length,filtered,counts,zones,threshold,avgDwell,overThreshold,impacts,zoneRows,hypotheses,manualAvailable:events.filter(e=>e.source==='manual').length,demoAvailable:events.filter(e=>e.source==='demo').length};
}


// SOURCE MODULE: js/views/vehicles.js




const options=(values,active)=>values.map(([id,label])=>`<option value="${safe(id)}" ${id===active?'selected':''}>${safe(label)}</option>`).join('');
const dash=n=>n===null?'–':String(n);
const bar=(n,max)=>`<span class="vehicle-bar"><i style="width:${max?Math.max(3,Math.round(n/max*100)):0}%"></i></span>`;
function renderVehicles(){
 const s=getState(),filter=s.vehicleView||{source:'demo',type:'all',zone:'all'},d=vehicleProblemSummary(s.observations,filter,s.fieldSettings?.dwellThresholdSec);
 const max=Math.max(1,...Object.values(d.counts)),context=d.source==='demo';
 return `${pageHead('PROBLEM SOLVING / TRANSPORTASI','Masalah Kendaraan di Titik Jemput','Dari aktivitas kendaraan yang teramati, telusuri dampaknya pada arus lalu lintas dan akses pejalan kaki. SIMPUL membantu memilih alternatif yang perlu diuji.',`${button(`${icon('cctv',16)} Buka CCTV AI`,'goto-cctv','primary')} ${button(`${icon('map-pinned',16)} Peta koridor`,'goto-mapview')}`)}
 <section class="vehicle-story" aria-label="Alur penyebab dan keputusan"><div class="vehicle-story-top"><div><span class="vehicle-eyebrow">PERTANYAAN PENELITIAN</span><h2>Ketika kendaraan berhenti atau menunggu, apa yang terjadi pada jalan dan akses MRT?</h2><p>Kendaraan pengumpan membutuhkan ruang untuk naik-turun penumpang. Jika ruang dan permintaan tidak seimbang, antrean atau hambatan akses dapat terjadi. Hubungan tersebut harus diperiksa melalui observasi dan simulasi.</p></div><div class="vehicle-story-illustration" aria-hidden="true"><svg viewBox="0 0 280 155" fill="none"><rect x="8" y="14" width="264" height="127" rx="18" fill="#fff" opacity=".12"/><path d="M12 92H268" stroke="#deebf6" stroke-width="36" opacity=".65"/><path d="M16 92H264" stroke="#174e76" stroke-width="2" stroke-dasharray="10 9"/><rect x="75" y="69" width="60" height="31" rx="8" fill="#0963ac" stroke="#ffffff" stroke-width="3"/><rect x="145" y="77" width="49" height="24" rx="7" fill="#f5b84b" stroke="#ffffff" stroke-width="3"/><path d="M104 58v-24" stroke="#f5b84b" stroke-width="3" stroke-linecap="round"/><path d="m96 42 8-8 8 8" stroke="#f5b84b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><text x="20" y="45" fill="white" font-size="11" font-weight="700">BERHENTI</text><text x="182" y="126" fill="white" font-size="11">ARUS MELINTAS</text></svg></div></div>
 <div class="vehicle-causal"><div><span>01 / PERILAKU</span><b>Jemput / Turun / Menunggu</b><small>Kejadian dan durasi kendaraan</small></div><span class="vehicle-causal-arrow">${icon('arrow-right',20)}</span><div><span>02 / KONDISI</span><b>Ruang tepi jalan & antrean</b><small>Hambatan yang dilaporkan pengamat</small></div><span class="vehicle-causal-arrow">${icon('arrow-right',20)}</span><div><span>03 / DAMPAK</span><b>Arus dan akses pejalan</b><small>Harus diukur, bukan diasumsikan</small></div><span class="vehicle-causal-arrow">${icon('arrow-right',20)}</span><div><span>04 / PENANGANAN</span><b>Uji A1 / A2 terhadap A0</b><small>Simulasi & keputusan dengan bukti</small></div></div></section>
 <section class="vehicle-filter-panel" aria-label="Filter catatan kendaraan"><div><span class="vehicle-eyebrow dark">PILIH DATA YANG DIANALISIS</span><h3>Eksplorasi kejadian kendaraan</h3></div><div class="vehicle-filter-grid"><label>Sumber data<select id="vehicle-source" class="control">${options([['demo','Simulasi Fatmawati'],['manual','Deteksi CCTV AI']],d.source)}</select></label><label>Aktivitas<select id="vehicle-type" class="control">${options([['all','Semua aktivitas'],...ACTIVITIES.map(t=>[t,ACTIVITY_NAMES[t]])],filter.type||'all')}</select></label><label>Zona<select id="vehicle-zone" class="control">${options([['all','Semua zona'],...d.zones.map(z=>[z,z])],filter.zone||'all')}</select></label></div></section>
 <div class="vehicle-mode-status ${context?'demo':''}">${icon(context?'flask-conical':'clipboard-check',17)} <b>${context?'SIMULASI FATMAWATI / SIAP DATA CCTV':'DETEKSI CCTV AI / BELUM DIVERIFIKASI'}</b><span>${context?'Angka di bawah berasal dari skenario simulasi dan akan diganti otomatis oleh deteksi CCTV AI.':'Data dari deteksi CCTV AI; dampak dan aturan masih memerlukan pemeriksaan.'}</span></div>
 <section class="vehicle-kpis" aria-label="Indikator kejadian"><article><span>Kejadian tercatat</span><strong>${d.filtered.length}</strong><small>${d.sourceCount} kejadian pada sumber terpilih</small></article><article><span>Durasi berhenti rata-rata</span><strong>${dash(d.avgDwell)}<em> s</em></strong><small>Hanya dari durasi yang tercatat</small></article><article><span>Lewati ambang analitis</span><strong>${d.overThreshold}</strong><small>Durasi &gt; ${d.threshold} detik, bukan pelanggaran</small></article><article><span>Laporan akses pejalan terhalang</span><strong>${d.impacts.pedestrian.yes}</strong><small>${d.impacts.pedestrian.unknown} belum diperiksa</small></article></section>
 <div class="vehicle-columns"><section class="vehicle-panel"><header><div><span class="vehicle-eyebrow dark">PERILAKU KENDARAAN</span><h3>Aktivitas yang tercatat</h3></div><button class="vehicle-text-link" data-route="cctv">Buka CCTV AI ${icon('arrow-right',15)}</button></header><div class="vehicle-bars">${ACTIVITIES.map(t=>`<div class="vehicle-bar-row"><div><b>${ACTIVITY_NAMES[t]}</b><span>${d.counts[t]} kejadian</span></div>${bar(d.counts[t],max)}</div>`).join('')}</div><div class="vehicle-notice">${icon('alert-circle',16)} Periode pengamatan tidak selalu sama. Gunakan Diagnosis Hambatan untuk membandingkan kejadian per jam berdasarkan interval.</div></section>
 <section class="vehicle-panel"><header><div><span class="vehicle-eyebrow dark">DAMPAK YANG DILAPORKAN</span><h3>Indikator hambatan</h3></div></header><div class="vehicle-impact-list">${[['Jalur pejalan terhalang',d.impacts.pedestrian],['Lajur kendaraan terhalang',d.impacts.lane],['Antrean terbentuk',d.impacts.queue]].map(([name,entry])=>`<div class="vehicle-impact"><strong>${name}</strong><div><span class="vehicle-confirmed">${entry.yes} dilaporkan</span><span>${entry.unknown} tidak diketahui</span></div></div>`).join('')}</div><p class="vehicle-hint">Status <b>tidak diketahui</b> tidak boleh dihitung sebagai bukti tidak terjadi hambatan. Ini adalah indikator dari data kejadian, belum pembuktian kausal.</p></section></div>
 <section class="vehicle-panel vehicle-zone-panel"><header><div><span class="vehicle-eyebrow dark">DI MANA PERLU DIPERIKSA</span><h3>Zona kejadian kendaraan</h3><p>Peringkat ini menunjukkan jumlah catatan terpilih, bukan tingkat kemacetan. Untuk perbandingan intensitas antarzona, gunakan interval observasi dengan durasi jelas.</p></div><button class="vehicle-text-link" data-route="mapview">Buka peta ${icon('arrow-right',15)}</button></header><div class="vehicle-zone-grid">${d.zoneRows.length?d.zoneRows.map((z,i)=>`<article class="vehicle-zone-card"><span class="vehicle-zone-rank">ZONA ${String(i+1).padStart(2,'0')}</span><strong>${safe(z.zone)}</strong><div><b>${z.count}</b><span>kejadian tercatat</span></div><small>${z.waiting} menunggu / ${z.aboveThreshold} melebihi ambang / ${z.knownImpact} laporan hambatan</small></article>`).join(''):'<p class="vehicle-empty">Belum ada zona dengan kejadian sesuai filter.</p>'}</div></section>
 <section class="vehicle-panel vehicle-solution-panel"><header><div><span class="vehicle-eyebrow dark">DARI GEJALA KE INTERVENSI</span><h3>Opsi penyelesaian yang perlu diuji</h3><p>Tindakan berikut berasal dari aturan penapisan transparan, bukan keputusan otomatis.</p></div></header><div class="vehicle-actions-grid">${d.hypotheses.map(h=>`<article class="vehicle-action"><span class="vehicle-scenario">${safe(h.code)}</span><h4>${safe(h.title)}</h4><p>${safe(h.reason)}</p><small>${safe(h.action)}</small></article>`).join('')}</div><div class="vehicle-solution-buttons"><button class="btn primary" data-route="diagnosis">Buka diagnosis ${icon('arrow-right',16)}</button><button class="btn" data-route="simulation">Uji A0 / A1 / A2 ${icon('arrow-right',16)}</button><button class="btn" data-route="evaluation">Tinjau akses & keputusan ${icon('arrow-right',16)}</button></div></section>
 <section class="vehicle-panel vehicle-ledger"><header><div><span class="vehicle-eyebrow dark">SOURCE TRACEABILITY</span><h3>Jejak kejadian kendaraan</h3><p>Waktu, zona, aktivitas, dan durasi. Tidak mencatat pelat nomor atau identitas pengemudi.</p></div></header><div class="table-wrap"><table class="data-table"><thead><tr><th>Waktu</th><th>Zona</th><th>Jenis</th><th>Kendaraan</th><th>Durasi</th><th>Sumber</th></tr></thead><tbody>${d.filtered.slice().sort((a,b)=>new Date(b.at)-new Date(a.at)).slice(0,30).map(e=>`<tr><td>${safe(shortDate(e.at))} / ${safe(clock(e.at))}</td><td>${safe(e.zone||'-')}</td><td>${safe(e.type||'-')}</td><td>${safe(e.vehicle||'-')}</td><td>${Number.isFinite(Number(e.duration))?Number(e.duration):'-'} s</td><td>${context?'Simulasi':'CCTV AI'}</td></tr>`).join('')}</tbody></table>${!d.filtered.length?'<div class="vehicle-empty">Tidak ada kejadian untuk filter ini. Catat observasi manual atau pilih data ilustratif.</div>':''}</div></section>
 ${note('<strong>Batas interpretasi:</strong> SIMPUL mengkaji aktivitas berhenti kendaraan dan keterbatasan ruang penjemputan. Pencarian kejadian tidak membuktikan pelanggaran atau identitas kendaraan. Simulasi A0/A1/A2 belum terkalibrasi untuk Fatmawati.')}`;
}


// SOURCE MODULE: js/views/cctv.js
/**
 * CCTV AI Live page: interactive 3D simulation of the MRT Fatmawati frontage with
 * a virtual AI camera. Runtime (3D render, traffic simulation, detection overlay,
 * interaction) lives in js/cctv-controller.js. Nothing here is a field measurement.
 */






/** Zones reported by the AI panels. The 2D boxes are only a fallback for real video feeds without zone ids. */
const CCTV_ZONES = Object.freeze([
  {id:'Zona A', box:[0.04,0.6,0.28,0.3]},
  {id:'Zona B', box:[0.36,0.6,0.28,0.3]},
  {id:'Zona C', box:[0.68,0.6,0.28,0.3]},
  {id:LAYOUT.bayZoneId, box:null}
]);

const CCTV_CLASSES = Object.freeze({
  car:{label:'Mobil', icon:'car-front'},
  motorcycle:{label:'Motor', icon:'bike'},
  bus:{label:'Bus / Truk', icon:'train-front'}
});

const CAMERA_PRESETS = Object.freeze([
  {id:'drone', label:'Udara', sub:'Seluruh kawasan', target:[-4,10,4], yaw:-0.72, pitch:0.4, dist:200},
  {id:'front', label:'CAM-V1', sub:'Di bawah stasiun', target:[6,3,6], yaw:-Math.PI/2-0.12, pitch:0.07, dist:46},
  {id:'west', label:'CAM-V2', sub:'Zona A · barat', target:[-112,1,8], yaw:Math.PI-0.75, pitch:0.36, dist:58},
  {id:'east', label:'CAM-V3', sub:'Halte & penyempitan', target:[100,2,6], yaw:Math.PI+0.62, pitch:0.36, dist:80}
]);

const kpi=(key,label,unit='')=>`<div class="sim-kpi" data-sim-kpi="${key}"><strong>–</strong><span>${label}${unit?` <em>${unit}</em>`:''}</span></div>`;

function renderCctv(){
  const s=getState();
  const threshold=Number(s.fieldSettings?.dwellThresholdSec)||60;
  const counters=Object.entries(CCTV_CLASSES).map(([key,c])=>`<div class="cctv-count" data-count="${key}">${icon(c.icon,18)}<div><strong>0</strong><span>${c.label}</span></div></div>`).join('');
  const zoneRows=CCTV_ZONES.map(z=>`<div class="cctv-zone-row" data-zone-row="${z.id}"><div class="cctv-zone-name"><b>${z.id}</b><small data-zone-dwell>kosong</small></div><div class="cctv-zone-bar"><i style="width:0%"></i></div><strong data-zone-count>0</strong></div>`).join('');
  return `<section class="cctv-page">
  <header class="cctv-head">
    <div>
      <div class="eyebrow">LANGKAH 01 · LIHAT</div>
      <h1>CCTV AI · Simulasi 3D Fatmawati</h1>
      <p>Model 3D kawasan Stasiun MRT Fatmawati. Kendaraan bergerak mengikuti simulasi lalu lintas; AI virtual menghitung kendaraan dan menandai yang berhenti di lajur. Ganti skenario untuk melihat dampaknya.</p>
    </div>
    <div class="cctv-status" data-cctv-status data-state="idle"><span class="cctv-status-dot"></span><div><strong data-cctv-status-label>AI belum terhubung</strong><small data-cctv-status-sub>Simulasi 3D Fatmawati siap diputar</small></div></div>
  </header>

  <div class="sim-scenarios" role="radiogroup" aria-label="Skenario penataan">
    ${Object.values(SCENARIOS).map((sc,i)=>`<button type="button" class="sim-scenario" role="radio" aria-checked="${i===0}" data-sim="scenario" data-value="${sc.id}"><b>${sc.id}</b><span>${sc.label.split('· ')[1]}</span><small>${sc.short}</small></button>`).join('')}
  </div>

  <div class="cctv-grid">
    <div class="cctv-main" data-viewer="cctv" tabindex="-1">
      <div class="sim-cams" role="group" aria-label="Kamera">
        ${CAMERA_PRESETS.map((c,i)=>`<button type="button" data-sim="cam" data-value="${c.id}" aria-pressed="${i===0}"><b>${c.label}</b><small>${c.sub}</small></button>`).join('')}
      </div>
      <div class="cctv-stage sim-stage" data-cctv-stage data-labels="on" tabindex="0" aria-label="Simulasi 3D interaktif. Seret untuk memutar, gulir untuk zoom, klik kendaraan untuk detail.">
        <canvas class="sim-canvas" data-sim-canvas></canvas>
        <video class="cctv-video" data-cctv-video muted playsinline loop hidden></video>
        <div class="cctv-overlay" data-cctv-overlay aria-hidden="true"></div>
        <div class="cctv-scanline" aria-hidden="true"></div>
        <div class="cctv-hud cctv-hud-tl"><span class="cctv-rec"></span><span data-cctv-camlabel><b>UDARA</b> · Seluruh kawasan</span></div>
        <div class="cctv-hud cctv-hud-tr"><span data-sim-clock>17:00</span> · <span data-cctv-clock>--:--:-- WIB</span></div>
        <div class="cctv-hud cctv-hud-bl" data-cctv-source>SIMULASI 3D · FATMAWATI</div>
        <div class="cctv-hud cctv-hud-br" data-cctv-fps>0 frame/dtk</div>
        <i class="cctv-corner c1"></i><i class="cctv-corner c2"></i><i class="cctv-corner c3"></i><i class="cctv-corner c4"></i>
        <div class="sim-legend" aria-hidden="true"><span class="lg-move">Bergerak</span><span class="lg-stop">Berhenti</span><span class="lg-over">&gt; ${threshold} dtk</span></div>
        <div class="sim-inspect" data-sim-inspect hidden></div>
        <div class="sim-hint" data-sim-hint>${icon('sparkles',14)} Seret untuk memutar · gulir untuk zoom · klik kendaraan</div>
      </div>

      <div class="cctv-controls sim-controls" role="toolbar" aria-label="Kontrol simulasi">
        <button type="button" class="cctv-ctl" data-action="viewer-fullscreen" aria-pressed="false">${icon('maximize',16)}<span data-fullscreen-label>Layar penuh</span></button>
        <button type="button" class="cctv-ctl primary" data-sim="play" aria-pressed="false">${icon('play',16)}<span>Putar</span></button>
        <div class="sim-seg" role="group" aria-label="Kecepatan">${[1,2,4].map((x,i)=>`<button type="button" data-sim="speed" data-value="${x}" aria-pressed="${i===0}">${x}×</button>`).join('')}</div>
        <div class="sim-seg" role="group" aria-label="Waktu">${Object.values(TIME_PRESETS).map(t=>`<button type="button" data-sim="time" data-value="${t.id}" aria-pressed="${t.id==='sore'}">${t.label}</button>`).join('')}</div>
        <button type="button" class="cctv-ctl" data-sim="place" aria-pressed="false">${icon('plus',16)}<span>Taruh ojol</span></button>
        <button type="button" class="cctv-ctl" data-cctv="zones" aria-pressed="true">${icon('layers',16)}<span>Zona</span></button>
        <button type="button" class="cctv-ctl" data-cctv="labels" aria-pressed="true">${icon('eye',16)}<span>Label AI</span></button>
        <button type="button" class="cctv-ctl" data-cctv="reset">${icon('refresh-cw',16)}<span>Ulang</span></button>
      </div>
      <div class="sim-sliders">
        <label>Volume kendaraan <output data-sim-out="volume">2100</output> kend/jam<input type="range" min="800" max="3000" step="100" value="2100" data-sim="volume"></label>
        <label>Kendaraan yang menaikkan/menurunkan penumpang <output data-sim-out="pickup">18</output>%<input type="range" min="0" max="40" step="1" value="18" data-sim="pickup"></label>
        <label class="sim-opacity">Opasitas stasiun <output data-sim-out="opacity">100</output>%<small>Turunkan untuk melihat lalu lintas di bawah stasiun</small><input type="range" min="10" max="100" step="5" value="100" data-sim="opacity" aria-label="Opasitas model stasiun"></label>
      </div>
      <p class="cctv-privacy">${icon('shield-check',14)} Model 3D dibangun dari foto dan dimensi asli Stasiun MRT Fatmawati (175 m × 22,3 m). Angka simulasi belum dikalibrasi dan siap dikalibrasi dengan rekaman CCTV. AI hanya menghitung jenis kendaraan dan durasi berhenti, tanpa plat nomor dan wajah.</p>
    </div>

    <aside class="cctv-side">
      <section class="cctv-panel sim-impact">
        <div class="cctv-panel-head"><h2>Dampak di jalan</h2><span data-sim-badge>${tag('A0 · LIVE','slate')}</span></div>
        <div class="sim-kpis">
          ${kpi('speed','Kecepatan rata-rata','km/jam')}
          ${kpi('queue','Antrean saat ini','m')}
          ${kpi('blocked','Berhenti di lajur','kend')}
          ${kpi('conflict','Penumpang turun di tengah jalan','/jam')}
        </div>
        <button type="button" class="btn primary sim-compare-btn" data-sim="compare">${icon('git-compare-arrows',16)} Bandingkan A0 / A1 / A2</button>
        <div class="sim-compare" data-sim-compare hidden></div>
      </section>
      <section class="cctv-panel">
        <div class="cctv-panel-head"><h2>Deteksi AI</h2>${tag('SESI INI','slate')}</div>
        <div class="cctv-counts">${counters}</div>
        <div class="cctv-kpis">
          <div><strong data-kpi="stopped">0</strong><span>Sedang berhenti</span></div>
          <div><strong data-kpi="dwell">0 dtk</strong><span>Rata-rata durasi henti</span></div>
          <div class="warn"><strong data-kpi="over">0</strong><span>Melewati ${threshold} dtk</span></div>
        </div>
      </section>
      <section class="cctv-panel">
        <div class="cctv-panel-head"><h2>Okupansi zona</h2><small>maks. 4 kendaraan</small></div>
        <div class="cctv-zone-list">${zoneRows}</div>
      </section>
      <section class="cctv-panel cctv-feed-panel">
        <div class="cctv-panel-head"><h2>Aktivitas terbaru</h2><small data-feed-count>0 kejadian</small></div>
        <ol class="cctv-feed" data-cctv-feed><li class="cctv-feed-empty">Belum ada kejadian.</li></ol>
      </section>
      <div class="cctv-next">
        <button type="button" class="btn primary" data-route="vehicles">Analisis masalah ${icon('arrow-right',16)}</button>
        <button type="button" class="btn" data-route="simulation">Simulasi rinci ${icon('arrow-right',16)}</button>
      </div>
    </aside>
  </div>

  <details class="cctv-dev">
    <summary>${icon('plug-zap',16)} Untuk tim AI: cara menghubungkan model deteksi</summary>
    <p>Muat rekaman video lalu kirim hasil model ke halaman ini. Saat deteksi nyata masuk, simulasi berhenti dan status berubah menjadi “AI terhubung”. Koordinat kotak dinormalisasi 0–1 terhadap ukuran frame. Data yang tampil tidak disimpan sebagai observasi.</p>
    <label class="cctv-ctl sim-video-btn">${icon('upload',16)}<span>Muat video rekaman</span><input type="file" accept="video/*" data-cctv="file" hidden></label>
<pre><code>window.SIMPUL_CCTV.push({
  source: 'ai',
  model: 'YOLOv8n',        // opsional, tampil di status
  detections: [
    { id: 'trk-12', cls: 'car', conf: 0.91,
      box: [0.42, 0.63, 0.08, 0.10],  // x, y, w, h
      zone: 'Zona B', dwellSec: 34 }
  ]
});</code></pre>
    <p>Kelas: <code>car</code>, <code>motorcycle</code>, <code>bus</code> (truk dipetakan ke <code>bus</code>). Zona: <code>Zona A</code>, <code>Zona B</code>, <code>Zona C</code>, <code>${LAYOUT.bayZoneId}</code>. Event <code>simpul:detections</code> pada <code>window</code> juga diterima.</p>
  </details>
</section>`;
}


// SOURCE MODULE: js/ai-status.js
/**
 * Presentation-only status of the external CCTV AI model. js/cctv-controller.js reports
 * each batch of real detections (source 'ai'); Beranda reads it to show whether the AI is
 * connected. Nothing here is stored or treated as a field observation.
 */
const AI_STALE_MS=15000;
const aiState={model:'',lastAt:0,counts:{car:0,motorcycle:0,bus:0},stopped:0,over:0};

/** Record the latest AI detection summary. */
function reportAiStatus({model='',counts={},stopped=0,over=0}={},now=Date.now()){
  aiState.model=String(model||'').slice(0,40);
  aiState.lastAt=now;
  aiState.counts={car:Number(counts.car)||0,motorcycle:Number(counts.motorcycle)||0,bus:Number(counts.bus)||0};
  aiState.stopped=Number(stopped)||0;aiState.over=Number(over)||0;
}
/** Current status; `connected` is true only while detections keep arriving. */
function getAiStatus(now=Date.now()){
  return {...aiState,counts:{...aiState.counts},connected:aiState.lastAt>0&&now>=aiState.lastAt&&now-aiState.lastAt<AI_STALE_MS};
}


// SOURCE MODULE: js/demo-story.js
/** Presentation-only story. No observations, measurements or decisions are saved. */
const DEMO_SECONDS=8;
const DEMO_INPUTS=Object.freeze({volume:2100,pickupShare:18,seed:11});
const DEMO_STAGES=Object.freeze([
 {id:'demand',scenario:'A0',warmup:35,target:[-44,2,10],dist:46,yaw:-0.95,pitch:0.42,follow:null,label:['Kebutuhan jemput','Pickup demand'],title:['Semua ingin bertemu di dekat pintu MRT.','Everyone wants to meet near the MRT entrance.'],text:['Dalam contoh ini, kendaraan melintas berbagi tepi jalan dengan kendaraan penjemput. Kebutuhan bertemu dekat stasiun dapat memusatkan aktivitas pada ruang yang terbatas.','In this example, through traffic shares the curb with pickup vehicles. Meeting near the station can concentrate demand in limited space.'],focus:['Perhatikan pintu stasiun dan ruang tepi jalan.','Look at the station entrance and curb space.'],question:['Di mana penumpang dan kendaraan bertemu?','Where do passengers and vehicles meet?']},
 {id:'stopping',scenario:'A0',warmup:100,target:[-80,2,9],dist:36,yaw:-0.95,pitch:0.32,follow:'stopped',label:['Berhenti di lajur','Stopping in a lane'],title:['Ruang bergerak dipakai untuk menunggu.','Road space becomes waiting space.'],text:['Model A0 mengizinkan aktivitas jemput di lajur kiri. Kendaraan yang menunggu dapat mengurangi ruang kendaraan melintas. Ini mekanisme dalam model, bukan bukti pelanggaran.','The A0 model allows pickup activity in the left lane. Waiting vehicles can reduce space for passing traffic. This is a model mechanism, not evidence of an offence.'],focus:['Kendaraan berwarna jingga sedang berhenti dalam model.','Orange vehicles are stopped in the model.'],question:['Berapa lama kendaraan berhenti dan di zona mana?','How long do vehicles stop, and in which zone?']},
 {id:'queue',scenario:'A0',warmup:160,target:[-110,2,7],dist:52,yaw:-1.05,pitch:0.4,follow:'queued',label:['Potensi hambatan','Potential obstruction'],title:['Kendaraan berikutnya harus memperlambat atau berpindah lajur.','Following vehicles slow down or change lanes.'],text:['Sorotan menunjukkan kendaraan melambat di belakang titik berhenti. Antrean juga dipengaruhi volume, penyempitan dan geometri; hubungan sebab-akibat di Fatmawati harus diuji di lapangan.','The highlight shows vehicles slowing behind a stopping point. Demand, narrowing and geometry also affect queues; causation at Fatmawati needs field validation.'],focus:['Merah: kendaraan model yang bergerak lambat.','Red: slow-moving vehicles in the model.'],question:['Ukur volume, panjang antrean dan akses pejalan pada interval yang sama.','Measure volume, queue length and pedestrian access in matched intervals.']},
 {id:'pickup',scenario:'A1',warmup:160,target:[-20,2,18],dist:44,yaw:-0.7,pitch:0.36,follow:'bay',label:['Uji area jemput','Test pickup space'],title:['A1: arahkan aktivitas jemput ke ruang khusus.','A1: move pickup activity into dedicated space.'],text:['Model memindahkan sebagian aktivitas ke area jemput. Ruang ini merupakan alternatif skematis, bukan fasilitas yang sudah dikonfirmasi tersedia. Permintaan dan seed tetap sama.','The model moves pickup activity into a dedicated area. This is a schematic alternative, not a confirmed available facility. Demand and seed remain the same.'],focus:['Biru: lokasi alternatif jemput pada model A1.','Blue: the alternative pickup location in A1.'],question:['Apakah ruang, kapasitas dan jalur pejalan aman serta diizinkan?','Is the space available, permitted and safe for pedestrians?']},
 {id:'duration',scenario:'A2',warmup:160,target:[0,2,9],dist:44,yaw:-0.9,pitch:0.34,follow:'stopped',label:['Uji lokasi & durasi','Test location & duration'],title:['A2: uji lokasi dan waktu berhenti yang lebih singkat.','A2: test stopping locations and shorter dwell times.'],text:['A2 mengubah aturan lokasi dan durasi di dalam model. Kepatuhan tidak diasumsikan sempurna. Ini alternatif penelitian yang memerlukan tinjauan manusia, bukan penetapan aturan otomatis.','A2 changes model stopping locations and dwell times. Compliance is not assumed perfect. This research alternative needs human review, not automatic rule enforcement.'],focus:['Lihat perubahan pola berhenti pada skenario A2.','Inspect the stopping pattern in A2.'],question:['Bagaimana kepatuhan, kenyamanan penumpang dan aksesibilitas diukur?','How will compliance, passenger comfort and accessibility be measured?']},
 {id:'review',scenario:'A2',warmup:160,target:[0,6,6],dist:120,yaw:-0.85,pitch:0.42,follow:null,label:['Bandingkan & evaluasi','Compare & review'],title:['Bandingkan model. Putuskan setelah ada bukti.','Compare the model. Decide after collecting evidence.'],text:['Tabel memakai permintaan, seed dan periode model yang sama: pemanasan 90 detik lalu pengukuran 300 detik. Nilainya bukan hasil lapangan atau rekomendasi penataan yang tervalidasi.','The table uses matched demand, seed and model periods: 90 seconds of warm-up, then 300 seconds of sampling. Values are not field findings or validated recommendations.'],focus:['Alur lengkap: observasi → interpretasi → simulasi → evaluasi manusia.','Full workflow: observe → interpret → simulate → human evaluation.'],question:['Kumpulkan observasi manual dan kalibrasi sebelum merekomendasikan intervensi.','Collect manual observations and calibrate before recommending an intervention.']}
].map(stage=>Object.freeze(stage)));

function initialDemo(){return {index:0,elapsed:0,playing:false,started:false,complete:false};}
function selectDemo(state,index){
 if(!Number.isInteger(index)||index<0||index>=DEMO_STAGES.length)return state;
 return {...state,index,elapsed:0,playing:false,started:true,complete:false};
}
function playDemo(state){
 const base=state.complete?initialDemo():state;
 return {...base,started:true,playing:!base.playing};
}
function advanceDemo(state,seconds){
 if(!state.playing||!Number.isFinite(seconds)||seconds<=0)return state;
 let index=state.index,elapsed=state.elapsed+seconds;
 while(elapsed>=DEMO_SECONDS){
  elapsed-=DEMO_SECONDS;
  if(index===DEMO_STAGES.length-1)return {...state,index,elapsed:DEMO_SECONDS,playing:false,complete:true};
  index++;
 }
 return {...state,index,elapsed};
}


// SOURCE MODULE: js/views/overview.js









const CCTV_URL='https://jakcctv.jakarta.go.id/publik';

function miniMap(){
 return `<div class="overview-map-wrap"><div class="map-frame"><svg viewBox="0 0 620 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="grid" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M 34 0 L 0 0 0 34" fill="none" stroke="#d8e1e9" stroke-width=".8"/></pattern></defs><rect width="620" height="330" fill="url(#grid)"/><path d="M-40 250 C180 225 270 175 640 98" stroke="#cbdbe1" stroke-width="52" fill="none"/><path d="M-40 250 C180 225 270 175 640 98" stroke="#fff" stroke-width="36" fill="none"/><path d="M-40 250 C180 225 270 175 640 98" stroke="#d9e5e9" stroke-width="2" stroke-dasharray="7 7" fill="none"/><path d="M120 -40C175 95 265 245 360 380" stroke="#d3dee4" stroke-width="38" fill="none"/><path d="M120 -40C175 95 265 245 360 380" stroke="#fff" stroke-width="24" fill="none"/><path d="M450 -50C430 55 490 215 530 370" stroke="#d1e0e5" stroke-width="29" fill="none"/><path d="M450 -50C430 55 490 215 530 370" stroke="#fff" stroke-width="18" fill="none"/><path d="M20 40h100M270 275h85M460 35h80" stroke="#b6c4cf" stroke-width="6" opacity=".45"/><path d="M210 225 380 190" stroke="#0c5795" stroke-width="8" stroke-linecap="round" stroke-dasharray="4 12"/></svg><div class="overview-map-nodes" role="group" aria-label="${t('map.selectNode')}"><button type="button" class="overview-map-node node-station" data-action="select-overview-node" data-node="station" aria-label="${t('map.station')}"><i></i><span>${t('map.station')}</span></button><button type="button" class="overview-map-node node-zone-a" data-action="select-overview-node" data-node="zoneA" aria-label="${t('map.zoneA')}"><i></i><span>${t('map.zoneA')}</span></button><button type="button" class="overview-map-node node-zone-b" data-action="select-overview-node" data-node="zoneB" aria-label="${t('map.zoneB')}"><i></i><span>${t('map.zoneB')}</span></button><button type="button" class="overview-map-node node-pickup" data-action="select-overview-node" data-node="pickup" aria-label="${t('map.pickup')}"><i></i><span>${t('map.pickup')}</span></button></div><div class="map-label"><i class="pin"></i> ${t('overview.locationDescription')}</div></div><div class="overview-node-inspector" id="overview-node-inspector" aria-live="polite"><div><span class="overview-node-kicker">${t('map.station')}</span><strong>${t('map.stationDetail')}</strong></div><a href="${CCTV_URL}" target="_blank" rel="noopener noreferrer">${icon('video',14)} ${t('map.cctv')}</a></div></div>`;
}

function heroMap(){
 const scenes=[['A0','Existing'],['A1','Pickup area'],['A2','Stopping rule']];
 return `<div class="corridor-lab" data-scene="A0"><div class="scene-label">EXPLORE / ILLUSTRATIVE 3D SCENE</div><div class="corridor-perspective" aria-label="Illustrative road, station, and pickup area"><div class="corridor-ground"><div class="corridor-road"></div><div class="corridor-walk">PEDESTRIAN ACCESS</div><div class="corridor-station">MRT</div><div class="corridor-bay">PICKUP AREA</div><i class="scene-car car-one"></i><i class="scene-car car-two"></i><i class="scene-car car-three"></i></div></div><div class="scene-switch" role="group" aria-label="Explore illustrative alternatives">${scenes.map((x,i)=>`<button type="button" data-action="scene-alternative" data-scene="${x[0]}" aria-pressed="${i===0}">${x[0]}</button>`).join('')}</div><p class="scene-description" aria-live="polite">A0: ${t('overview.a0Text')}</p><small>Illustrative geometry. Alternative impacts are calculated in Simulation.</small></div>`;
}

function renderOverview(){
 const ai=getAiStatus(),s=getState(),stats=observationStats(s.observations),manual=s.observations.filter(o=>o.source==='manual').length,interval=(s.fieldReadings||[]).filter(o=>o.source==='manual').length,reviewed=(s.sessions||[]).filter(x=>x.source==='manual'&&x.status==='Selesai').length,evidenceReady=manual>0&&interval>0;
 const steps=t('overview.steps').map((title,i)=>[title,t('overview.stepBodies')[i],['car-front','scan-search','git-compare-arrows','clipboard-check'][i],['vehicles','diagnosis','simulation','evaluation'][i],t('overview.stepActions')[i]]);
 const en=getLanguage()==='en';
 return `<section class="mc-hero">
  <div class="mc-hero-copy">
   <div class="mc-eyebrow"><span class="mc-live-dot"></span> <a href="./assets/jakarta/index.html" style="color:inherit">SIMPUL JAKARTA ↗</a> — LAB FATMAWATI</div>
   <h1>${en?'One pickup. Limited space. <em>How can a queue form?</em>':'Satu titik jemput. Ruang terbatas. <em>Dari mana antrean bermula?</em>'}</h1>
   <p>${en?'Follow the story in 48 seconds: pickup demand, stopping, potential obstruction, then A0/A1/A2 alternatives. Explore the 3D model and see what still needs field evidence.':'Ikuti ceritanya dalam 48 detik: kebutuhan jemput, kendaraan berhenti, potensi hambatan, lalu alternatif A0/A1/A2. Jelajahi model 3D dan lihat apa yang masih harus dibuktikan di lapangan.'}</p>
   <div class="mc-actions">
    <button type="button" class="btn mc-cta" data-action="home-demo-play" aria-pressed="false">${icon('play',20)} <span data-demo-play-label>${en?'Play full demo':'Putar demo lengkap'}</span></button>
    <button type="button" class="btn mc-ghost" data-route="cctv">${icon('cctv',18)} ${en?'Explore CCTV 3D':'Eksplorasi CCTV 3D'}</button>
   </div>
   <div class="mc-trust">${icon('shield-check',15)} ${en?'No licence plates or faces · Simulation built on the real site':'Tanpa plat nomor &amp; wajah · Simulasi berbasis lokasi asli'}</div>
  </div>
  <div class="mc-preview" data-viewer="home" tabindex="-1" aria-label="${en?'Full guided demo':'Demo lengkap terpandu'}">
   <div class="mc-preview-top"><span>${en?'3D MODEL · FATMAWATI SIMULATION':'MODEL 3D · SIMULASI FATMAWATI'}</span><div class="demo-view-tools"><button type="button" data-action="viewer-fullscreen" aria-pressed="false">${icon('maximize',15)}<span data-fullscreen-label>${en?'Full screen':'Layar penuh'}</span></button><button type="button" data-action="home-demo-zoom-in" aria-label="${en?'Zoom in':'Perbesar'}">${icon('plus',14)}</button><button type="button" data-action="home-demo-zoom-out" aria-label="${en?'Zoom out':'Perkecil'}">${icon('minus',14)}</button><button type="button" data-action="home-demo-camera-reset">${icon('refresh-cw',14)} ${en?'Reset camera':'Reset kamera'}</button><button type="button" class="demo-collapse" data-action="home-demo-close">${en?'Compact view':'Ringkas tampilan'} ${icon('chevron-down',14)}</button></div></div>
   <div class="mc-preview-scene" data-home-camera tabindex="0" role="group" aria-label="${en?'Free 3D camera':'Kamera 3D bebas'}" aria-describedby="home-camera-help">
    <canvas class="mc-canvas" data-home-canvas aria-label="${en?'3D simulation of the MRT Fatmawati area':'Simulasi 3D kawasan Stasiun MRT Fatmawati'}"></canvas>
    <div class="demo-curtain" data-demo-curtain><button type="button" class="demo-launch" data-action="home-demo-play" aria-pressed="false">${icon('play',32)}<span data-demo-play-label>${en?'Play full demo':'Putar demo lengkap'}</span><small>${en?'48 seconds · 6 chapters · pause anytime':'48 detik · 6 bab · bisa dijeda'}</small></button></div>
    <div class="demo-scene-note" data-demo-focus>${en?DEMO_STAGES[0].focus[1]:DEMO_STAGES[0].focus[0]}</div>
    <div class="mc-kpis"><span data-home-kpi="speed">${en?'Speed':'Kecepatan'} <b>–</b></span><span data-home-kpi="queue">${en?'Queue':'Antrean'} <b>–</b></span><span data-home-kpi="blocked">${en?'Stopped in lane':'Berhenti di lajur'} <b>–</b></span></div>
   </div>
   <div class="mc-preview-foot">
    <div class="mc-switch" role="group" aria-label="Skenario">${[['A0',2],['A1',3],['A2',4]].map(([x,i])=>`<button type="button" data-home-scenario="${x}" data-action="home-demo-step" data-index="${i}" aria-pressed="${x==='A0'}">${x}</button>`).join('')}</div>
    <small data-home-caption></small>
    <button type="button" class="mc-open" data-route="cctv">${en?'Open full view':'Buka penuh'} ${icon('arrow-up-right',15)}</button>
   </div>
   <div class="demo-camera-help" id="home-camera-help">${en?'Drag to orbit · scroll/pinch to zoom · Shift-drag or two fingers to pan · arrow keys / + / − also work. Exploring pauses the story.':'Seret untuk memutar · gulir/cubit untuk zoom · Shift-seret atau dua jari untuk geser · tombol panah / + / − juga bisa. Eksplorasi menjeda narasi.'}</div>
   <div class="demo-progress" data-demo-progress role="progressbar" aria-label="${en?'Demo progress':'Progres demo'}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>
   <div class="demo-toolbar"><button type="button" class="demo-play" data-action="home-demo-play" aria-pressed="false">${icon('play',16)}<span data-demo-play-label>${en?'Play full demo':'Putar demo lengkap'}</span></button><button type="button" data-action="home-demo-prev" disabled aria-label="${en?'Previous chapter':'Bab sebelumnya'}">${icon('arrow-left',18)}</button><button type="button" data-action="home-demo-next" aria-label="${en?'Next chapter':'Bab berikutnya'}">${icon('chevron-right',18)}</button><button type="button" data-action="home-demo-replay" aria-label="${en?'Replay from start':'Ulangi dari awal'}">${icon('refresh-cw',16)}</button><small data-demo-status>${en?'Press Play to start':'Tekan Play untuk mulai'}</small></div>
   <div class="demo-story" aria-live="polite" aria-atomic="true"><span class="demo-count" data-demo-count>01 / 06 · A0</span><h2 data-demo-title>${en?DEMO_STAGES[0].title[1]:DEMO_STAGES[0].title[0]}</h2><p data-demo-text>${en?DEMO_STAGES[0].text[1]:DEMO_STAGES[0].text[0]}</p><div class="demo-question">${icon('clipboard-list',17)}<span><b>${en?'FIELD CHECK':'CEK DI LAPANGAN'}</b><span data-demo-question>${en?DEMO_STAGES[0].question[1]:DEMO_STAGES[0].question[0]}</span></span></div></div>
   <div class="demo-timeline" role="group" aria-label="${en?'Choose a demo chapter':'Pilih bab demo'}">${DEMO_STAGES.map((stage,i)=>`<button type="button" data-action="home-demo-step" data-index="${i}" aria-pressed="${i===0}"><span>0${i+1}</span>${en?stage.label[1]:stage.label[0]}</button>`).join('')}</div>
   <div class="demo-summary" data-demo-summary hidden><h3>${en?'Matched model comparison':'Perbandingan model dengan input setara'}</h3><p>${en?'Simulation averages · 2,100 vehicles/h · 18% pickup · seed 11 · 300 model seconds after 90 s warm-up.':'Rata-rata simulasi · 2.100 kendaraan/jam · 18% jemput · seed 11 · 300 detik model setelah pemanasan 90 dtk.'}</p><div class="demo-results">${['A0','A1','A2'].map(code=>`<article data-demo-result="${code}"><b>${code}</b><span><strong data-result-speed>–</strong> km/${en?'h':'jam'}</span><span><strong data-result-queue>–</strong> m ${en?'queue':'antrean'}</span></article>`).join('')}</div><p>${en?'No verified improvement is claimed. Connect the CCTV AI, calibrate, and review safety before recommending.':'Belum ada klaim perbaikan terverifikasi. Hubungkan CCTV AI, kalibrasi, dan tinjau keselamatan sebelum merekomendasikan.'}</p><div class="demo-next-actions"><button type="button" data-route="cctv">${en?'Open CCTV AI':'Buka CCTV AI'} ${icon('arrow-right',15)}</button><button type="button" data-route="evaluation">${en?'Human evaluation':'Evaluasi manusia'} ${icon('arrow-right',15)}</button></div></div>
   <div class="demo-disclaimer">${icon('info',14)} ${en?'Simulation built from the real station geometry, ready to calibrate with CCTV data. Nothing is saved.':'Simulasi dari geometri asli stasiun, siap dikalibrasi dengan data CCTV. Tidak ada data yang disimpan.'}</div>
  </div>
 </section>
 ${renderIntro()}
 <div class="section-h solution-heading"><h2>${t('overview.flowTitle')}</h2><small>${t('overview.flowLabel')}</small></div>
 <div class="solution-steps">${steps.map((x,i)=>`<article class="solution-step"><div class="solution-step-top"><span>0${i+1}</span>${icon(x[2],21)}</div><h3>${x[0]}</h3><p>${x[1]}</p><button type="button" data-route="${x[3]}">${x[4]} ${icon('arrow-right',16)}</button></article>`).join('')}</div>
 <div class="section-h"><h2>${en?'CCTV AI status':'Status CCTV AI'}</h2><small>${en?'LIVE · DISPLAY ONLY, NOT SAVED':'LIVE · HANYA TAMPILAN, TIDAK DISIMPAN'}</small></div>
 <section class="solution-evidence ai-status-card" data-ai-status data-state="${ai.connected?'ai':'sim'}"><div class="solution-evidence-head"><div><span class="solution-kicker">CCTV AI · ${en?'VEHICLE DETECTION':'DETEKSI KENDARAAN'}</span><h3 data-ai-title>${ai.connected?(en?'AI connected':'AI terhubung')+(ai.model?` · ${safe(ai.model)}`:''):(en?'AI not connected yet':'AI belum terhubung')}</h3><p data-ai-text>${ai.connected?(en?'Live detections from the AI model. Only vehicle type and stop duration; no license plates or faces.':'Deteksi langsung dari model AI. Hanya jenis kendaraan dan durasi berhenti; tanpa plat nomor dan wajah.'):(en?'Until the AI model from the team sends detections, the figures below come from the live 3D simulation of MRT Fatmawati.':'Sampai model AI tim mengirim deteksi, angka di bawah berasal dari simulasi 3D MRT Fatmawati yang sedang berjalan.')}</p></div><span class="solution-state ai-status-chip" data-ai-chip><i></i>${ai.connected?'AI LIVE':(en?'3D SIMULATION':'SIMULASI 3D')}</span></div><div class="solution-evidence-metrics"><div><strong data-ai-metric="car">${ai.counts.car}</strong><span>${en?'Cars':'Mobil'}</span></div><div><strong data-ai-metric="motorcycle">${ai.counts.motorcycle}</strong><span>${en?'Motorcycles':'Motor'}</span></div><div><strong data-ai-metric="bus">${ai.counts.bus}</strong><span>${en?'Buses / trucks':'Bus / truk'}</span></div><div class="warn"><strong data-ai-metric="stopped">${ai.stopped}</strong><span>${en?'Stopped in lane':'Berhenti di lajur'}</span></div></div><div class="solution-evidence-actions">${button(`${t('overview.record')} ${icon('arrow-right',16)}`,'goto-cctv','primary')}${button(en?'Compare A0 / A1 / A2':'Bandingkan A0 / A1 / A2','goto-simulation')}</div></section>
 <div class="solution-two-col"><section class="card solution-map-card">${cardHeading(t('overview.locationTitle'),t('overview.locationDescription'),tag('STUDY LOCATION','slate'))}${miniMap()}<div class="solution-link-row"><button type="button" data-route="mapview">${icon('map',16)} ${t('overview.map')} ${icon('arrow-right',15)}</button></div></section><section class="card solution-options">${cardHeading(t('overview.optionsTitle'),t('overview.optionsDescription'))}<div class="solution-option"><b>A0</b><div><strong>${t('overview.a0')}</strong><p>${t('overview.a0Text')}</p></div></div><div class="solution-option"><b>A1</b><div><strong>${t('overview.a1')}</strong><p>${t('overview.a1Text')}</p></div></div><div class="solution-option"><b>A2</b><div><strong>${t('overview.a2')}</strong><p>${t('overview.a2Text')}</p></div></div>${button(`${t('overview.compare')} ${icon('arrow-right',15)}`,'goto-simulation','primary')}<p class="solution-limit">${t('overview.limit')}</p></section></div>
 <section class="solution-secondary"><div><span class="solution-kicker">SUPPORTING FEATURES</span><h3>${t('overview.supportTitle')}</h3><p>${t('overview.supportText')}</p></div><div class="solution-secondary-links"><button type="button" data-route="reports">${icon('files',16)} ${t('overview.reports')}</button></div></section>
 ${note(`<strong>${t('overview.integrity')}</strong>`)}<section class="solution-credits"><div><span class="solution-kicker">THE PEOPLE BEHIND SIMPUL</span><h3>${t('overview.creatorsTitle')}</h3><p>${t('overview.creatorsText')}</p></div><button type="button" data-route="creators" class="btn primary">${t('overview.creatorsAction')} ${icon('arrow-right',17)}</button></section>`;
}


// SOURCE MODULE: js/views/project.js




const stages = [
 {id:'cctv',step:'01',label:'Observasi CCTV AI',icon:'cctv',input:'Rekaman CCTV atau video di tiga zona bawah stasiun',process:'AI CCTV mendeteksi dan menghitung kendaraan serta durasi berhenti secara otomatis per zona, tanpa plat nomor dan wajah.',output:'Jumlah kendaraan, durasi berhenti, dan antrean per zona secara otomatis.',status:'Simulasi 3D berfungsi; model AI tim sedang diintegrasikan'},
 {id:'insights',step:'02',label:'Analisis SI',icon:'brain-circuit',input:'Deteksi CCTV AI yang sudah teragregasi per zona',process:'Statistik deskriptif dibentuk secara deterministik; Gemini opsional menginterpretasikan agregat.',output:'Pola kejadian, anomali, ringkasan dan item yang perlu ditinjau.',status:'Statistik berfungsi; Gemini memerlukan API key'},
 {id:'simulation',step:'03',label:'Simulasi',icon:'git-compare-arrows',input:'Volume, geometri, lokasi akses, durasi berhenti, konfigurasi skenario',process:'Bandingkan A0 kondisi eksisting, A1 area jemput, A2 aturan berhenti dengan permintaan setara.',output:'Tundaan, antrean dan indikator akses; setiap hasil menyatakan asal model.',status:'Model heuristik; SUMO opsional untuk simulasi lalu lintas mikro'},
 {id:'reports',step:'04',label:'Evaluasi',icon:'file-check-2',input:'Hasil skenario, asumsi, dan data deteksi CCTV AI',process:'Pengelola meninjau trade-off kendaraan dan pejalan kaki sebelum keputusan lapangan.',output:'Rekomendasi, ekspor laporan dan catatan keterbatasan.',status:'Ekspor data berfungsi; evaluasi lapangan belum dilakukan'}
];
const targets=[
 ['O1 / V1','F1-score pengenalan kejadian','≥ 0,80','Target proposal; butuh anotasi manusia'],
 ['O2 / V2','Galat estimasi volume','≤ 20%','Target proposal; butuh periode validasi terpisah'],
 ['O3 / V3','Skenario yang dibandingkan','A0, A1, A2','Wajib memakai permintaan dan seed yang sebanding'],
 ['O4 / V4','Akses pejalan kaki','Evaluasi eksplisit','Detour dan keselamatan wajib diperiksa'],
 ['O5 / V5','Provenance keputusan','Log dan status','Laporan harus membedakan data dan simulasi'],
 ['UX pilot','Pengurangan waktu penyusunan laporan','≥ 20%','Target proposal; memerlukan uji pengguna']
];
function renderProject(){const s=getState();const manual=s.observations.filter(x=>x.source==='manual').length,synthetic=s.observations.filter(x=>x.source==='demo').length;
return `${pageHead('PROPOSAL / SYSTEM DESIGN','Cara Kerja SIMPUL','Penjelasan fungsi, input, pemrosesan, output, tanggung jawab pengguna dan bukti verifikasi sesuai proposal iSeeDesignITB.')}
<section class="scope-hero"><div class="scope-top"><span class="scope-kicker">SI BRIDGES INDONESIA 2026 / FATMAWATI, JAKARTA SELATAN</span>${tag('SATU MASALAH, SATU LOKASI','white')}</div><h2>Bagaimana mengurangi hambatan akibat aktivitas penjemputan tanpa memperburuk akses transportasi massal?</h2><p>SIMPUL adalah alat bantu evaluasi pengaturan penjemputan. Sistem tidak menggantikan kewenangan pengelola jalan atau membuktikan manfaat intervensi sebelum divalidasi di lapangan.</p><div class="scope-actions">${button(`Buka CCTV AI ${icon('arrow-right')}`,'goto-cctv','primary')} ${button(`Bandingkan skenario ${icon('arrow-right')}`,'goto-simulation','')}</div></section>
<div class="section-h"><h2>Alur end-to-end berdasarkan proposal</h2><small>Empat modul inti</small></div>
<div class="scope-stages">${stages.map(x=>`<article class="scope-stage"><div class="scope-stage-head"><span class="scope-number">${x.step}</span><span class="scope-stage-icon">${icon(x.icon,20)}</span></div><h3>${x.label}</h3><div class="scope-key">Input</div><p>${x.input}</p><div class="scope-key">Pemrosesan</div><p>${x.process}</p><div class="scope-key">Output</div><p>${x.output}</p><div class="scope-stage-bottom">${tag(x.status,'blue')}${button(`Buka modul ${icon('arrow-right')}`,'goto-'+x.id,'sm')}</div></article>`).join('')}</div>
<div class="two-cols" style="margin-top:19px"><section class="card">${cardHeading('Skenario perubahan','Alternatif dari halaman 2 proposal, bukan desain jalan final.')}
<div class="scope-option"><strong>A0</strong><div><b>Kondisi eksisting</b><p>Baseline sebelum intervensi. Harus dikalibrasi terhadap deteksi CCTV AI.</p></div></div><div class="scope-option"><strong>A1</strong><div><b>Area penjemputan</b><p>Menguji pemanfaatan fasilitas penjemputan yang telah tersedia.</p></div></div><div class="scope-option"><strong>A2</strong><div><b>Aturan berhenti</b><p>Menguji perubahan durasi dan lokasi kendaraan berhenti.</p></div></div>
${button(`Buka pengaturan A0 / A1 / A2 ${icon('arrow-right')}`,'goto-simulation','primary')}
</section><section class="card">${cardHeading('Asal data dan status hasil','Transparansi dari input hingga rekomendasi.')}
<div class="scope-source"><span class="scope-dot source-demo"></span><div><b>Data simulasi</b><p>${synthetic} kejadian simulasi untuk menunjukkan alur sistem secara lengkap.</p></div></div>
<div class="scope-source"><span class="scope-dot source-manual"></span><div><b>Deteksi CCTV AI</b><p>Jumlah dan durasi berhenti kendaraan dari model AI; hanya tampilan langsung sampai model tim terhubung.</p></div></div>
<div class="scope-source"><span class="scope-dot source-external"></span><div><b>Data publik/API</b><p>OSM, cuaca, dan data kontekstual dilabeli sumbernya; bukan hitungan kendaraan lapangan.</p></div></div>
<div class="scope-source"><span class="scope-dot source-sumo"></span><div><b>Simulasi</b><p>Model heuristik untuk perbandingan cepat; backend SUMO siap dikalibrasi dengan geometri dan data CCTV Fatmawati.</p></div></div>
</section></div>
<div class="section-h"><h2>Target spesifikasi dan bukti evaluasi</h2><small>Dari proposal, halaman 3–4</small></div><section class="card"><div class="table-wrap"><table class="data-table"><thead><tr><th>Kode</th><th>Yang dievaluasi</th><th>Target</th><th>Status dan metode verifikasi</th></tr></thead><tbody>${targets.map(x=>`<tr><td>${tag(x[0],'slate')}</td><td><strong>${x[1]}</strong></td><td>${safe(x[2])}</td><td>${safe(x[3])}</td></tr>`).join('')}</tbody></table></div><p class="helper" style="margin-top:11px">Angka di atas adalah target penelitian, bukan hasil pengujian yang sudah tercapai.</p></section>
<div class="section-h"><h2>Pilot yang realistis</h2></div><div class="cards three"><section class="card">${cardHeading('01 / Siapkan data')}<p class="helper">Hubungkan model CCTV AI ke tiga zona di bawah stasiun. Tentukan jam sibuk dan izin penggunaan rekaman CCTV terlebih dahulu.</p>${button('Buka CCTV AI','goto-cctv')}</section><section class="card">${cardHeading('02 / Kalibrasi')}<p class="helper">Pisahkan data kalibrasi dan validasi. Reproduksi volume, antrean, dan pola berhenti pada jaringan Fatmawati yang sudah diverifikasi.</p>${button('Buka simulasi','goto-simulation')}</section><section class="card">${cardHeading('03 / Uji bersama pengguna')}<p class="helper">Minta pengelola meninjau skenario dan akses pejalan kaki. Bandingkan waktu analisis dengan dan tanpa otomasi SIMPUL.</p>${button('Lihat laporan','goto-reports')}</section></div>
${note('<strong>Batas MVP:</strong> aplikasi berfungsi untuk simulasi 3D CCTV AI, penyajian data, integrasi kontekstual yang terkonfigurasi, demonstrasi skenario, dan ekspor. Model deteksi AI tim sedang diintegrasikan; model Fatmawati terkalibrasi, sistem multi-organisasi, serta pengambilan keputusan resmi belum tersedia.','warning')}`;
}


// SOURCE MODULE: js/views/publicintel.js




const statusTag=(ok)=>ok?'<span class="intel-chip green">Terpasang dan diizinkan</span>':'<span class="intel-chip amber">Perlu konfigurasi backend</span>';
function renderPublicIntel(){
 const s=getState(),data=s.osintLookup,geo=s.project.geo;
 const lat=geo && Number.isFinite(+geo.lat)?Number(geo.lat).toFixed(5):'';
 const lon=geo && Number.isFinite(+geo.lon)?Number(geo.lon).toFixed(5):'';
 const items=Array.isArray(data?.items)?data.items:[];
 return `${pageHead('EXTERNAL CONTEXT / READ-ONLY','Konteks Publik & OpenOSINT',
 'Pencarian berita publik yang menyebut lokasi di sekitar area studi. Untuk konteks perencanaan, bukan penetapan pelanggaran.',
 `${button(`${icon('refresh-cw',15)} Periksa adapter`,'osint-status')} ${button(`${icon('map-pin',15)} Pilih titik studi`,'goto-context')}`)}
 <section class="intel-hero"><div><div class="intel-kicker">OPENOSINT / GDELT GKG / PASSIVE ONLY</div><h2>Public signals, clearly separated from field evidence.</h2><p>Membantu tim memahami pemberitaan area transit sambil mempertahankan perbedaan antara sumber publik, observasi primer, dan keputusan pemeriksa.</p><div class="intel-pills"><span>Source linked</span><span>Geo-referenced mentions</span><span>No identity lookup</span></div></div><div class="intel-hero-stat"><small>BERITA BERREFERENSI</small><strong>${items.length}</strong><span>Lokasi dalam berita ≠ lokasi kejadian</span></div></section>
 ${note('<strong>Batas bukti:</strong> lokasi yang disebut berita tidak sama dengan lokasi insiden yang terbukti. Tidak ada penyelidikan individu, pembacaan plat, pembuktian pelanggaran, atau pengiriman otomatis ke kepolisian.','warning')}
 <div class="intel-cols"><section class="card intel-form">${cardHeading('Kueri berita publik','Pilih titik melalui Peta & Data Konteks atau masukkan koordinat yang relevan.')}
 <div class="intel-grid"><label class="field">Topik publik<select class="control" id="osint-topic"><option value="fatmawati">Fatmawati</option><option value="transit">MRT / transit</option><option value="mobility">Traffic / mobility</option><option value="all">Semua (sangat luas)</option></select></label>
 <label class="field">Radius konteks<select class="control" id="osint-radius"><option value="1">1 km</option><option value="3" selected>3 km</option><option value="5">5 km</option><option value="10">10 km</option></select></label>
 <label class="field">Latitude<input class="control" id="osint-lat" type="number" min="-90" max="90" step="any" placeholder="Pilih lokasi pada peta" value="${safe(lat)}" /></label>
 <label class="field">Longitude<input class="control" id="osint-lon" type="number" min="-180" max="180" step="any" placeholder="Pilih lokasi pada peta" value="${safe(lon)}" /></label>
 <label class="field">Rentang berita<select class="control" id="osint-minutes"><option value="60">60 menit</option><option value="180">3 jam</option><option value="360">6 jam</option></select></label></div>
 <div class="intel-buttons">${button(`${icon('search',16)} Ambil konteks publik`,'osint-search','primary')} ${button(`${icon('trash-2',15)} Hapus hasil lokal`,'osint-clear')}</div>
 <p class="intel-hint">Pengambilan terjadi di server melalui OpenOSINT (opsional); data tidak dikirim ke mesin SUMO atau algoritma klasifikasi pelanggaran. Karena GDELT memakai feed terbaru, hasil bisa kosong walaupun ada berita lama.</p></section>
 <section class="card intel-side">${cardHeading('Status integrasi','OpenOSINT dapat dipasang terpisah dari layanan SIMPUL.')}
 <div class="intel-check">${statusTag(data?.status?.available)}<p>${safe(data?.status?.notice||'Klik “Periksa adapter” untuk mengecek ketersediaan backend.')}</p></div>
 <div class="intel-steps"><div><b>1</b><span>Deteksi kendaraan tetap berasal dari CCTV AI, bukan dari berita.</span></div><div><b>2</b><span>OpenOSINT mengambil pemberitaan publik berkoordinat.</span></div><div><b>3</b><span>Tim dapat membuka sumber asli untuk verifikasi.</span></div><div><b>4</b><span>Keputusan dan status hukum tetap ditentukan oleh pihak berwenang.</span></div></div>
 <p class="intel-hint">Instalasi opsional: <code>cd server<br>python -m pip install -r requirements-openosint.txt</code> dan set <code>SIMPUL_PUBLIC_OSINT_ENABLED=1</code> pada backend lokal.</p></section></div>
 <section class="card intel-results">${cardHeading('Hasil konteks publik',data?.queriedAt?`Diambil ${safe(new Date(data.queriedAt).toLocaleString('id-ID'))} / ${safe(data.provider)} / ${safe(data.topic)}`:'Belum ada permintaan berita yang berhasil.')}
 ${items.length?`<div class="intel-list">${items.map(i=>`<article class="intel-item"><div class="intel-item-head"><span class="intel-chip">SUMBER SEKUNDER</span><small>${safe(i.place)} / ${i.mentionCount} referensi</small></div><h3>${safe(i.title||'(Judul tidak tersedia)')}</h3><p>${safe(i.domain)} / Tautan publik, belum diverifikasi sebagai kejadian lalu lintas.</p><a target="_blank" rel="noopener noreferrer" href="${safe(i.url)}">Periksa sumber asli ${icon('external-link',13)}</a></article>`).join('')}</div>`:emptyState('Belum ada hasil konteks',data?.queriedAt?'Tidak ada berita berlokasi dalam jendela waktu dan radius ini. Ini bukan bukti tidak ada kejadian.':'Pilih topik, lokasi, lalu jalankan pencarian berizin. Tidak ada hasil palsu atau sumber sintetis.')}
 ${data?.coverage?`<p class="intel-hint">Cakupan waktu tersedia: ${safe(String(data.coverage.minutes??'tidak diketahui'))} menit dari ${safe(String(data.coverage.requested??'tidak diketahui'))} menit diminta.</p>`:''}
 </section>
 <div class="intel-foot"><strong>Data governance</strong><p>OpenOSINT digunakan hanya untuk <code>search_gdelt_geo</code>. Identitas, nomor telepon, surel, kebocoran akun, serta alat pemindaian keamanan tidak tersedia pada antarmuka SIMPUL. Seluruh tautan ditampilkan sebagai informasi publik yang perlu diverifikasi. Provenance: OpenOSINT → GDELT GKG → judul, domain, URL, dan lokasi yang disebut.</p></div>`;
}


// SOURCE MODULE: js/views/context.js




const displayNumber=v=>typeof v==='number'&&Number.isFinite(v)?v.toLocaleString('id-ID',{maximumFractionDigits:1}):'-';
function liveMap(place,showExternal=false){
  if(!place)return `<div class="geo-placeholder"><div class="geo-icon">${icon('map-pinned',35)}</div><strong>Lokasi belum dipilih</strong><p>Cari lokasi secara manual di atas. Peta dari OpenStreetMap akan ditampilkan setelah lokasi dipilih.</p></div>`;
  const lat=Number(place.lat),lon=Number(place.lon);
  if(!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)return '';
  const delta=.007,box=[lon-delta,lat-delta,lon+delta,lat+delta].map(x=>x.toFixed(6)).join('%2C');
  const url=`https://www.openstreetmap.org/export/embed.html?bbox=${box}&layer=mapnik&marker=${lat.toFixed(6)}%2C${lon.toFixed(6)}`;
  const link=`https://www.openstreetmap.org/?mlat=${lat.toFixed(6)}&mlon=${lon.toFixed(6)}#map=16/${lat.toFixed(6)}/${lon.toFixed(6)}`;
  const preview=`<div class="geo-vector-preview"><svg viewBox="0 0 600 290" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="geo-grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M 30 0 L 0 0 0 30" fill="none" stroke="#c9d5df" stroke-width="1" opacity=".65"/></pattern><linearGradient id="geo-gradient" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#e6eef5"/><stop offset="1" stop-color="#edf3f9"/></linearGradient></defs><rect width="600" height="290" fill="url(#geo-gradient)"/><rect width="600" height="290" fill="url(#geo-grid)"/><circle cx="308" cy="145" r="105" fill="#1262a4" opacity=".05"/><circle cx="308" cy="145" r="76" stroke="#185587" stroke-width="1" stroke-dasharray="5 8" opacity=".3" fill="none"/><circle cx="308" cy="145" r="49" stroke="#185587" stroke-width="1" opacity=".2" fill="none"/><path d="M308 93c-25 0-45 20-45 45 0 36 45 78 45 78s45-42 45-78c0-25-20-45-45-45z" fill="#0961ad"/><circle cx="308" cy="139" r="16" fill="#eaf2f9"/><circle cx="308" cy="139" r="7" fill="#2d83c9"/><path d="M53 210H166M432 81H552" stroke="#0961ad" stroke-opacity=".22" stroke-width="2" stroke-dasharray="8 7"/><circle cx="166" cy="210" r="5" fill="#0961ad" opacity=".4"/><circle cx="432" cy="81" r="5" fill="#0961ad" opacity=".4"/></svg><div class="geo-vector-label"><span class="geo-coord-chip">${lat.toFixed(5)}° / ${lon.toFixed(5)}°</span><strong>Lokasi berhasil ditemukan</strong><span>Pratinjau koordinat - bukan geometri jalan</span><button type="button" class="btn primary" data-action="load-map">${icon('layers',16)} Muat peta OpenStreetMap</button></div></div>`;
  return `<div class="geo-live-map">${showExternal?`<iframe loading="lazy" title="Peta OpenStreetMap lokasi studi" src="${url}" referrerpolicy="strict-origin-when-cross-origin"></iframe>`:preview}<div class="map-credit"><span>© OpenStreetMap contributors - Data komunitas</span><a href="${link}" target="_blank" rel="noopener noreferrer">Buka peta besar ${icon('external-link',12)}</a></div></div>`;
}
function renderContext(){const s=getState(),d=s.context||{},location=s.project.geo||null,weather=d.weather,poi=d.nearby,traffic=d.traffic;
return `${pageHead('DATA / GIS & OPEN API','Peta & Data Konteks','Cari lokasi, tinjau fasilitas transit dari OpenStreetMap, dan ambil konteks cuaca melalui API nyata.',button(`${icon('waypoints')} Context Intelligence Lab`,'goto-contextplus'))}
${note('<strong>Sumber:</strong> OpenStreetMap Nominatim (pencarian), Overpass (objek peta), dan Open-Meteo (kondisi cuaca). Peta belum diverifikasi di lapangan. Cuaca tidak boleh ditafsirkan sebagai pengukuran kemacetan.')}
<section class="card" style="margin-bottom:18px"><div class="card-title"><div><h2>01 / Temukan lokasi studi</h2><p>Pencarian dilakukan hanya ketika tombol ditekan; bukan autocomplete.</p></div>${tag('API NYATA','')}</div>
<form id="geo-search-form" class="geo-search"><div class="field"><label for="geo-query">Nama stasiun atau kawasan</label><input required maxlength="120" minlength="3" id="geo-query" class="control" placeholder="Contoh: Stasiun MRT Fatmawati, Jakarta" value="${safe(d.query||'Stasiun MRT Fatmawati, Jakarta')}" /></div><button type="submit" class="btn primary">${icon('search',16)} Cari lokasi</button></form>
${d.results?.length?`<div class="geo-results">${d.results.map((x,i)=>`<button type="button" data-action="select-geo" data-index="${i}" class="geo-result">${icon('map-pin',18)}<span><strong>${safe(x.name)}</strong><small>${Number(x.lat).toFixed(5)}, ${Number(x.lon).toFixed(5)} - OpenStreetMap</small></span>${icon('chevron-right',16)}</button>`).join('')}</div>`:`<p class="helper">Hasil pencarian akan muncul di sini. Layanan Nominatim publik membatasi penggunaan dan memerlukan atribusi.</p>`}</section>
<div class="two-cols" style="margin-bottom:18px"><section class="card">${cardHeading('02 / Peta kawasan','Pratinjau koordinat; muat peta OpenStreetMap bila diperlukan.',tag(location?'LOKASI TERPILIH':'BELUM DIPILIH',location?'':'slate'))}${liveMap(location,d.mapVisible)}<div class="geo-position">${location?`<strong>${safe(location.name)}</strong><span>WGS84 ${Number(location.lat).toFixed(5)}, ${Number(location.lon).toFixed(5)}</span>`:'<span>Jalankan pencarian dan pilih salah satu hasil.</span>'}</div></section>
<section class="card">${cardHeading('03 / Ambil data eksternal','Permintaan tidak otomatis; klik layanan yang diperlukan.')}
<div class="api-service-card"><div class="api-service-icon">${icon('cloud-sun',22)}</div><div><strong>Cuaca sekitar lokasi</strong><p>Data kontekstual waktu API, bukan sensor SIMPUL.</p></div>${button('Ambil cuaca','fetch-weather','primary')}</div>
${weather?`<div class="weather-show"><div><small>Suhu udara</small><strong>${displayNumber(weather.temperature)}°C</strong></div><div><small>Presipitasi</small><strong>${displayNumber(weather.rain)} mm</strong></div><div><small>Kelembapan</small><strong>${displayNumber(weather.humidity)}%</strong></div></div><p class="helper">Open-Meteo - ${safe(weather.time||'waktu tidak tersedia')} WIB. Data prakiraan/kondisi model, bukan pengamatan survei.</p>`:''}
<div class="api-service-card"><div class="api-service-icon">${icon('train-front',22)}</div><div><strong>Fasilitas sekitar</strong><p>Halte bus, akses subway, parkir (radius 450 m).</p></div>${button('Ambil OSM','fetch-nearby','primary')}</div>
${poi?`<p class="helper">${poi.count} entitas OSM ditemukan - cakupan tidak dijamin lengkap.</p>`:''}
<div class="api-service-card"><div class="api-service-icon">${icon('gauge',22)}</div><div><strong>Traffic Flow Live</strong><p>Kecepatan segmen jalan terdekat dari TomTom. API key diperlukan.</p></div>${button('Cek lalu lintas','fetch-traffic','primary')}</div>
${traffic?`<div class="weather-show"><div><small>Kecepatan saat ini</small><strong>${displayNumber(traffic.currentSpeedKmph)} km/j</strong></div><div><small>Free flow</small><strong>${displayNumber(traffic.freeFlowSpeedKmph)} km/j</strong></div><div><small>Rasio kecepatan</small><strong>${displayNumber(traffic.speedRatio*100)}%</strong></div></div><p class="helper">TomTom Traffic Flow - Snapshot segmen terdekat. Bukan jumlah kendaraan atau bukti hasil intervensi.</p>`:''}
</section></div>
<section class="card">${cardHeading('04 / Inventaris fasilitas dari Overpass','Objek OSM yang berhasil ditarik; bukan hasil survei fisik.',poi?tag('SUMBER EKSTERNAL',''):tag('BELUM DIMUAT','slate'))}
${poi?.items?.length?`<div class="table-wrap"><table class="data-table"><thead><tr><th>Fasilitas</th><th>Kategori</th><th>Koordinat</th><th>Asal data</th></tr></thead><tbody>${poi.items.map(v=>`<tr><td><strong>${safe(v.name)}</strong></td><td>${safe(v.category)}</td><td>${v.lat!=null&&v.lon!=null?`${Number(v.lat).toFixed(5)}, ${Number(v.lon).toFixed(5)}`:'-'}</td><td>OSM ${safe(String(v.osmId))}</td></tr>`).join('')}</tbody></table></div>`:poi?emptyState('Tidak ada objek yang dikembalikan','OpenStreetMap dapat memiliki data yang belum lengkap.'):emptyState('Data fasilitas belum dimuat','Pilih lokasi dan tekan Ambil OSM untuk mencari objek terdekat.')}
</section><p class="footnote">Kebijakan Nominatim publik melarang pencarian otomatis terus-menerus serta membatasi laju permintaan. Untuk penggunaan komersial berskala besar, gunakan geocoder terkelola atau host sendiri. Open-Meteo juga menetapkan syarat berbeda untuk penggunaan komersial.</p>`;
}


// SOURCE MODULE: js/views/contextplus.js




const fmt=(n,d=1)=>Number.isFinite(Number(n)) && n!==null && n!==undefined?Number(n).toLocaleString('id-ID',{maximumFractionDigits:d}):'-';
const hour=(s)=>safe(String(s||'').slice(11,16)||'-');
const stamp=(x)=>x?.checkedAt?`<small class="context-source">Diperbarui ${safe(new Date(x.checkedAt).toLocaleString('id-ID'))} - ${safe(x.data?.provider||'API')}</small>`:'';
const unit=(name,val,units='')=>`<div class="ctx-metric"><span>${safe(name)}</span><strong>${fmt(val)}${units}</strong></div>`;
function routeIllustration(points,{area=false}={}){
 if(!Array.isArray(points)||points.length<2)return '';
 const coords=points.filter(p=>Array.isArray(p)&&p.length>=2&&Number.isFinite(+p[0])&&Number.isFinite(+p[1]));if(coords.length<2)return '';
 const xs=coords.map(p=>Number(p[0])),ys=coords.map(p=>Number(p[1]));let minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
 const dx=Math.max(maxX-minX,.0005),dy=Math.max(maxY-minY,.0005),s=Math.min(490/dx,160/dy);
 const w=dx*s,h=dy*s,offX=(540-w)/2,offY=(210-h)/2;
 const series=coords.map(p=>`${(offX+(p[0]-minX)*s).toFixed(1)},${(offY+(maxY-p[1])*s).toFixed(1)}`).join(' ');
 const start=coords[0],end=coords[coords.length-1];
 const pin=p=>`${(offX+(p[0]-minX)*s).toFixed(1)},${(offY+(maxY-p[1])*s).toFixed(1)}`;
 return `<div class="ctx-route-figure"><svg viewBox="0 0 540 210" role="img" aria-label="Sketsa geometri ${area?'jangkauan':'rute'} berdasarkan respons API"><defs><pattern id="ctxmesh" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" stroke="#cad6df" fill="none" stroke-width=".7"/></pattern></defs><rect width="540" height="210" rx="12" fill="#eaf0f5"/><rect width="540" height="210" fill="url(#ctxmesh)"/>${area?`<polygon points="${series}" fill="#135e9b" fill-opacity=".20" stroke="#0961ad" stroke-width="2"/>`:`<polyline points="${series}" fill="none" stroke="#0961ad" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${pin(start).split(',')[0]}" cy="${pin(start).split(',')[1]}" r="6" fill="#0961ad" stroke="white" stroke-width="2"/><circle cx="${pin(end).split(',')[0]}" cy="${pin(end).split(',')[1]}" r="6" fill="#0961ad" stroke="white" stroke-width="2"/>`}</svg><small>Visualisasi geometri API dalam koordinat relatif. Bukan foto atau observasi lapangan.</small></div>`;
}
function output(id,entry){if(!entry?.data)return `<p class="ctx-await">Belum dimuat. Klik tombol untuk meminta data dari penyedia layanan.</p>`;
 const d=entry.data;let content='';
 if(id==='reverse')content=`<strong class="ctx-address">${safe(d.address)}</strong><p>Alamat turunan koordinat OSM; belum diverifikasi melalui survei.</p>`;
 if(id==='crossings')content=`${unit('Fitur terpetakan',d.count,' objek')}<p>Menampilkan hingga ${d.items?.length||0} titik bertanda crossing, kerb, atau tactile paving. Tidak mengukur kualitas penyeberangan.</p>`;
 if(id==='airquality')content=`<div class="ctx-metrics">${unit('US AQI',d.aqiUS)}${unit('PM₂.₅',d.pm25UgM3,' µg/m³')}${unit('PM₁₀',d.pm10UgM3,' µg/m³')}</div><p>Estimasi CAMS spasial; bukan pembacaan sensor tepi jalan.</p>`;
 if(id==='forecast')content=`<div class="ctx-hours">${(d.hours||[]).slice(0,8).map(x=>`<div><strong>${hour(x.time)}</strong><span>${fmt(x.rainProbabilityPct,0)}%</span><small>${fmt(x.precipitationMm)} mm</small></div>`).join('')}</div><p>Probabilitas dan jumlah hujan per jam adalah prakiraan model, bukan observasi aktual.</p>`;
 if(id==='history')content=`<div class="ctx-metrics">${unit('Rerata suhu',d.meanTemperatureC,' °C')}${unit('Total hujan',d.dayRainMm,' mm')}</div><p>${safe(d.date)} - Data historis reanalisis ERA5, bukan sensor lokal.</p>`;
 if(id==='elevation')content=`<div class="ctx-metrics">${unit('Elevasi medan',d.elevationM,' m')}${unit('Resolusi DEM',d.resolutionM,' m')}</div><p>Elevasi DEM tidak dapat menentukan kemiringan trotoar atau akses kursi roda.</p>`;
 if(id==='holidays')content=`<p>${d.count||0} entri kalender Indonesia pada ${d.year}. Periksa keputusan resmi pemerintah sebelum digunakan untuk studi.</p><div class="ctx-holidays">${(d.items||[]).slice(0,6).map(x=>`<div><span>${safe(x.date)}</span><strong>${safe(x.name)}</strong></div>`).join('')}</div>`;
 if(id==='route')content=`<div class="ctx-metrics">${unit('Panjang rute',d.distanceM,' m')}${unit('Estimasi waktu',d.durationSec!=null?d.durationSec/60:null,' menit')}</div>${routeIllustration(d.geometry)}<p>${safe(d.warning||'')} - Profil ${safe(d.profile)}</p>`;
 if(id==='isochrone')content=`${unit('Area perjalanan kaki',d.minutes,' menit')}${routeIllustration(d.boundary,{area:true})}<p>${safe(d.warning||'')}</p>`;
 return `<div class="ctx-answer">${content}${stamp(entry)}</div>`;
}
const card=(id,ico,heading,description,action,entry,options='')=>`<article class="card ctx-module"><div class="ctx-card-head"><span class="ctx-card-icon">${icon(ico,21)}</span><div><h3>${heading}</h3><p>${description}</p></div></div>${options}<div class="ctx-card-foot">${button('Ambil dari API',action,'primary')}</div>${output(id,entry)}</article>`;
function renderContextPlus(){const s=getState(),c=s.contextPlus||{},geo=s.project.geo;
 return `${pageHead('MOBILITY / EXTERNAL INTELLIGENCE','Context Intelligence Lab','Data kontekstual untuk studi operasional, akses pejalan kaki, dan evaluasi sebelum/sesudah.',button(`${icon('plug-zap')} Status API`,'goto-integrations'))}
 <section class="ctx-hero"><div><div class="ctx-hero-kicker">SIMPUL / CONNECTED DATA V0.3</div><h2>Lebih banyak data. Keputusan yang dapat ditelusuri.</h2><p>Semua panggilan API dilakukan ketika diminta pengguna. Hasil peta, cuaca, dan rute merupakan data eksternal, bukan bukti dampak intervensi.</p><div class="ctx-tags"><span>${icon('map-pin',13)} ${safe(geo?.name||'Pilih lokasi di halaman Peta & Konteks')}</span><span>${icon('shield-check',13)} API key disimpan di server</span></div></div><div class="ctx-hero-symbol">${icon('waypoints',58)}</div></section>
 ${!geo?note('<strong>Mulai:</strong> buka Peta & Data Konteks, cari dan pilih lokasi. Semua perhitungan spasial memerlukan koordinat studi.'):
 note(`<strong>Koordinat aktif:</strong> ${Number(geo.lat).toFixed(5)}, ${Number(geo.lon).toFixed(5)} (WGS84). Semua sumber ditampilkan sesuai metode dan keterbatasan masing-masing.`)}
 <div class="ctx-section-title"><div><span>01 / LOKASI & LINGKUNGAN</span><h2>Konteks data lingkungan</h2></div><p>Data tidak otomatis dijadikan parameter simulasi SUMO.</p></div>
 <div class="ctx-modules">
 ${card('reverse','map-pin','Reverse geocoding','Alamat dari koordinat studi','ctx-reverse',c.reverse)}
 ${card('crossings','accessibility','Inventaris penyeberangan','Metadata OSM mengenai crossing, kerb, dan tactile paving','ctx-crossings',c.crossings)}
 ${card('airquality','wind','Kualitas udara model','US AQI, PM2.5, PM10 dari CAMS','ctx-airquality',c.airquality)}
 ${card('forecast','cloud-rain','Prakiraan hujan 12 jam','Distribusi probabilitas dan presipitasi per jam','ctx-forecast',c.forecast)}
 ${card('elevation','mountain','Elevasi kawasan','Model digital elevasi Copernicus GLO-90','ctx-elevation',c.elevation)}
 ${card('history','calendar-clock','Cuaca historis','Konteks kejadian berdasarkan tanggal observasi terdahulu','ctx-history',c.history,`<div class="field ctx-field"><label for="ctx-history-day">Tanggal historis</label><input class="control" id="ctx-history-day" type="date" value="${safe(c.historyDay||'2026-10-20')}" /></div>`)}
 ${card('holidays','calendar-days','Kalender hari libur','Pemeriksaan periode puncak perjalanan dan perilaku perjalanan','ctx-holidays',c.holidays,`<div class="field ctx-field"><label for="ctx-year">Tahun</label><select class="control" id="ctx-year">${[2025,2026,2027,2028].map(y=>`<option ${Number(c.year||2026)===y?'selected':''} value="${y}">${y}</option>`).join('')}</select></div>`)}
 </div>
 <div class="ctx-section-title"><div><span>02 / NETWORK-BASED ACCESSIBILITY</span><h2>Rute pedestrian dan area jangkauan</h2></div><p>openrouteservice membutuhkan API key pada backend.</p></div>
 <div class="ctx-route-layout"><section class="card"><div class="ctx-card-head"><span class="ctx-card-icon">${icon('route',23)}</span><div><h3>Pengukuran rute dari titik studi</h3><p>Bandingkan jaringan berjalan kaki, kursi roda, dan kendaraan; bukan jarak garis lurus.</p></div></div>
 <form id="ctx-route-form" class="ctx-route-form"><div class="form-grid"><div class="field"><label for="ctx-dest-lat">Latitude tujuan</label><input required class="control" id="ctx-dest-lat" inputmode="decimal" type="number" step="any" min="-90" max="90" value="${safe(c.destination?.lat??'')}" placeholder="-6.29"/></div><div class="field"><label for="ctx-dest-lon">Longitude tujuan</label><input required class="control" id="ctx-dest-lon" inputmode="decimal" type="number" step="any" min="-180" max="180" value="${safe(c.destination?.lon??'')}" placeholder="106.8"/></div></div>
 <div class="field"><label for="ctx-route-mode">Profil perjalanan</label><select id="ctx-route-mode" class="control"><option value="foot-walking">Pejalan kaki</option><option value="wheelchair">Kursi roda (estimasi berbasis data peta)</option><option value="driving-car">Mobil</option></select></div><button class="btn primary" type="submit">${icon('route',16)} Hitung rute dengan ORS</button></form>
 ${s.context?.nearby?.items?.length?`<div class="ctx-destinations"><small>Isi otomatis tujuan dari fasilitas OSM di dekat studi:</small>${s.context.nearby.items.filter(p=>Number.isFinite(Number(p.lat))&&Number.isFinite(Number(p.lon))).slice(0,8).map((p,i)=>`<button type="button" class="ctx-destination" data-action="ctx-select-poi" data-lat="${p.lat}" data-lon="${p.lon}">${icon('map-pin',12)} ${safe(p.name)} ${icon('arrow-up-right',11)}</button>`).join('')}</div>`:'<p class="helper">Untuk memilih tujuan dari daftar fasilitas, ambil data OSM terlebih dahulu di halaman Peta & Data Konteks.</p>'}
 ${output('route',c.route)}</section>
 <section class="card"><div class="ctx-card-head"><span class="ctx-card-icon">${icon('radar',23)}</span><div><h3>Isochrone berjalan kaki</h3><p>Area yang diperkirakan dapat dicapai dari titik studi dalam durasi tertentu.</p></div></div><div class="ctx-iso-buttons">${[5,10,15].map(x=>`<button class="btn ${Number(c.isochrone?.data?.minutes)===x?'primary':'outline'}" data-action="ctx-isochrone" data-minutes="${x}">${x} menit</button>`).join('')}</div>${output('isochrone',c.isochrone)}<p class="ctx-warning">Catatan: area jangkauan dari ORS tidak membuktikan penyeberangan aman, akses kursi roda tersedia, atau perjalanan bebas hambatan.</p></section></div>
 <section class="card ctx-provenance"><div><strong>${icon('file-check-2',19)} Aturan penggunaan data</strong><p>Jangan gabungkan data prakiraan, pemodelan, metadata peta, dan deteksi CCTV AI menjadi satu metrik tanpa penanda sumber. Data-data di atas hanya mendukung konteks dan penyusunan hipotesis. Kalibrasi terhadap deteksi CCTV AI tetap dibutuhkan.</p></div>${button(`${icon('map')} Buka peta`,'goto-context')}</section>`;
}


// SOURCE MODULE: js/views/simulation.js

function renderSimulation(){const s=getState(),p=s.scenario,results=s.lastAnalysis||heuristicSimulation(p),comparison=compareScenarios(results),ranking=rankScenarios(results),best=ranking[0],maxDelay=Math.max(...comparison.map(x=>x.delay),1);const names={A0:'Kondisi eksisting',A1:'Area penjemputan',A2:'Aturan berhenti'};return `${pageHead('ENGINEERING / DIGITAL TWIN','Simulasi Skenario','Bandingkan intervensi dengan asumsi konsisten. Gunakan estimasi interaktif untuk eksplorasi awal, atau SUMO jika backend tersedia.',`${button(`${icon('refresh-cw')} Reset parameter`,'reset-scenario')} ${button(`${icon('play')} Jalankan analisis`,'run-simulation','primary')}`)}
${note(`<strong>${results.engine==='sumo'?'Keluaran SUMO demonstrasi':'Estimasi cepat (model heuristik)'}:</strong> ${results.engine==='sumo'?'Engine SUMO dijalankan pada jaringan koridor uji; siap dikalibrasi dengan geometri dan data CCTV Fatmawati.':'Model cepat memakai pendekatan matematis untuk membandingkan skenario secara adil, dan siap dikalibrasi dengan data CCTV AI di lokasi.'}`,results.engine==='sumo'?'':'warning')}
<div class="analysis-grid"><section class="card">${cardHeading('Parameter eksperimen','Berlaku pada A0, A1, dan A2 sesuai peran masing-masing parameter.',tag('EDITABLE','blue'))}<div style="display:grid;gap:21px">${rangeField('traffic','Arus kendaraan (kendaraan/jam)',200,1500,p.traffic,50,'')}${rangeField('pickupShare','Proporsi kendaraan jemput (%)',0,45,p.pickupShare,1,'%')}${rangeField('dwell','Dwell time awal (detik)',10,180,p.dwell,5,'s')}${rangeField('diversion','A1: pengalihan ke area jemput (%)',0,100,p.diversion,5,'%')}${rangeField('ruleDwell','A2: batas waktu berhenti (detik)',5,120,p.ruleDwell,5,'s')}${rangeField('pedestrianDetour','Jarak akses pejalan kaki awal (m)',0,500,p.pedestrianDetour,10,'m')}</div><div class="form-actions">${button(`${icon('play')} Hitung estimasi`,'run-simulation','primary wide')} ${button(`${icon('cloud')} Jalankan SUMO nyata`,'run-sumo','wide')}</div><p class="helper" style="margin-top:13px">Tombol SUMO nyata memerlukan layanan backend dengan executable <code>sumo</code> dan <code>netconvert</code>. Jika tidak tersedia, sistem akan menampilkan pesan kegagalan, tidak memalsukan hasil.</p></section>
<section class="card">${cardHeading('Perbandingan kinerja','Indikator utama: tundaan kendaraan, antrean, dan jarak akses.',tag(results.engine==='sumo'?'SUMO SINTETIS':'ESTIMASI SIMULASI',results.engine==='sumo'?'blue':'gold'))}
<div class="metrics-compare">${comparison.map(x=>`<div class="scenario-card ${best.id===x.id?'recommended':''}"><div class="head"><b>${x.id}</b>${best.id===x.id?tag('SKOR TERENDAH') :tag('ALTERNATIF','slate')}</div><div class="helper" style="margin-top:4px">${names[x.id]}</div><div class="big">${num(x.delay)}<span style="font-size:11px;color:#788799;font-weight:700;margin-left:4px">s</span></div><div class="unit">Rata-rata tundaan model</div><div class="compare-foot"><span>vs A0</span><strong>${x.id==='A0'?'Baseline':`${x.delayChange>0?'+':''}${pct(x.delayChange)}`}</strong></div></div>`).join('')}</div>
<div class="result-section">${cardHeading('Tundaan relatif','Lebih pendek menunjukkan tundaan estimasi yang lebih rendah.')}<div class="bars" style="margin-top:23px">${comparison.map(x=>`<div class="bar-row"><label>${x.id} - ${names[x.id]}</label><div class="bar-track" style="height:13px"><div class="bar-fill ${x.id==='A0'?'navy':x.id==='A2'?'blue':''}" style="width:${x.delay/maxDelay*100}%"></div></div><strong>${num(x.delay)}s</strong></div>`).join('')}</div></div><div class="form-divider"></div><div class="cards three" style="gap:8px">${comparison.map(x=>`<div style="background:#f7fafb;border-radius:9px;padding:12px"><div class="mini-kicker">${x.id}</div><div style="font-size:18px;font-weight:850;margin:7px 0;color:#294061">${num(x.queue)} <span style="font-size:9px;color:#8996a5">kend.</span></div><div class="helper">Panjang antrean model</div><div class="helper">Akses ${num(x.access)} m</div></div>`).join('')}</div><p class="footnote">Waktu tundaan dan panjang antrean berasal dari ${results.engine==='sumo'?'simulasi SUMO pada jaringan uji sintetis':'persamaan demonstrasi heuristik'}. Jarak akses merupakan parameter geometri asumsi, bukan simulasi pejalan kaki.</p></section></div>
<div class="section-h"><h2>Interpretasi dan keputusan</h2></div><div class="grid-halves"><section class="card"><div class="mini-kicker">HASIL PEMERINGKATAN SIMULASI</div><h2 style="font-size:21px;margin:8px 0;color:#19385c">${best.id} - ${names[best.id]}</h2><p class="helper">Mendapat skor berbobot terkecil berdasarkan tundaan (60%), antrean (25%), dan jarak akses (15%) dalam model demo. Bukan rekomendasi operasional yang disetujui.</p><div class="callout warning"><strong>Keputusan tetap memerlukan verifikasi</strong>Periksa geometri, permintaan kendaraan, variasi seed, keselamatan pedestrian, dan keakuratan data sebelum menyarankan perubahan nyata.</div></section><section class="card">${cardHeading('Keterlacakan model')}<div class="result-pill"><span>Jenis keluaran</span><strong>${results.engine==='sumo'?'SUMO koridor uji':'Model heuristik'}</strong></div><div class="result-pill"><span>Kalibrasi Fatmawati</span><strong>Belum dilakukan</strong></div><div class="result-pill"><span>Sumber data</span><strong>Simulasi; siap menerima data CCTV AI</strong></div><div class="result-pill"><span>Status validasi</span><strong>Tahap berikutnya: validasi CCTV</strong></div>${button(`${icon('arrow-right')} Buka temuan & keputusan`,'goto-insights','')}</section></div>`}


// SOURCE MODULE: js/views/insights.js

function renderInsights(){const s=getState(),o=observationStats(s.observations),r=s.lastAnalysis||heuristicSimulation(s.scenario),best=rankScenarios(r)[0];const demoOnly=o.real===0;return `${pageHead('INSIGHT / DECISION SUPPORT','Temuan & Keputusan','Audit sumber bukti dan alur dari observasi sampai rekomendasi sebelum tindakan fisik.',`${button(`${icon('download')} Ekspor laporan`,'export-report','primary')}`)}
${note('<strong>Validasi diperlukan:</strong> temuan di bawah merupakan agregasi dari rekaman browser, bukan hasil SI yang tervalidasi. Keputusan pengaturan lalu lintas harus dikaji dan disetujui pihak berwenang.')}
<div class="cards three" style="margin-bottom:17px"><div class="card"><div class="stat-label">REKAMAN YANG DITINJAU</div><div class="stat-value">${o.count}</div><div class="stat-foot">${o.real} nyata; ${o.synthetic} simulasi</div></div><div class="card"><div class="stat-label">DURASI BERHENTI RATA-RATA</div><div class="stat-value">${num(o.avgDwell)} <span style="font-size:11px">detik</span></div><div class="stat-foot">Agregasi aritmetis dari catatan tersedia</div></div><div class="card"><div class="stat-label">STATUS EVIDENCE</div><div class="stat-value" style="font-size:19px;margin-top:14px">Menunggu validasi CCTV</div><div class="stat-foot">Observasi terpisah dan kalibrasi diperlukan</div></div></div>
<div class="two-cols"><section class="card">${cardHeading('Ringkasan temuan','Temuan deterministik dari data yang tersimpan',tag(demoOnly?'DATA SIMULASI':'CAMPURAN','gold'))}<ul class="list-clean"><li><div class="li-ico">${icon('car',16)}</div><div><strong>${o.pickup} kejadian penjemputan</strong><p>Jumlah berasal dari kategori Jemput yang tercatat. Belum dapat digeneralisasi ke volume lalu lintas total.</p></div></li><li><div class="li-ico">${icon('clock',16)}</div><div><strong>${o.waiting} kejadian menunggu</strong><p>Kategori menunggu nantinya berasal dari klasifikasi CCTV AI; saat ini dari data contoh.</p></div></li><li><div class="li-ico">${icon('map-pin',16)}</div><div><strong>${o.zoneCount} zona memiliki catatan</strong><p>Distribusi zona perlu dibandingkan pada durasi rekaman yang setara.</p></div></li></ul><div class="callout warning" style="margin-top:13px"><strong>Interpretasi SI melalui backend</strong>Analisis hanya menggunakan agregat kejadian (tanpa foto, video, atau identitas). Hanya data manual yang dikirim. Hasil AI adalah interpretasi yang belum diverifikasi.<div class="form-actions">${button(`${icon('sparkles')} Analisis dengan SI`,'ai-insights','primary')}</div></div>${s.aiInsights?`<div class="api-ai-result"><h3>${safe(s.aiInsights.provider)} / Hasil belum tervalidasi</h3><p>${safe(s.aiInsights.result.summary)}</p>${[['Temuan',s.aiInsights.result.findings],['Keterbatasan',s.aiInsights.result.limitations],['Langkah lanjut',s.aiInsights.result.nextSteps]].map(([name,items])=>`<strong>${name}</strong><ul>${items.map(x=>`<li>${safe(x)}</li>`).join('')}</ul>`).join('')}<small>${safe(s.aiInsights.model)} - ${s.aiInsights.sourceEvents} kejadian - memerlukan review manusia</small></div>`:''}</section>
<section class="card">${cardHeading('Rantai keterlacakan','Klik modul terkait untuk meninjau setiap tahapan.')}${[['Data observasi',`${o.count} catatan; ${o.real} nyata`, 'goto-vehicles','database'],['Asumsi model',`${Object.keys(s.scenario).length} parameter tersimpan`,'goto-simulation','sliders-horizontal'],['Keluaran skenario',`${r.engine==='sumo'?'SUMO demo':'Estimasi heuristik'}; 3 alternatif`,'goto-simulation','git-compare-arrows'],['Interpretasi awal',`${best.id} skor terendah, tidak mengikat`,'goto-simulation','target'],['Laporan','Unduh bukti dan keterbatasan','goto-reports','files']].map((x,i)=>`<button data-action="${x[2]}" class="btn" style="width:100%;border:0;border-bottom:1px solid #edf1f4;border-radius:0;padding:15px 4px;display:flex;justify-content:space-between;text-align:left"><span style="display:flex;align-items:center;gap:11px"><span style="color:#0a4f87">${icon(x[3],19)}</span><span><strong style="display:block;color:#324962">${i+1}. ${x[0]}</strong><small style="font-size:9px;color:#8796a4;font-weight:500">${x[1]}</small></span></span>${icon('chevron-right',15)}</button>`).join('')}</section></div>
<div class="section-h"><h2>Kriteria penerimaan proposal</h2></div><section class="card"><div class="table-wrap"><table class="data-table"><thead><tr><th>Objektif</th><th>Target</th><th>Metode pengujian</th><th>Status</th></tr></thead><tbody>${[['Deteksi kejadian','F1-score ≥ 0,80','Bandingkan dengan anotasi manusia'],['Estimasi volume','Galat ≤ 20%','Validasi pada periode terpisah'],['Evaluasi alternatif','A0, A1, A2','Pengulangan SUMO dan sensitivitas'],['Akses pejalan kaki','Jarak dan trade-off','Audit aksesibilitas'],['Audit keputusan','Asumsi dan sumber tercatat','Pengujian data dan log']].map(x=>`<tr><td><strong>${x[0]}</strong></td><td>${x[1]}</td><td>${x[2]}</td><td>${tag('BELUM DIUJI','gold')}</td></tr>`).join('')}</tbody></table></div><p class="footnote">Objektif diambil dari proposal SIMPUL halaman 3. Status tidak akan berubah menjadi "lulus" hanya karena demo berjalan.</p></section>`}


// SOURCE MODULE: js/views/integrations.js

const items=[
 ['openosint','newspaper','OpenOSINT / GDELT GKG','Konteks berita publik berkoordinat; bukan alat pembuktian pelanggaran.','Konteks Publik / OSINT'],
 ['geo','map-pin','Nominatim / OpenStreetMap','Cari lokasi nyata; dipanggil saat diminta dan sesuai kebijakan rate limit.','Peta & Konteks'],
 ['nearby','train-front','Overpass API','Temukan halte, akses subway, dan parkir berdasarkan OSM.','Peta & Konteks'],
 ['weather','cloud-sun','Open-Meteo','Cuaca dan presipitasi sebagai faktor konteks.','Peta & Konteks'],
 ['traffic','gauge','TomTom Traffic Flow','Kecepatan lalu lintas segmen terdekat (opsional API key).','Peta & Konteks'],
 ['iforte','brain-circuit','iForteAI','Interpretasi agregat manual dengan Qwen.','Temuan & Keputusan'],
 ['gemini','brain-circuit','Google Gemini','Interpretasi AI atas agregat observasi tanpa identitas.','Temuan & Keputusan'],
 ['storage','database','SQLite Local API','Simpan dan tarik data deteksi secara eksplisit.','API & integrasi'],
 ['influxdb','database','InfluxDB OSS 2.x','Data deteksi sebagai time-series dengan antrean tahan-gagal.','API & integrasi'],
 ['grafana','activity','Grafana Dashboard','Visualisasi durasi berhenti, zona, jenis kendaraan, dan kesegaran data.','Monitoring & Data Log'],
 ['simulation','workflow','SUMO Worker','Simulasi lalu lintas mikro SUMO di jaringan koridor.','Simulasi Skenario'],
 ['reverse','map-pin','OSM Reverse Geocoder','Alamat berbasis koordinat dari Nominatim; dipanggil manual.','Context Intelligence Lab'],
 ['crossings','accessibility','OSM Pedestrian Metadata','Temukan crossing, kerb, tactile paving dari Overpass.','Context Intelligence Lab'],
 ['forecast','cloud-rain','Open-Meteo Rain Forecast','Prakiraan probabilitas dan presipitasi 12 jam.','Context Intelligence Lab'],
 ['history','calendar-clock','Open-Meteo Historical ERA5','Cuaca historis untuk periode rekaman.','Context Intelligence Lab'],
 ['airquality','wind','Open-Meteo CAMS AQ','PM2.5, PM10, US AQI berbasis model.','Context Intelligence Lab'],
 ['elevation','mountain','Copernicus DEM GLO-90','Elevasi medan resolusi 90 m, bukan kemiringan trotoar.','Context Intelligence Lab'],
 ['holidays','calendar-days','Nager.Holidays v4','Kalender hari libur Indonesia, verifikasi resmi diperlukan.','Context Intelligence Lab'],
 ['routing','route','OpenRouteService Directions','Rute berjalan kaki, kursi roda dan berkendara.','Context Intelligence Lab'],
 ['isochrone','radar','OpenRouteService Isochrones','Poligon jangkauan pedestrian 5/10/15 menit.','Context Intelligence Lab']
];
function renderIntegrations(){const s=getState(),d=s.integrationStatus,online=!!d?.backend;
return `${pageHead('SYSTEM / CONNECTORS','API & Integrasi','Panel kontrol untuk melihat kesiapan endpoint, integrasi cloud, dan asal setiap respons.',button(`${icon('refresh-cw')} Periksa koneksi`,'check-apis','primary'))}
${note('<strong>Mode penggunaan:</strong> file HTML mandiri tetap berfungsi offline tanpa koneksi API. Agar API aktif, jalankan FastAPI dan akses aplikasi dari localhost:8888. Pengujian status tidak berarti layanan eksternal telah dipanggil.')}
<section class="api-hero"><div><span class="api-eyebrow">SIMPUL / INTEGRATION LAYER</span><h2>Connected Mobility Workspace</h2><p>REST API modular - ${items.length} integrasi - Kredensial hanya di backend</p><div class="api-hero-links">${button(`${icon('map')} Jelajahi data kota`,'goto-context')}</div></div><div class="api-hero-pulse"><div class="api-circle">${icon('plug-zap',43)}</div><span>${online?'BACKEND TERHUBUNG':'KONEKSI BELUM DIUJI'}</span></div></section>
<div class="cards three" style="margin-bottom:19px"><article class="card api-number"><small>BACKEND</small><strong>${!d?'Belum dicek':online?'Tersambung':'Tidak tersedia'}</strong><span>${online?'FastAPI merespons':'Jalankan server lalu periksa koneksi'}</span></article><article class="card api-number"><small>SUMO ENGINE</small><strong>${online?(d.status?.engineAvailable?'Siap':'Belum tersedia'):'-'}</strong><span>Simulasi hanya berjalan jika binary terdeteksi</span></article><article class="card api-number"><small>KONFIGURASI SI</small><strong>${online?(d.services?.iforte?.enabled?'iForteAI':d.services?.gemini?.enabled?'Gemini':'Belum diatur'):'-'}</strong><span>Kunci tidak pernah dikirim ke browser</span></article></div>
<div class="api-grid">${items.map(([id,ico,title,desc,target])=>{const v=d?.services?.[id],enabled=id==='simulation'?(d?.status?.engineAvailable===true):(v?.enabled===true);const label=!online?'BELUM DIPERIKSA':enabled?'TERKONFIGURASI':'PERLU SETUP';return `<article class="card api-integration"><div class="api-integr-head"><div class="api-tile">${icon(ico,23)}</div>${tag(label,!online||!enabled?'gold':'')}</div><h3>${title}</h3><p>${desc}</p><div class="api-integr-footer"><small>${safe(v?.note||'Integrasi dengan validasi status dan pembatasan.')}</small><button class="api-open" data-action="goto-${id==='geo'||id==='nearby'||id==='weather'||id==='traffic'?'context':id==='storage'?'integrations':['gemini','iforte'].includes(id)?'insights':id==='simulation'?'simulation':id==='openosint'?'publicintel':['grafana','influxdb'].includes(id)?'monitor':'contextplus'}">${safe(target)} ${icon('arrow-up-right',14)}</button></div></article>`}).join('')}</div>
<div class="section-h"><h2>Alur request API</h2></div><section class="card"><div class="flow-diagram api-flow"><div class="flow-node"><strong>Browser / HP</strong><small>HTTPS / localhost</small></div>${icon('arrow-right',16)}<div class="flow-node"><strong>FastAPI</strong><small>Validasi & pembatasan</small></div>${icon('arrow-right',16)}<div class="flow-node"><strong>Provider / DB</strong><small>OSM, ORS, cuaca, Gemini, SQLite</small></div>${icon('arrow-right',16)}<div class="flow-node"><strong>Dashboard</strong><small>Sumber & status data</small></div></div><p class="helper" style="margin-top:15px">Tidak ada API key di frontend. Panggilan ke penyedia eksternal hanya dilakukan setelah tindakan pengguna. Respons gagal akan ditampilkan sebagai error, bukan diganti angka rekaan.</p></section>
<div class="section-h"><h2>Cara mengaktifkan</h2></div><div class="two-cols"><section class="card"><h3 class="mini-heading">Langkah 1 / Jalankan backend</h3><pre class="api-code">cd server\npython -m pip install -r requirements.txt\ncd ..\npython -m server.app</pre><p class="helper">Buka <strong>localhost:8888</strong> dari komputer host dan klik Periksa koneksi. Browser di HP harus dapat menjangkau server secara aman.</p></section><section class="card"><h3 class="mini-heading">Langkah 2 / Kunci API opsional</h3><pre class="api-code">GEMINI_API_KEY=isi_di_environment_server\nORS_API_KEY=isi_di_environment_server\nTOMTOM_API_KEY=isi_di_environment_server</pre><p class="helper">Kunci AI disetel di server (bukan di formulir browser). Untuk publik/komersial, tambahkan autentikasi, kuota, keamanan, dan persetujuan penggunaan data.</p></section></div>`;
}


// SOURCE MODULE: js/api.js
let tokenFallback = '';
function getSessionApiToken(){ try { return sessionStorage.getItem('simpul_api_token') || tokenFallback; } catch { return tokenFallback; } }
function setSessionApiToken(token){ tokenFallback=token; try { if(token) sessionStorage.setItem('simpul_api_token',token); else sessionStorage.removeItem('simpul_api_token'); } catch { /* opaque-origin demo; memory-only token */ } }
/** Same-origin REST adapter: deliberately refuses remote calls from a file:// bundle. */
async function apiRequest(path,{method='GET',body,timeout=25000}={}){
  if(location.protocol==='file:')throw new Error('API memerlukan server. Jalankan python server/app.py lalu buka http://localhost:8888 (bukan file HTML).');
  if(!path.startsWith('/api/') || new URL(path,location.href).origin!==location.origin)throw new Error('Alamat API tidak diizinkan.');
  const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),timeout);
  // Optional local/shared-workspace protection. Never put API credentials in project backups.
  const token=getSessionApiToken();
  try{
    const res=await fetch(path,{method,mode:'same-origin',redirect:'error',headers:{...(body?{'Content-Type':'application/json'}:{}),...(token?{'Authorization':'Bearer '+token}:{})},body:body?JSON.stringify(body):undefined,signal:controller.signal});
    const response=await res.json().catch(()=>({}));
    if(!res.ok)throw new Error(typeof response.detail==='string'?response.detail:`API mengembalikan HTTP ${res.status}.`);
    return response;
  }catch(e){if(e.name==='AbortError')throw new Error('Permintaan API melewati batas waktu.');if(e instanceof TypeError)throw new Error('Backend belum tersambung atau jaringan terputus.');throw e;}
  finally{clearTimeout(timer)}
}


// SOURCE MODULE: js/navigation.js
/**
 * SIMPUL navigation information architecture.
 *
 * Navigation only: routes and feature implementations remain in js/data.js
 * and js/page-registry.js. This module never mutates observations, AI, or SUMO.
 * To add a page, register it in data.js + page-registry.js, assign exactly one
 * section below, and run `node tests/test_navigation.mjs`.
 */




const PRIMARY_ROUTES = Object.freeze([
  'overview', 'cctv', 'vehicles', 'diagnosis', 'simulation', 'evaluation'
]);

/** Always-visible tools under the main flow (kept short on purpose). */
const TOOL_ROUTES = Object.freeze(['mapview', 'settings']);

/**
 * Advanced pages. They stay routable, appear under the single collapsible
 * "Fitur lanjutan" entry and search, and are listed in Pengaturan.
 */
const NAV_SECTIONS = Object.freeze([
  { id:'context', label:'Data & konteks', icon:'map-pinned', routes:['context','contextplus','insights','publicintel'] },
  { id:'evidence', label:'Dokumentasi & bukti', icon:'files', routes:['project','reports'] },
  { id:'system', label:'Integrasi', icon:'plug-zap', routes:['integrations'] },
  { id:'about', label:'Tentang pembuat', icon:'users', routes:['creators'] }
]);
const MORE_GROUP = '__more';

const pages = new Map(views.map(page=>[page.id,page]));
function sectionForRoute(route){return NAV_SECTIONS.find(section=>section.routes.includes(route))?.id || null;}
function sectionTitleForRoute(route){const en=getLanguage()==='en';const section=NAV_SECTIONS.find(item=>item.routes.includes(route));return section?labelForGroup(section.id,section.label):(PRIMARY_ROUTES.includes(route)?(en?'Primary flow':'Alur utama'):TOOL_ROUTES.includes(route)?(en?'Tools':'Alat'):'Workspace');}
function assertNavigationCoverage(){
  const ids=[...PRIMARY_ROUTES,...TOOL_ROUTES,...NAV_SECTIONS.flatMap(s=>s.routes)];
  if(ids.length!==new Set(ids).size)throw new Error('A navigation route is assigned more than once');
  const missing=views.filter(page=>!ids.includes(page.id)).map(p=>p.id);
  const invalid=ids.filter(id=>!pages.has(id));
  if(missing.length||invalid.length)throw new Error(`Navigation mismatch: missing=${missing.join(',')} unknown=${invalid.join(',')}`);
  return ids.length;
}

function link(route,active,number=null,parentOf=null){
  const page=pages.get(route);
  if(!page)throw new Error('Missing navigation page: '+route);
  const selected=active===route||Boolean(parentOf&&parentOf.includes(active));
  const label=labelForRoute(page.id,page.label);
  return `<div class="nav-item-wrap" data-nav-page="${page.id}" data-nav-label="${safe(label.toLowerCase())}"><button type="button" class="nav-link ${selected?'active':''}" data-route="${page.id}" ${selected?'aria-current="page"':''}>${icon(page.icon,17)}<span>${safe(label)}</span>${number?`<span class="nav-step">${number}</span>`:''}</button></div>`;
}

/** Return sidebar navigation content only; the outer shell is owned by app.js. */
function renderNavigation(active,expanded=''){
  const core=PRIMARY_ROUTES.map((route,i)=>link(route,active,String(i+1).padStart(2,'0'))).join('');
  const hubRoutes=NAV_SECTIONS.flatMap(s=>s.routes);
  const tools=TOOL_ROUTES.map(route=>link(route,active,null,route==='settings'?hubRoutes:null)).join('');
  const sections=NAV_SECTIONS.map(section=>{
    const selected=section.routes.includes(active);
    const open=expanded===section.id||(selected&&(expanded===null||expanded===undefined||expanded===MORE_GROUP));
    const label=labelForGroup(section.id,section.label);
    return `<div class="nav-fold ${selected?'has-active':''}" data-nav-section="${section.id}">
      <button type="button" class="nav-fold-trigger" data-action="toggle-nav-group" data-group="${section.id}" aria-expanded="${open}" aria-controls="nav-panel-${section.id}">
        ${icon(section.icon,17)}<span>${safe(label)}</span><span class="nav-fold-count">${section.routes.length}</span>${icon('chevron-down',15)}
      </button>
      <div class="nav-fold-content" id="nav-panel-${section.id}" ${open?'':'hidden'}>${section.routes.map(route=>link(route,active)).join('')}</div>
    </div>`;
  }).join('');
  const english=getLanguage()==='en';
  return `<div class="nav-search">${icon('search',16)}<input id="simpul-nav-search" type="search" autocomplete="off" placeholder="${english?'Search pages... (/)':'Cari halaman... (/)' }" aria-label="${english?'Search SIMPUL pages':'Cari halaman SIMPUL'}"/></div>
    <div class="nav-items"><div class="nav-label" data-nav-core-heading>${english?'PRIMARY FLOW':'ALUR UTAMA'}</div><div class="nav-core">${core}</div>
    <div class="nav-label nav-label-secondary" data-nav-tools-heading>${english?'TOOLS':'ALAT'}</div><div class="nav-tools">${tools}</div>
    <!-- Advanced pages live in Pengaturan; they are rendered here only so sidebar search can find them. -->
    <div class="nav-sections nav-more-panel nav-search-only" id="nav-more-panel" hidden>${sections}</div>
    <p class="nav-empty" hidden>${english?'No matching pages.':'Tidak ada halaman yang cocok.'}</p></div>`;
}

/** Search only changes navigation visibility; feature state is never affected. */
function filterNavigation(root, query){
  if(!root)return 0;
  const q=String(query||'').trim().toLocaleLowerCase('id-ID');
  root.classList.toggle('is-searching',Boolean(q));
  let count=0;
  root.querySelectorAll('[data-nav-page]').forEach(el=>{
    const match=!q || (el.dataset.navLabel||'').toLocaleLowerCase('id-ID').includes(q);
    el.hidden=!match;
    if(match)count++;
  });
  root.querySelectorAll('[data-nav-section]').forEach(el=>{
    el.hidden=Boolean(q)&&![...el.querySelectorAll('[data-nav-page]')].some(item=>!item.hidden);
  });
  const core= root.querySelector('.nav-core');
  const coreVisible=[...(core?.querySelectorAll('[data-nav-page]')||[])].some(item=>!item.hidden);
  if(core)core.hidden=Boolean(q)&&!coreVisible;
  const label=root.querySelector('[data-nav-core-heading]');if(label)label.hidden=Boolean(q)&&!coreVisible;
  const tools=root.querySelector('.nav-tools');const toolsVisible=[...(tools?.querySelectorAll('[data-nav-page]')||[])].some(item=>!item.hidden);
  if(tools)tools.hidden=Boolean(q)&&!toolsVisible;
  const toolsLabel=root.querySelector('[data-nav-tools-heading]');if(toolsLabel)toolsLabel.hidden=Boolean(q)&&!toolsVisible;
  const empty=root.querySelector('.nav-empty');if(empty)empty.hidden=count!==0;
  return count;
}


// SOURCE MODULE: js/views/creators.js


const SIMPUL_TEAM=Object.freeze([
 {name:'William Anthony',role:'Ketua Tim',area:'Arsitektur sistem dan integrasi',github:'wlmoi',image:'data:image/png;base64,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',link:'https://www.linkedin.com/in/wlmoi/'},
 {name:'Gregorius Yoga Robianto',role:'Full-Stack Engineer',area:'Aplikasi dan pipeline data',github:'greg20yoga-ops',image:'data:image/png;base64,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'},
 {name:'Bennaya Jonathan R. P. Siagian',role:'User Research',area:'Riset pengguna dan pitching',github:'sundaysiagian',image:'data:image/jpeg;base64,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'},
 {name:'Brian Albar Hadian',role:'Verification',area:'Verifikasi dan kualitas sistem',github:'BrianHadianSTEI23',image:'data:image/jpeg;base64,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'},
 {name:'Karol Yangqian Poetracahya',role:'Traffic Simulation',area:'Sistem informasi dan simulasi lalu lintas',github:'karolyangqian',image:'data:image/png;base64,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'}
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

function renderCrew(prefix=''){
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

function renderCreators(){
  return `<h1 class="crew-heading">About the Creators</h1>${renderCrew()}<button class="btn primary" data-route="overview" type="button">Kembali ke solusi</button>`;
}


// SOURCE MODULE: js/views/settings.js

const SETTINGS_TABS=Object.freeze([{id:'fitur',label:'Fitur lanjutan',icon:'layers'},{id:'tim',label:'Tentang pembuat',icon:'users'},{id:'data',label:'Proyek & data',icon:'database'}]);
let settingsTab='fitur';
function setSettingsTab(id){if(SETTINGS_TABS.some(t=>t.id===id))settingsTab=id;}
const PAGE_NOTES={survey:'Rencana sesi survei dan cakupan zona',monitor:'Monitoring data log dan sinkronisasi',classification:'Klasifikasi & tinjauan kejadian',operations:'Tindak lanjut hambatan P1/P2',documents:'Cari catatan observasi dari PDF',context:'Peta dan data konteks lokasi',contextplus:'Rute aksesibilitas, cuaca, elevasi',insights:'Temuan dan log keputusan',publicintel:'Konteks berita publik (sekunder)',business:'Model bisnis 12 bulan',pipeline:'Akuisisi pelanggan',equipment:'Perangkat dan biaya pilot',project:'Cara kerja SIMPUL',standards:'Standar & kualitas bukti',reports:'Laporan dan ekspor data',integrations:'Status API dan integrasi',creators:'Tim iSeeDesignITB'};
function featureHub(){const names=Object.fromEntries(views.map(v=>[v.id,v]));return `<div class="hub-grid">${NAV_SECTIONS.filter(sec=>sec.id!=='about').map(sec=>`<section class="hub-group"><header>${icon(sec.icon,18)}<h2>${safe(sec.label)}</h2><span>${sec.routes.length}</span></header>${sec.routes.map(r=>`<button type="button" class="hub-link" data-route="${r}">${icon(names[r].icon,17)}<div><strong>${safe(names[r].label)}</strong><small>${safe(PAGE_NOTES[r]||'')}</small></div>${icon('arrow-right',15)}</button>`).join('')}</section>`).join('')}</div>`;}

function renderSettings(){const s=getState();const tab=settingsTab;const tabs=`<div class="settings-tabs" role="tablist">${SETTINGS_TABS.map(t=>`<button type="button" role="tab" aria-selected="${t.id===tab}" data-action="settings-tab" data-tab="${t.id}">${icon(t.icon,16)}<span>${t.label}</span></button>`).join('')}</div>`;
if(tab==='fitur')return `${pageHead('SISTEM / PENGATURAN','Pengaturan & fitur lanjutan','Semua halaman pendukung dikumpulkan di sini supaya menu utama tetap ringkas.')}${tabs}${featureHub()}`;
if(tab==='tim')return `${tabs}<div class="settings-creators">${renderCreators()}</div>`;
return `${pageHead('SISTEM / PENGATURAN','Pengaturan & data','Kelola nama proyek, ekspor cadangan, dan batas kemampuan implementasi saat ini.')}${tabs}
<div class="grid-halves"><section class="card">${cardHeading('Identitas proyek','Pengaturan disimpan di browser lokal.',tag('LOCAL','slate'))}<form id="project-form"><div class="field" style="margin-bottom:13px"><label for="project-name">Nama studi</label><input class="control" id="project-name" maxlength="90" value="${safe(s.project.name)}" required></div><div class="field" style="margin-bottom:13px"><label for="project-district">Lokasi administratif</label><input class="control" id="project-district" maxlength="120" value="${safe(s.project.district)}"></div><div class="field"><label for="project-desc">Catatan studi</label><textarea class="control" id="project-desc" maxlength="500">${safe(s.project.description)}</textarea></div><div class="form-actions"><button class="btn primary" type="submit">${icon('check')} Simpan proyek</button></div></form></section>
<section class="card">${cardHeading('Manajemen data','Cadangkan atau pulihkan data sintetis dan hasil pekerjaan.')}
<div class="result-pill"><span>Penyimpanan</span><strong>LocalStorage browser</strong></div><div class="result-pill"><span>Versi schema</span><strong>v${s.version}</strong></div><div class="result-pill"><span>Data fieldwork</span><strong>${s.observations.length} kejadian</strong></div><p class="helper">Hapus cache browser dapat menghilangkan data. Unduh backup sebelum menghapus data atau berpindah perangkat.</p><div class="form-actions">${button(`${icon('download')} Unduh backup`,'export-backup')}<label class="btn" for="import-backup">${icon('database')} Impor backup</label><input id="import-backup" type="file" accept="application/json,.json" hidden></div><div class="form-divider"></div>${button(`${icon('refresh-cw')} Reset ke data sintetis`,'reset-data','danger')}</section></div>
<section class="card" style="margin-bottom:20px"><div class="section-h"><h2>Keamanan API lokal</h2></div>
<p class="helper">SIMPUL tidak memiliki login organisasi. Jika backend memakai <code>SIMPUL_API_TOKEN</code>, masukkan token untuk sesi browser ini. Jangan menyalin token ke backup, dokumen atau tangkapan layar.</p>
<div class="field"><label for="simpul-api-token">Token API (opsional)</label><input id="simpul-api-token" class="control" type="password" autocomplete="off" placeholder="Disimpan hanya di sessionStorage" /></div>
<div class="form-actions">${button('Simpan token sesi','save-api-token','primary')} ${button('Hapus token sesi','clear-api-token')}</div>
<p class="helper">Status token pada tab: ${getSessionApiToken()?'Terpasang (belum diverifikasi)':'Tidak disimpan'}. Penggunaan jaringan publik tetap membutuhkan identitas pengguna, TLS dan isolasi data proyek.</p></section>
<div class="section-h"><h2>Status integrasi saat ini</h2></div><section class="card"><div class="table-wrap"><table class="data-table"><thead><tr><th>Subsystem</th><th>Kemampuan</th><th>Status</th></tr></thead><tbody>${[['Aplikasi mobile-first','Responsive web & local persistence','Berfungsi'],['Observasi lapangan','Input manual, sesi, CSV, sinkronisasi REST ke SQLite lokal','Berfungsi'],['Analitik cepat','Agregasi dan estimasi heuristik','Simulasi'],['Simulasi SUMO','Worker FastAPI + executable eksternal','Memerlukan SUMO'],['Gemini','Integrasi backend tersedia; perlu GEMINI_API_KEY','Memerlukan key'],['OpenStreetMap','Pencarian lokasi, map dan objek sekitar via backend','Berfungsi'],['Open-Meteo','Konteks cuaca via backend','Berfungsi'],['Login multi-tenant','Belum tersedia; sinkronisasi SQLite hanya untuk server lokal','Belum dibuat']].map(x=>`<tr><td><strong>${x[0]}</strong></td><td>${x[1]}</td><td>${tag(x[2],x[2]==='Berfungsi'?'':x[2].includes('Simulasi')?'gold':'slate')}</td></tr>`).join('')}</tbody></table></div></section>
${note('MVP ini memprioritaskan pengalaman demonstrasi end-to-end dengan transparansi bukti. Autentikasi organisasi, sinkronisasi multi-perangkat, integrasi kamera, izin pengamatan, dan kalibrasi model jalan harus diselesaikan sebelum pilot operasional.')}`}


// SOURCE MODULE: js/document-search.js
/** Filter only observations explicitly extracted from user-uploaded PDFs. */
function filterDocumentRecords(records, filters={}) {
  const norm=v=>String(v??'').trim().toLocaleLowerCase('id-ID');
  const out=(Array.isArray(records)?records:[]).filter(row=>{
    if(row?.source!=='uploaded_pdf')return false;
    if(filters.vehicle && ![row.vehicle,row.subcategory].some(v=>norm(v).includes(norm(filters.vehicle))))return false;
    if(filters.color && !norm(row.color).includes(norm(filters.color)))return false;
    if(filters.zone && !norm(row.zone).includes(norm(filters.zone)))return false;
    if(filters.date && !String(row.at||'').startsWith(filters.date))return false;
    const time=String(row.at||'').slice(11,16);
    if(filters.after && time<filters.after)return false;
    if(filters.before && time>filters.before)return false;
    return true;
  });
  return out.sort((a,b)=>String(b.at).localeCompare(String(a.at)));
}
function mapPointsFromDocuments(records){
  return (Array.isArray(records)?records:[]).filter(row=>row?.source==='uploaded_pdf' && Number.isFinite(row.lat) && Number.isFinite(row.lon) && Math.abs(row.lat)<=90 && Math.abs(row.lon)<=180).map(row=>({lat:row.lat,lon:row.lon,kind:'pdf',id:row.id,zone:row.zone,at:row.at,vehicle:row.vehicle,color:row.color,page:row.page}));
}


// SOURCE MODULE: js/geospatial.js
/** Explicit WGS84 coordinates only. No device-location or vehicle inference. */
const STATION_REFERENCE = Object.freeze({lat:-6.29247,lon:106.79245});
function coordinatePair(lat,lon){
 const numeric=v=>(typeof v==='number'||typeof v==='string'&&v.trim()!=='')&&Number.isFinite(Number(v));
 if(!numeric(lat)||!numeric(lon))return null;
 const point={lat:Number(lat),lon:Number(lon)};
 return Math.abs(point.lat)<=90&&Math.abs(point.lon)<=180?point:null;
}
/**
 * Default positions of the three study zones on the station-side carriageway of
 * Jl. R.A. Kartini, under/next to the elevated MRT Fatmawati station. Derived from
 * the SIMPUL 3D layout (js/fatmawati-layout.js, zone centres x=-113 m, 0 m, +36 m
 * from the station centre, kerb lane) placed on OpenStreetMap geometry (station node
 * 6577753462, kerb-side westbound carriageway). Schematic: verify on site.
 */
const STUDY_ZONES = Object.freeze([
 Object.freeze({name:'Zona A',lat:-6.29251,lon:106.79144}),
 Object.freeze({name:'Zona B',lat:-6.29252,lon:106.79246}),
 Object.freeze({name:'Zona C',lat:-6.29252,lon:106.79279})
]);
/** Study zones for the map: an observer-placed pin overrides the default position of that zone. */
function studyZonePoints(pins){
 const custom=new Map(zoneReferencePoints(pins).map(p=>[p.name,p]));
 return STUDY_ZONES.map(z=>custom.has(z.name)?{...custom.get(z.name),custom:true}:{...z,custom:false});
}
function mapCenter(project){return coordinatePair(project?.geo?.lat,project?.geo?.lon)||{...STATION_REFERENCE};}
function zoneReferencePoints(pins){
 return Object.entries(pins&&typeof pins==='object'?pins:{}).flatMap(([name,p])=>{
  const point=coordinatePair(p?.lat,p?.lon);return point?[{name,...point}]:[];
 });
}


// SOURCE MODULE: js/views/mapview.js






function renderMapview(){
 const state=getState(),center=mapCenter(state.project);
 const points=mapPointsFromDocuments(state.pdfEvidence?.items||[]);
 const zonePins=studyZonePoints(state.zonePins);
 const countByZone={};for(const row of state.pdfEvidence?.items||[]){if(row.source==='uploaded_pdf')countByZone[row.zone]=(countByZone[row.zone]||0)+1;}
 const osmUrl=`https://www.openstreetmap.org/?mlat=${center.lat}&mlon=${center.lon}#map=16/${center.lat}/${center.lon}`;
 return `${pageHead('SPATIAL WORKSPACE','Peta Koridor SIMPUL','Tinjau lokasi studi dan posisi tiga zona deteksi CCTV AI di bawah Stasiun MRT Fatmawati.','')}
 <section class="spatial-hero"><div><span class="spatial-eyebrow">FATMAWATI / JAKARTA SELATAN</span><h2>Lokasi yang jelas.<br><em>Data yang dapat ditelusuri.</em></h2><p>Susun konteks spasial sebelum menilai akses dan memilih skenario penataan.</p><div class="spatial-status" id="map-network-status" data-state="pending" role="status" aria-live="polite">Menyiapkan peta interaktif</div></div><div class="spatial-summary"><article><strong>${zonePins.length}</strong><span>Zona deteksi CCTV AI</span></article><article><strong>WGS84</strong><span>Koordinat latitude / longitude</span></article></div></section>
 <div class="map-layout spatial-layout"><section class="card map-stage"><div class="map-commandbar"><div><span class="spatial-eyebrow">STUDY AREA</span><h3>Koridor MRT Fatmawati</h3><small>${center.lat.toFixed(5)}, ${center.lon.toFixed(5)}</small></div><div class="map-command-actions"><button class="btn" id="map-home" type="button">${icon('locate-fixed',15)} Pusat studi</button><button class="btn" id="map-fit" type="button">${icon('maximize',15)} Semua titik</button></div></div>
 <div id="simpul-leaflet-map" class="simpul-map" role="region" aria-label="Peta interaktif kawasan studi SIMPUL"><div class="map-loading"><strong>Menyiapkan ruang geospasial</strong><span>Referensi stasiun: -6.29247, 106.79245. Peta dasar memerlukan internet pada browser.</span></div></div><div class="map-foot"><span>© OpenStreetMap contributors / Referensi geografis</span><a href="${osmUrl}" rel="noopener noreferrer" target="_blank">Buka OpenStreetMap ↗</a></div></section>
 <aside class="map-side spatial-side"><section class="card">${cardHeading('Sumber dan layer','Status setiap penanda tetap terlihat.',tag('PROVENANCE',''))}<div class="spatial-layer"><i class="station"></i><div><strong>Stasiun MRT Fatmawati</strong><small>Referensi OpenStreetMap / verifikasi lapangan diperlukan</small></div><span>01</span></div><div class="spatial-layer"><i class="zone"></i><div><strong>Zona deteksi CCTV AI</strong><small>Default di bawah stasiun; posisi dapat disesuaikan</small></div><span>${zonePins.length}</span></div></section>
 <section class="card spatial-zone-editor">${cardHeading('Atur posisi zona','Pilih zona, kemudian klik posisi pada peta.')}<div class="field"><label for="map-zone-select">Zona yang akan ditempatkan</label><select id="map-zone-select" class="control">${['Zona A','Zona B','Zona C'].map(z=>`<option value="${z}">${z}</option>`).join('')}</select></div><div class="map-zones">${['Zona A','Zona B','Zona C'].map(z=>{const p=zonePins.find(p=>p.name===z);return `<div><strong>${z}</strong><span>${p.lat.toFixed(5)}, ${p.lon.toFixed(5)}</span><small>${p.custom?'Posisi diubah':'Posisi default di bawah stasiun'}</small><small>${countByZone[z]||0} catatan PDF terindeks</small></div>`}).join('')}</div><button class="btn" data-action="map-reset-zones">${icon('refresh-cw',15)} Kembalikan posisi default</button></section></aside></div>
 <div class="spatial-evidence-note">${icon('shield-check',19)}<div><strong>Validasi mengikuti sumber data</strong><p>Titik zona menandai area yang dipantau CCTV AI. Posisinya skematis dari model 3D; kondisi lalu lintas tetap divalidasi melalui pemeriksaan lapangan.</p></div></div>`;
}


// SOURCE MODULE: js/page-registry.js
/**
 * SIMPUL view registry.
 *
 * UI pages register here; route labels and grouping are defined in data.js.
 * Keep render functions synchronous and side-effect-free at render time.
 * When adding a page, update this registry and views in data.js, then run:
 *   node tests/test_module_boundaries.mjs
 *   python tools/build_standalone.py
 */

















const pageRenderers = Object.freeze({
  overview: renderOverview,
  cctv: renderCctv,
  vehicles: renderVehicles,
  project: renderProject,
  publicintel: renderPublicIntel,
  diagnosis: renderDiagnosis,
  context: renderContext,
  contextplus: renderContextPlus,
  simulation: renderSimulation,
  evaluation: renderEvaluation,
  insights: renderInsights,
  reports: renderReports,
  integrations: renderIntegrations,
  settings: renderSettings,
  mapview: renderMapview,
  creators: renderCreators,
});


// SOURCE MODULE: js/map-controller.js
/** Local Leaflet runtime; OSM tiles are requested only for the visible map. */


let loadPromise=null;
let mapInstance=null;
const LEAFLET_JS='/assets/vendor/leaflet/leaflet.js';
const LEAFLET_CSS='/assets/vendor/leaflet/leaflet.css';
const OFFICIAL_CCTV_URL='https://jakcctv.jakarta.go.id/publik';
function leaflet(){
 if(typeof window==='undefined')return Promise.reject(new Error('Browser unavailable'));
 if(window.L)return Promise.resolve(window.L);
 if(loadPromise)return loadPromise;
 loadPromise=new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>reject(new Error('Leaflet runtime timeout')),6000);
  const finish=(fn,value)=>{clearTimeout(timer);fn(value)};
  if(!document.getElementById('simpul-leaflet-css')){
   const link=document.createElement('link');link.id='simpul-leaflet-css';link.rel='stylesheet';link.href=LEAFLET_CSS;document.head.append(link);
  }
  const script=document.createElement('script');script.src=LEAFLET_JS;script.defer=true;
  script.onload=()=>window.L?finish(resolve,window.L):finish(reject,new Error('Leaflet unavailable'));
  script.onerror=()=>{script.remove();finish(reject,new Error('Leaflet could not load'))};
  document.head.append(script);
 }).catch(error=>{loadPromise=null;throw error});
 return loadPromise;
}
function popup(text,link=''){
 const el=document.createElement('div'),message=document.createElement('div');
 message.textContent=text;el.append(message);
 if(link){
  const anchor=document.createElement('a');
  anchor.href=link;anchor.target='_blank';anchor.rel='noopener noreferrer';
  anchor.textContent='Buka CCTV publik Jakarta';
  anchor.style.display='inline-block';anchor.style.marginTop='8px';el.append(anchor);
 }
 return el;
}
async function activateMapView(state,onZonePick){
 const el=document.getElementById('simpul-leaflet-map');if(!el)return;
 const status=document.getElementById('map-network-status');
 const updateStatus=(text,kind='pending')=>{if(status?.isConnected){status.textContent=text;status.dataset.state=kind;}};
 try{
  const L=await leaflet();if(!el.isConnected)return;
  if(mapInstance){mapInstance.remove();mapInstance=null;}
  el.innerHTML='';
  const center=mapCenter(state.project);
  // Zoom with the +/- control, double-click, pinch or the mouse wheel; start close enough to tell the three zones apart.
  const current=L.map(el,{scrollWheelZoom:true,zoomControl:true,minZoom:13,maxZoom:19}).setView([center.lat,center.lon],18);mapInstance=current;
  const bounds=[[STATION_REFERENCE.lat,STATION_REFERENCE.lon]];
  let loaded=0,failed=0;
  const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap contributors'});
  tiles.on('tileload',()=>{loaded++;updateStatus(failed?'Peta dasar dimuat sebagian':'Peta dasar terhubung',failed?'partial':'ready')});
  tiles.on('tileerror',()=>{failed++;updateStatus(loaded?'Peta dasar dimuat sebagian':'Peta dasar memerlukan koneksi internet','partial')});
  tiles.addTo(current);
  const pin=(point,color,radius,text,link='')=>{
   bounds.push([point.lat,point.lon]);
   return L.circleMarker([point.lat,point.lon],{radius,color,weight:2,fillColor:color,fillOpacity:point===STATION_REFERENCE?.18:.8}).addTo(current).bindPopup(popup(text,link));
  };
  pin(STATION_REFERENCE,'#0961ad',11,'MRT Fatmawati / Referensi OpenStreetMap. Verifikasi lapangan diperlukan.',OFFICIAL_CCTV_URL);
  const project=coordinatePair(state.project?.geo?.lat,state.project?.geo?.lon);
  if(project)pin(project,'#1b2b4e',8,'Titik proyek / Koordinat yang dipilih pengguna.');
  for(const point of studyZonePoints(state.zonePins)){
   const marker=L.circleMarker([point.lat,point.lon],{radius:6,color:'#ffffff',weight:2,fillColor:'#f86809',fillOpacity:1}).addTo(current)
    .bindPopup(popup(point.custom?`${point.name} / Posisi zona yang disesuaikan pengguna.`:`${point.name} / Lajur kiri Jl. R.A. Kartini di bawah Stasiun MRT Fatmawati. Posisi skematis dari model 3D SIMPUL; perlu verifikasi lapangan.`));
   marker.bindTooltip(point.name.replace('Zona ',''),{permanent:true,direction:'top',offset:[0,-6],className:'zone-tip'});
   bounds.push([point.lat,point.lon]);
  }
  for(const point of mapPointsFromDocuments(state.pdfEvidence?.items))pin(point,'#c87d19',6,`Catatan PDF / Status: belum diverifikasi. ${point.vehicle}; ${point.zone}; ${point.at}; halaman ${point.page??'-'}`);
  current.on('click',event=>{
   const zone=document.getElementById('map-zone-select')?.value;
   const point=coordinatePair(event.latlng.lat,event.latlng.lng);
   if(zone&&point&&onZonePick)onZonePick(zone,point);
  });
  document.getElementById('map-home')?.addEventListener('click',()=>current.setView([center.lat,center.lon],18));
  document.getElementById('map-fit')?.addEventListener('click',()=>current.fitBounds(bounds,{padding:[35,35],maxZoom:18}));
  updateStatus('Memuat peta dasar');
  setTimeout(()=>{if(el.isConnected&&mapInstance===current){current.invalidateSize();if(!loaded&&!failed)updateStatus('Menunggu koneksi peta dasar','partial')}},700);
 }catch(error){
  updateStatus('Peta interaktif belum tersedia','partial');
  if(el.isConnected)el.querySelector('.map-loading')?.insertAdjacentHTML('beforeend','<small>Gunakan tautan OpenStreetMap untuk melihat lokasi referensi.</small>');
 }
}


// SOURCE MODULE: js/sim3d-scene.js
/**
 * Static 3D scene of the MRT Fatmawati frontage, modelled schematically from
 * public photos and reported dimensions (~175 x 22 m, platform ~25.6 m, roof ~34 m):
 * an elevated station that straddles the arterial road, a service lane beneath,
 * beside it, Transjakarta stop at the entrance, toll JORR in the middle (context
 * only), MRT viaduct curving north, Park & Ride, surrounding blocks and trees.
 * Not surveyed geometry.
 */



const ASPHALT = '#3e4554', ASPHALT_TOLL = '#4c5260', CURB = '#a7aeb8', WALK = '#c8c1b4', GRASS = '#a9c19a';

function sceneRng(seed){
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const rect = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];

/** Split long boxes so the painter's sort stays correct around vehicles. */
function pushBox(list, b, maxLen = 12){
  const [hx, , hz] = b.h;
  if (!b.yaw && (hx * 2 > maxLen || hz * 2 > maxLen)){
    const nx = Math.max(1, Math.ceil(hx * 2 / maxLen)), nz = Math.max(1, Math.ceil(hz * 2 / maxLen));
    for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++){
      const cx = b.c[0] - hx + hx * 2 * (i + 0.5) / nx, cz = b.c[2] - hz + hz * 2 * (k + 0.5) / nz;
      list.push({...b, c: [cx, b.c[1], cz], h: [hx / nx, b.h[1], hz / nz]});
    }
  } else list.push(b);
}
const sBox = (x0, y0, z0, x1, y1, z1, color, extra = {}) => ({c: [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], h: [(x1 - x0) / 2, (y1 - y0) / 2, (z1 - z0) / 2], color, ...extra});

function laneDashes(ground, z, x0, x1, opts = {}){
  for (let x = x0; x < x1; x += 9){
    if (opts.skip && opts.skip(x)) continue;
    ground.push({pts: rect(x, z - 0.08, Math.min(x + 3.2, x1), z + 0.08), y: 0.03, color: '#e9edf2'});
  }
}

function tree(boxes, x, z, r, s = 1){
  pushBox(boxes, sBox(x - 0.18, 0, z - 0.18, x + 0.18, 2.4 * s, z + 0.18, '#6b4f36'));
  const g = r() < 0.5 ? '#4f8a4b' : '#5b9651';
  boxes.push({c: [x, 3.6 * s, z], h: [1.7 * s, 1.3 * s, 1.7 * s], yaw: 0.78, color: g});
  boxes.push({c: [x, 4.9 * s, z], h: [1.1 * s, 0.7 * s, 1.1 * s], yaw: 0.2, color: '#67a35c'});
}

function buildFatmawatiScene(){
  const L = LAYOUT, ground = [], boxes = [], labels = [];
  const r = sceneRng(2026);
  const X0 = -420, X1 = 420;

  // ---------------- ground
  ground.push({pts: rect(-700, -700, 700, 700), y: -0.05, color: '#d3d8cc'});
  ground.push({pts: rect(X0, L.sidewalkN.z0 - 4, X1, L.sidewalkS.z1 + 2.5), y: -0.02, color: GRASS});
  ground.push({pts: rect(X0, L.southRoad.z0, X1, L.southRoad.z1), y: 0, color: ASPHALT});
  ground.push({pts: rect(X0, L.northRoad.z0, X1, L.northRoad.z1), y: 0, color: ASPHALT});
  ground.push({pts: rect(X0, L.toll.z0, X1, L.toll.z1), y: 0, color: ASPHALT_TOLL});
  ground.push({pts: rect(X0, L.toll.z1, X1, L.southRoad.z0), y: 0.01, color: CURB});
  ground.push({pts: rect(X0, L.northRoad.z1, X1, L.toll.z0), y: 0.01, color: CURB});
  ground.push({pts: rect(X0, -10.05, X1, -9.35), y: 0.02, color: '#c9cdd3'});
  // lane drop: median lane of the analysed road ends near the toll access
  ground.push({pts: [[LANE_DROP_X - 26, 0], [LANE_DROP_X, 0], [LANE_DROP_X, 3.5], [LANE_DROP_X - 26, 0.15]], y: 0.02, color: '#f2c94c', alpha: 0.85});
  ground.push({pts: rect(LANE_DROP_X, 0, X1, 3.5), y: 0.015, color: '#8e959f'});
  // sidewalks (with driveways for the A1 service lane)
  const sw = L.sidewalkS;
  ground.push({pts: rect(X0, sw.z0, L.bay.entryX - 6, sw.z1), y: 0.12, color: WALK});
  ground.push({pts: rect(L.bay.entryX + 2, sw.z0, L.bay.exitX - 2, sw.z1), y: 0.12, color: WALK});
  ground.push({pts: rect(L.bay.exitX + 6, sw.z0, X1, sw.z1), y: 0.12, color: WALK});
  ground.push({pts: rect(X0, L.sidewalkN.z0, X1, L.sidewalkN.z1), y: 0.12, color: WALK});
  // service lane under the station + ramps
  ground.push({pts: rect(L.bay.x0, L.bay.z0, L.bay.x1, L.bay.z1), y: 0.02, color: '#4a5163'});
  ground.push({pts: [[L.bay.entryX - 6, sw.z0], [L.bay.entryX + 2, sw.z0], [L.bay.entryX + 4, L.bay.z0], [L.bay.entryX - 4, L.bay.z0]], y: 0.03, color: '#4a5163'});
  ground.push({pts: [[L.bay.exitX - 2, sw.z0], [L.bay.exitX + 6, sw.z0], [L.bay.exitX + 4, L.bay.z0], [L.bay.exitX - 4, L.bay.z0]], y: 0.03, color: '#4a5163'});
  for (const x of L.bay.slots) ground.push({pts: rect(x - 3.4, L.bay.slotZ - 1.3, x + 3.4, L.bay.slotZ + 1.3), y: 0.04, stroke: 'rgba(255,255,255,.55)', lineWidth: 1});
  // lane markings
  const sl = L.southRoad.lanes, nl = L.northRoad.lanes;
  laneDashes(ground, (sl[0] + sl[1]) / 2, X0, X1);
  laneDashes(ground, (sl[1] + sl[2]) / 2, X0, LANE_DROP_X - 26);
  laneDashes(ground, (nl[0] + nl[1]) / 2, X0, X1);
  laneDashes(ground, (nl[1] + nl[2]) / 2, X0, X1);
  for (const z of [-6.1, -13.4]) laneDashes(ground, z, X0, X1);
  // zebra crossing west of the station
  for (let k = 0; k < 7; k++) ground.push({pts: rect(-106, 0.4 + k * 1.45, -98, 1.1 + k * 1.45), y: 0.03, color: '#eef1f4'});
  // zones (toggleable, scenario aware)
  for (const z of L.zones){
    const banned = o => o.scenario === 'A2' && z.id === 'Zona A';
    ground.push({pts: rect(z.x0, sl[0] - 1.75, z.x1, L.southRoad.z1), y: 0.05, color: '#f86809', alpha: 0.26, when: o => o.zones && !banned(o)});
    ground.push({pts: rect(z.x0, sl[0] - 1.75, z.x1, L.southRoad.z1), y: 0.05, color: '#e5484d', alpha: 0.3, when: o => o.zones && banned(o)});
    ground.push({pts: rect(z.x0, sl[0] - 1.75, z.x1, L.southRoad.z1), y: 0.06, stroke: 'rgba(255,190,140,.95)', dash: [6, 5], lineWidth: 1.6, when: o => o.zones});
    labels.push({p: [(z.x0 + z.x1) / 2, 0.4, sl[0]], text: z.id, bg: 'rgba(248,104,9,.92)', fg: '#1b2b4e', when: o => o.zones && !banned(o)});
    labels.push({p: [(z.x0 + z.x1) / 2, 0.4, sl[0]], text: `${z.id} · dilarang berhenti`, bg: 'rgba(229,72,77,.92)', when: o => o.zones && banned(o)});
  }
  ground.push({pts: rect(L.bay.x0 + 14, L.bay.z0 + 0.4, L.bay.x1 - 14, L.bay.z1 - 0.4), y: 0.05, color: '#0961ad', alpha: 0.3, when: o => o.zones && o.scenario === 'A1'});
  ground.push({pts: rect(L.halte.x0, sl[0] - 1.75, L.halte.x1, L.southRoad.z1), y: 0.05, color: '#c0392b', alpha: 0.22, when: o => o.zones});
  // Park & Ride lot
  ground.push({pts: rect(64, 40, 128, 78), y: 0.02, color: '#555c69'});
  for (let x = 68; x < 124; x += 4) for (const z of [44, 54, 64, 74]){
    ground.push({pts: rect(x, z - 2.4, x + 0.12, z + 2.4), y: 0.04, color: '#d6dbe2'});
    if (r() < 0.72) pushBox(boxes, sBox(x + 0.4, 0, z - 2.1, x + 3.6, 1.45, z + 2.1, ['#f4f5f7', '#c9ced6', '#2b2f36', '#8c939e', '#b8322f'][Math.floor(r() * 5)], {top: '#8a93a3'}));
  }

  // ---------------- toll barriers + lighting poles
  pushBox(boxes, sBox(X0, 0, L.toll.z1 - 0.3, X1, 1.1, L.toll.z1, '#b9bfc8', {edge: false}), 40);
  pushBox(boxes, sBox(X0, 0, L.toll.z0, X1, 1.1, L.toll.z0 + 0.3, '#b9bfc8', {edge: false}), 40);
  for (let x = -400; x <= 400; x += 40) pushBox(boxes, sBox(x - 0.15, 0, -9.85, x + 0.15, 9, -9.55, '#8e96a3'));

  // ---------------- station: elevated box straddling the arterial road (photos + reported dimensions)
  const stationStart = boxes.length;
  const st = L.station;
  const roadZ = z => (z > L.southRoad.z0 + 0.2 && z < L.southRoad.z1 - 0.2) || (z > L.toll.z0 && z < L.toll.z1) || (z > L.northRoad.z0 && z < L.northRoad.z1);
  for (let x = st.x0 + 4; x <= st.x1 - 4; x += 14) for (const z of st.pillarRows) pushBox(boxes, sBox(x - 0.9, 0, z - 0.9, x + 0.9, st.mezz, z + 0.9, '#bfc4cb'));
  // intermediate level slab and its beige enclosure
  pushBox(boxes, sBox(st.x0, st.mezz, st.z0, st.x1, st.mezz + 1.1, st.z1, '#c3c8cf'));
  pushBox(boxes, sBox(st.x0 + 6, st.mezz + 1.1, st.z0 + 1.2, st.x1 - 6, st.concourse, st.z1 - 1.2, '#d9d1c1', {top: '#c9c2b4'}));
  for (const z of [st.z0 + 1.1, st.z1 - 1.1]) pushBox(boxes, sBox(st.x0 + 10, st.mezz + 2.6, z - 0.12, st.x1 - 10, st.mezz + 4.2, z + 0.12, '#33465f'));
  // concourse: grey ribbed body with blue bands and blue end faces
  pushBox(boxes, sBox(st.x0, st.concourse, st.z0, st.x1, st.platform - 3, st.z1, '#cfd5dc', {top: '#e6eaef'}));
  for (const [y0, y1] of [[st.concourse, st.concourse + 1.4], [st.platform - 4.4, st.platform - 3]]) pushBox(boxes, sBox(st.x0 - 0.15, y0, st.z0 - 0.15, st.x1 + 0.15, y1, st.z1 + 0.15, '#1d4fa0'));
  for (const x of [st.x0, st.x1]) pushBox(boxes, sBox(x - 0.4, st.concourse, st.z0 - 0.2, x + 0.4, st.platform + 1.5, st.z1 + 0.2, '#1d4fa0'));
  pushBox(boxes, sBox(st.x0 - 0.7, st.concourse + 3, 3, st.x0 - 0.45, st.concourse + 6, 14, '#0b2c66'));
  for (const z of [st.z0 - 0.12, st.z1 + 0.12]) for (let x = st.x0 + 4; x < st.x1 - 4; x += 3) pushBox(boxes, sBox(x, st.concourse + 1.6, z - 0.06, x + 0.25, st.platform - 4.6, z + 0.06, '#b7bec8', {edge: false}), 40);
  // platform level with tracks, railings and a train at the platform
  pushBox(boxes, sBox(st.x0, st.platform - 3, st.z0 + 0.5, st.x1, st.platform - 0.6, st.z1 - 0.5, '#d3d8de', {top: '#c2b6a3'}));
  for (const z of [st.z0 + 0.6, st.z1 - 0.6]) pushBox(boxes, sBox(st.x0, st.platform - 0.6, z - 0.08, st.x1, st.platform + 0.6, z + 0.08, '#e9edf1', {edge: false}), 40);
  const vz = (st.z0 + st.z1) / 2, trackY = st.platform - 0.6;
  pushBox(boxes, sBox(st.x0 + 22, trackY, vz - 5.2, st.x0 + 142, trackY + 3.4, vz - 2.2, '#cfd7e1', {top: '#e9eef4'}), 20);
  pushBox(boxes, sBox(st.x0 + 22, trackY + 1.2, vz - 5.25, st.x0 + 142, trackY + 1.7, vz - 2.15, '#1d4fa0', {edge: false}), 20);
  // white scalloped roof, apex at the reported ~34 m
  const span = st.z1 - st.z0 + 3, slats = 11;
  for (let i = 0; i < slats; i++){
    const t = (i + 0.5) / slats, z0 = st.z0 - 1.5 + span * i / slats, z1 = z0 + span / slats + 0.05;
    const y = st.top - 4 + Math.sin(Math.PI * t) * 4;
    pushBox(boxes, sBox(st.x0 - 2, y, z0, st.x1 - 22, y + 0.45, z1, '#f7f9fb', {top: '#ffffff', edge: false}));
  }
  for (let x = st.x0; x <= st.x1 - 22; x += 12) for (const z of [st.z0 - 1, st.z1 + 1]) pushBox(boxes, sBox(x - 0.25, st.platform, z - 0.25, x + 0.25, st.top - 4, z + 0.25, '#dfe4ea'));
  // entrances: lattice stair/lift towers and ground kiosks with an orange band
  for (const e of L.entrances){
    pushBox(boxes, sBox(e.x - 2.6, 0.12, e.z - 0.2, e.x + 2.6, st.concourse, e.z + 1.6, '#c9ced6', {top: '#9ba5b3'}));
    pushBox(boxes, sBox(e.x - 3.2, 0.12, e.z - 1.6, e.x + 3.2, 3.1, e.z - 0.2, '#e6dccb', {top: '#b8ad9c'}));
    pushBox(boxes, sBox(e.x - 3.25, 2.3, e.z - 1.65, e.x + 3.25, 2.8, e.z - 0.15, '#f86809', {edge: false}));
  }
  // small-vehicle lane sign at the service lane entry (photo: "Lajur khusus kendaraan kecil")
  pushBox(boxes, sBox(L.bay.entryX - 1.5, 2.3, L.sidewalkS.z1 + 0.3, L.bay.entryX + 1.5, 4.1, L.sidewalkS.z1 + 0.45, '#1f5fbf'));
  labels.push({p: [0, st.top + 4, vz], text: 'Stasiun MRT Fatmawati · layang ±25 m', bg: 'rgba(4,37,115,.9)', size: 12});
  labels.push({p: [st.x0 - 1, st.concourse + 4.5, 8.5], text: 'FATMAWATI INDOMARET', bg: 'rgba(11,44,102,.92)'});
  labels.push({p: [L.bay.entryX, 5.2, L.sidewalkS.z1 + 0.4], text: 'Lajur khusus kendaraan kecil', bg: 'rgba(31,95,191,.92)'});

  // ---------------- MRT viaduct at platform height: west to Lebak Bulus, east curving north over the toll
  const deckY = trackY - 1.6;
  pushBox(boxes, sBox(-420, deckY, vz - 4.6, st.x0, deckY + 1.6, vz + 4.6, '#d5d9df', {top: '#b9a68e'}));
  for (let x = st.x0 - 22; x > -420; x -= 26){
    pushBox(boxes, sBox(x - 1.2, 0, -2.2, x + 1.2, deckY - 1.4, -0.2, '#bfc4cb'));
    pushBox(boxes, sBox(x - 1.4, deckY - 1.6, -2.4, x + 1.4, deckY, vz + 4.6, '#c9ced6'));
  }
  const curve = [];
  for (let x = st.x1; x < 112; x += 6) curve.push([x, vz]);
  for (let a = 0; a <= Math.PI / 2 + 1e-6; a += Math.PI / 24) curve.push([112 + 68 * Math.sin(a), vz - 68 * (1 - Math.cos(a))]);
  for (let z = vz - 74; z > -420; z -= 6) curve.push([180, z]);
  for (let i = 0; i < curve.length - 1; i++){
    const [x0, z0] = curve[i], [x1, z1] = curve[i + 1];
    const len = Math.hypot(x1 - x0, z1 - z0), yaw = Math.atan2(z1 - z0, x1 - x0);
    boxes.push({c: [(x0 + x1) / 2, deckY + 0.8, (z0 + z1) / 2], h: [len / 2 + 0.15, 0.8, 4.6], yaw, color: '#d5d9df', top: '#b9a68e', edge: false});
    if (i % 4 === 0 && !roadZ(z0)) pushBox(boxes, sBox(x0 - 1.2, 0, z0 - 1.5, x0 + 1.2, deckY, z0 + 1.5, '#bfc4cb'));
  }

  // Tag station + viaduct so the renderer can ghost them and keep the traffic in focus.
  for (let i = stationStart; i < boxes.length; i++) boxes[i].group = 'station';

  // ---------------- Transjakarta stop at the station entrance
  const h = L.halte;
  pushBox(boxes, sBox(h.x0, 0.12, sw.z0 + 1, h.x1, 0.4, sw.z1 - 0.5, '#9aa3ad'));
  pushBox(boxes, sBox(h.x0, 2.6, sw.z0 + 0.8, h.x1, 2.9, sw.z1 - 0.3, '#2a64c5', {top: '#2a64c5'}));
  for (const x of [h.x0 + 1, h.x1 - 1]) pushBox(boxes, sBox(x - 0.15, 0.4, sw.z1 - 0.9, x + 0.15, 2.6, sw.z1 - 0.6, '#c9ced6'));
  labels.push({p: [(h.x0 + h.x1) / 2, 4.2, sw.z0 + 2], text: 'Halte Transjakarta', bg: 'rgba(42,100,197,.92)'});

  // ---------------- buildings
  const palette = ['#ebe6de', '#dcd6cc', '#f3f0ea', '#cfd6de', '#e7d6c4', '#d9dee5', '#efe8dc'];
  const block = (x0, x1, z0, z1, hMin, hMax, skip) => {
    for (let x = x0; x < x1;){
      const w = 12 + r() * 14, d = 12 + r() * (z1 - z0 - 12) * 0.8, gap = 3 + r() * 5;
      if (!skip || !skip(x, x + w)){
        const ht = hMin + r() * (hMax - hMin), z = z0 + r() * Math.max(1, z1 - z0 - d);
        const col = palette[Math.floor(r() * palette.length)];
        pushBox(boxes, sBox(x, 0, z, x + w, ht, z + d, col, {top: r() < 0.4 ? '#a8b0bb' : '#c6b9a6'}), 16);
        if (ht > 14 && r() < 0.5) pushBox(boxes, sBox(x + 1, ht * 0.2, z - 0.05, x + w - 1, ht * 0.85, z + 0.05, '#7ea6cf', {alpha: 0.85}), 16);
      }
      x += w + gap;
    }
  };
  block(-400, 60, 38, 92, 6, 22, (a, b) => b > -76 && a < -36);
  block(132, 400, 30, 90, 6, 20);
  block(-400, 400, -100, -40, 6, 26, (a, b) => (b > 160 && a < 200) || (b > 26 && a < 58));
  // landmark buildings from the photos
  pushBox(boxes, sBox(30, 0, -78, 54, 30, -50, '#f1f2f0', {top: '#2f8f6e'}), 16);
  pushBox(boxes, sBox(32, 30, -76, 52, 33, -52, '#2f8f6e'));
  pushBox(boxes, sBox(-70, 0, 40, -40, 18, 64, '#e9e4dc', {top: '#9aa3ad'}), 16);
  for (const [x, z, ht] of [[-260, -260, 82], [-200, -300, 96], [-120, -280, 70], [60, -320, 88], [140, -300, 62], [240, -280, 78]]) pushBox(boxes, sBox(x, 0, z, x + 24, ht, z + 22, '#c7d3e0', {top: '#9fb0c4'}), 30);

  // ---------------- trees
  for (let x = -400; x < 400; x += 14 + r() * 6){
    if ((x > L.station.x0 - 3 && x < L.station.x1 + 3) || Math.abs(x - L.bay.entryX) < 9 || Math.abs(x - L.bay.exitX) < 9 || (x > L.halte.x0 - 3 && x < L.halte.x1 + 3) || L.entrances.some(e => Math.abs(e.x - x) < 5)) continue;
    tree(boxes, x, sw.z1 + 1.2, r, 0.9 + r() * 0.3);
  }
  for (let x = -400; x < 400; x += 16 + r() * 8) tree(boxes, x, L.sidewalkN.z0 - 1.5, r, 0.9 + r() * 0.3);

  // ---------------- labels
  labels.push({p: [-128, 0.5, 5.2], text: 'Jalan arteri sisi stasiun · dianalisis', bg: 'rgba(9,97,173,.9)'});
  labels.push({p: [-128, 0.5, -9.7], text: 'Tol JORR · tidak dianalisis', bg: 'rgba(90,100,115,.78)'});
  labels.push({p: [-128, 0.5, -24.7], text: 'Arah Lebak Bulus ←', bg: 'rgba(90,100,115,.78)'});
  labels.push({p: [LANE_DROP_X - 10, 0.5, 1.8], text: 'Penyempitan · akses tol', bg: 'rgba(242,201,76,.95)', fg: '#1b2b4e'});
  labels.push({p: [0, 0.6, L.bay.moveZ + 1.5], text: 'Jalur khusus jemput (A1)', bg: 'rgba(9,97,173,.92)', when: o => o.scenario === 'A1'});
  labels.push({p: [96, 0.5, 60], text: 'Park & Ride', bg: 'rgba(90,100,115,.85)'});
  labels.push({p: [180, deckY + 6, -60], text: 'Jalur MRT → Cipete Raya', bg: 'rgba(90,100,115,.85)'});
  return {ground, boxes, labels};
}

let sceneCache=null;
/** Shared, lazily built static scene (both the home preview and the CCTV page use it). */
function getFatmawatiScene(){ if(!sceneCache) sceneCache=buildFatmawatiScene(); return sceneCache; }

function vehicleFootprint(v,len,wid){
  const c=Math.cos(v.yaw),s=Math.sin(v.yaw),pts=[];
  for(const [lx,lz] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const x=lx*(len/2+0.3),z=lz*(wid/2+0.3);pts.push([v.x+x*c-z*s+0.5,v.z+x*s+z*c+0.4]);}
  return pts;
}
/** Vehicles, shadows and pedestrians of a running simulation as renderable boxes. */
function buildDynamicScene(sim){
  const boxes=[],ground=[],labels=[];
  for(const v of sim.vehicles){
    const {len,wid,h}=v.spec,alpha=v.road==='T'?0.5:1,yaw=v.yaw,ref=v.id;
    if(v.road!=='T')ground.push({pts:vehicleFootprint(v,len,wid),y:0.06,color:'#0b1220',alpha:0.22,noFog:true});
    const c=Math.cos(yaw),s=Math.sin(yaw);
    const off=(dx,y)=>[v.x+dx*c,y,v.z+dx*s];
    if(v.cls==='motorcycle'){
      boxes.push({c:off(0,0.45),h:[len/2,0.3,0.22],yaw,color:'#30353e',alpha,ref});
      boxes.push({c:off(-0.15,1.15),h:[0.28,0.42,0.26],yaw,color:v.color,alpha,ref});
      boxes.push({c:off(-0.05,1.72),h:[0.17,0.15,0.17],yaw,color:v.kind==='ojol'?'#1fae4b':'#e9edf2',alpha,ref});
    }else if(v.cls==='bus'){
      boxes.push({c:off(0,h*0.45),h:[len/2,h*0.45,wid/2],yaw,color:v.color,top:'#e9eef5',alpha,ref});
      boxes.push({c:off(0,h*0.62),h:[len/2+0.02,h*0.14,wid/2+0.02],yaw,color:'#1b2b4e',top:'#e9eef5',alpha,ref,bias:-0.05});
    }else if(v.cls==='truck'){
      boxes.push({c:off(len*0.36,h*0.4),h:[len*0.14,h*0.4,wid/2],yaw,color:'#d9dde3',alpha,ref});
      boxes.push({c:off(-len*0.12,h*0.5),h:[len*0.36,h*0.5,wid/2],yaw,color:v.color==='#2b2f36'?'#e0a33a':'#cfd5dd',alpha,ref});
    }else{
      boxes.push({c:off(0,0.45),h:[len/2,0.35,wid/2],yaw,color:v.color,alpha,ref});
      boxes.push({c:off(-0.2,1.08),h:[len*0.27,0.3,wid*0.44],yaw,color:'#26324a',top:v.color,alpha,ref,bias:-0.05});
    }
  }
  for(const p of sim.peds){
    boxes.push({c:[p.x,0.95,p.z],h:[0.24,0.8,0.24],color:p.passenger?'#f86809':'#5a6476',edge:false});
    boxes.push({c:[p.x,1.9,p.z],h:[0.16,0.16,0.16],color:'#e3c8a8',edge:false});
  }
  return {boxes,ground,labels};
}



// SOURCE MODULE: js/i18n-phrases.js
/**
 * Indonesian <-> English phrase pairs for the DOM translation layer (js/i18n-dom.js).
 * '#' stands for any number in the sentence; numbers are carried over in order.
 * Generated from the rendered pages of every route; add new pairs at the end.
 */
const I18N_PHRASES=Object.freeze([
["Diagnosis Hambatan","Obstacle Diagnosis"],
["Observasi lapangan","Field observation"],
["Pengaturan & data","Settings & data"],
["Survei & operasional","Survey & operations"],
["Rencana survei & cakupan","Survey plan & coverage"],
["Klasifikasi & Tinjauan","Classification & Review"],
["Tindak lanjut hambatan","Obstacle follow-up"],
["Data & konteks","Data & context"],
["Pencarian catatan PDF","PDF record search"],
["Peta & data konteks","Map & context data"],
["Lab Intelijen Konteks","Context Intelligence Lab"],
["Temuan & keputusan","Findings & decisions"],
["Konteks Publik / OSINT","Public Context / OSINT"],
["Model bisnis","Business model"],
["Studio Bisnis","Business Studio"],
["Akuisisi pelanggan","Customer acquisition"],
["Perangkat & biaya","Equipment & cost"],
["Dokumentasi & bukti","Documentation & evidence"],
["Cara kerja SIMPUL","How SIMPUL works"],
["Standar & kualitas bukti","Standards & evidence quality"],
["Laporan & ekspor","Reports & export"],
["API & integrasi","API & integrations"],
["Tentang pembuat","About the creators"],
["Tentang Pembuat","About the Creators"],
["Koridor MRT Fatmawati","MRT Fatmawati Corridor"],
["SI BRIDGES INDONESIA # · MRT FATMAWATI, JAKARTA SELATAN","SI BRIDGES INDONESIA # · MRT FATMAWATI, SOUTH JAKARTA"],
["Layar penuh","Full screen"],
["Keluar layar penuh","Exit full screen"],
["Kecepatan","Speed"],
["Antrean","Queue"],
["Berhenti di lajur","Stopped in lane"],
["km/jam","km/h"],
["# km/jam","# km/h"],
["Kejadian tercatat","Recorded events"],
["Observasi lapangan manual","Manual field observation"],
["ILUSTRASI ALUR / BUKAN DATA LIVE","FLOW ILLUSTRATION / NOT LIVE DATA"],
["Observasi","Observation"],
["Simulasi","Simulation"],
["Evaluasi","Evaluation"],
["GERBANG SUMBER & KUALITAS","SOURCE & QUALITY GATE"],
["Sesi selesai","Session complete"],
["LOKASI STUDI","STUDY LOCATION"],
["Kondisi eksisting","Existing condition"],
["FITUR PENDUKUNG","SUPPORTING FEATURES"],
["ORANG DI BALIK SIMPUL","THE PEOPLE BEHIND SIMPUL"],
["Bahasa","Language"],
["Skenario","Scenario"],
["LANGKAH # · LIHAT","STEP # · SEE"],
["CCTV AI · Simulasi #D Fatmawati","CCTV AI · Fatmawati #D Simulation"],
["Model #D kawasan Stasiun MRT Fatmawati. Kendaraan bergerak mengikuti simulasi lalu lintas; AI virtual menghitung kendaraan dan menandai yang berhenti di lajur. Ganti skenario untuk melihat dampaknya.","#D model of the MRT Fatmawati Station area. Vehicles move according to a traffic simulation; a virtual AI counts vehicles and flags those stopped in the lane. Switch scenarios to see the impact."],
["Simulasi dijeda","Simulation paused"],
["Putar lagi untuk melanjutkan","Press play again to continue"],
["Ojol dan kendaraan pribadi menaikkan/menurunkan penumpang di lajur kiri sekitar stasiun.","Ride-hailing and private vehicles pick up and drop off passengers in the left lane around the station."],
["Area jemput khusus","Dedicated pickup area"],
["Naik-turun penumpang dipindah ke jalur khusus di bawah stasiun (kiss & ride).","Pickup and drop-off moves to a dedicated lane under the station (kiss & ride)."],
["Aturan lokasi & durasi","Location & duration rules"],
["Berhenti hanya di Zona B/C dengan batas durasi singkat; Zona A dilarang.","Stopping only in Zones B/C with a short time limit; Zone A is prohibited."],
["Udara","Aerial"],
["Seluruh kawasan","Whole area"],
["Di bawah stasiun","Under the station"],
["Zona A · barat","Zone A · west"],
["Halte & penyempitan","Bus stop & narrowing"],
["Bus / Truk #%","Bus / Truck #%"],
["Mobil #% · # dtk","Car #% · # s"],
["Mobil #%","Car #%"],
["Motor #%","Motorcycle #%"],
["UDARA","AERIAL"],
["· Seluruh kawasan","· Whole area"],
["SIMULASI #D · A# · #×","#D SIMULATION · A# · #×"],
["Bergerak","Moving"],
["Berhenti","Stopped"],
["> # dtk","> # s"],
["Seret untuk memutar · gulir untuk zoom · klik kendaraan","Drag to orbit · scroll to zoom · click a vehicle"],
["Putar","Play"],
["Jeda","Pause"],
["Pagi sibuk","Morning peak"],
["Siang","Midday"],
["Sore pulang kerja","Evening commute"],
["Taruh ojol","Place ride-hail"],
["Zona","Zones"],
["Label AI","AI labels"],
["Ulang","Reset"],
["Volume kendaraan","Vehicle volume"],
["kend/jam","veh/h"],
["Kendaraan yang menaikkan/menurunkan penumpang","Vehicles picking up/dropping off passengers"],
["Opasitas stasiun","Station opacity"],
["Turunkan untuk melihat lalu lintas di bawah stasiun","Lower it to see traffic under the station"],
["Model #D skematis dari foto kawasan, bukan GIS terukur. Angka simulasi ilustratif dan belum dikalibrasi dengan data lapangan. AI hanya menghitung jenis kendaraan dan durasi berhenti, tanpa plat nomor dan wajah.","Schematic #D model built from site photos, not measured GIS. Simulation figures are illustrative and not calibrated with field data. The AI only counts vehicle types and stop durations, without license plates or faces."],
["Dampak di jalan","Impact on the road"],
["Kecepatan rata-rata","Average speed"],
["Antrean saat ini","Current queue"],
["kend","veh"],
["Penumpang turun di tengah jalan","Passengers alighting mid-road"],
["/jam","/h"],
["Bandingkan A# / A# / A#","Compare A# / A# / A#"],
["Antrean rata-rata","Average queue"],
["Tundaan per kendaraan","Delay per vehicle"],
["dtk","s"],
["Kendaraan berhenti di lajur","Vehicles stopped in lane"],
["rata-rata","average"],
["Simulasi # menit per skenario · # kend/jam · #% naik-turun penumpang. Ilustratif, belum dikalibrasi dengan data lapangan Fatmawati.","# minute simulation per scenario · # veh/h · #% passenger pickup/drop-off. Illustrative, not calibrated with Fatmawati field data."],
["Deteksi AI","AI detection"],
["SESI INI","THIS SESSION"],
["Mobil","Car"],
["Motor","Motorcycle"],
["Bus / Truk","Bus / Truck"],
["Sedang berhenti","Currently stopped"],
["# dtk","# s"],
["Rata-rata durasi henti","Average stop duration"],
["Melewati # dtk","Over # s"],
["Okupansi zona","Zone occupancy"],
["maks. # kendaraan","max. # vehicles"],
["terlama # dtk","longest # s"],
["kosong","empty"],
["Zona A","Zone A"],
["Zona B","Zone B"],
["Zona C","Zone C"],
["Aktivitas terbaru","Recent activity"],
["# kejadian","# events"],
["Perbandingan A#/A#/A# selesai","A#/A#/A# comparison complete"],
["Mobil di Zona A melewati # dtk","Car in Zone A over # s"],
["Mobil berhenti di Zona A","Car stopped in Zone A"],
["Mobil berhenti di Zona B","Car stopped in Zone B"],
["Mobil berhenti di Zona C","Car stopped in Zone C"],
["Motor berhenti di Zona A","Motorcycle stopped in Zone A"],
["Motor berhenti di Zona B","Motorcycle stopped in Zone B"],
["Motor berhenti di Zona C","Motorcycle stopped in Zone C"],
["Simulasi A# dimulai · Sore pulang kerja","Simulation A# started · Evening commute"],
["Simulasi A# dimulai · Pagi sibuk","Simulation A# started · Morning peak"],
["Simulasi A# dimulai · Siang","Simulation A# started · Midday"],
["Analisis masalah","Analyse the problem"],
["Simulasi rinci","Detailed simulation"],
["Untuk tim AI: cara menghubungkan model deteksi","For the AI team: how to connect a detection model"],
["Muat rekaman video lalu kirim hasil model ke halaman ini. Saat deteksi nyata masuk, simulasi berhenti dan status berubah menjadi “AI terhubung”. Koordinat kotak dinormalisasi #–# terhadap ukuran frame. Data yang tampil tidak disimpan sebagai observasi.","Load a video recording, then send the model output to this page. When real detections arrive, the simulation stops and the status changes to “AI connected”. Box coordinates are normalised #–# to the frame size. Displayed data is not saved as observations."],
["Muat video rekaman","Load video recording"],
["Kelas:","Classes:"],
["(truk dipetakan ke","(trucks map to"],
["). Zona:","). Zones:"],
[". Event",". The"],
["pada","on"],
["juga diterima.","event is also accepted."],
["Skenario penataan","Arrangement scenario"],
["Kamera","Camera"],
["Simulasi #D interaktif. Seret untuk memutar, gulir untuk zoom, klik kendaraan untuk detail.","Interactive #D simulation. Drag to orbit, scroll to zoom, click a vehicle for details."],
["Kontrol simulasi","Simulation controls"],
["Waktu","Time"],
["Opasitas model stasiun","Station model opacity"],
["PEMECAHAN MASALAH / TRANSPORTASI","PROBLEM SOLVING / TRANSPORTATION"],
["Masalah Kendaraan di Titik Jemput","Vehicle Problem at the Pickup Point"],
["Dari aktivitas kendaraan yang teramati, telusuri dampaknya pada arus lalu lintas dan akses pejalan kaki. SIMPUL membantu memilih alternatif yang perlu diuji.","From observed vehicle activity, trace its impact on traffic flow and pedestrian access. SIMPUL helps choose which alternatives need testing."],
["Catat kendaraan","Record vehicle"],
["Peta koridor","Corridor map"],
["PERTANYAAN PENELITIAN","RESEARCH QUESTION"],
["Ketika kendaraan berhenti atau menunggu, apa yang terjadi pada jalan dan akses MRT?","When vehicles stop or wait, what happens to the road and MRT access?"],
["Kendaraan pengumpan membutuhkan ruang untuk naik-turun penumpang. Jika ruang dan permintaan tidak seimbang, antrean atau hambatan akses dapat terjadi. Hubungan tersebut harus diperiksa melalui observasi dan simulasi.","Feeder vehicles need space for passenger pickup and drop-off. When space and demand are unbalanced, queues or access obstructions can occur. That relationship must be checked through observation and simulation."],
["# / PERILAKU","# / BEHAVIOUR"],
["Jemput / Turun / Menunggu","Pickup / Drop-off / Waiting"],
["Kejadian dan durasi kendaraan","Vehicle events and duration"],
["# / KONDISI","# / CONDITION"],
["Ruang tepi jalan & antrean","Curb space & queues"],
["Hambatan yang dilaporkan pengamat","Obstructions reported by observers"],
["# / DAMPAK","# / IMPACT"],
["Arus dan akses pejalan","Flow and pedestrian access"],
["Harus diukur, bukan diasumsikan","Must be measured, not assumed"],
["# / PENANGANAN","# / RESPONSE"],
["Uji A# / A# terhadap A#","Test A# / A# against A#"],
["Simulasi & keputusan dengan bukti","Simulation & evidence-based decisions"],
["PILIH DATA YANG DIANALISIS","CHOOSE THE DATA TO ANALYSE"],
["Eksplorasi kejadian kendaraan","Explore vehicle events"],
["Sumber data","Data source"],
["Data ilustratif (demo)","Illustrative data (demo)"],
["Aktivitas","Activity"],
["Semua aktivitas","All activities"],
["Menjemput penumpang","Picking up passengers"],
["Menurunkan penumpang","Dropping off passengers"],
["Menunggu penumpang","Waiting for passengers"],
["Semua zona","All zones"],
["SIMULASI ANTARMUKA / CONTOH SINTETIS","INTERFACE SIMULATION / SYNTHETIC EXAMPLE"],
["Angka di bawah berasal dari delapan contoh data, bukan kondisi Fatmawati.","The figures below come from eight sample records, not actual Fatmawati conditions."],
["# kejadian pada sumber terpilih","# events in the selected source"],
["Durasi berhenti rata-rata","Average stop duration"],
["Hanya dari durasi yang tercatat","Only from recorded durations"],
["Lewati ambang analitis","Above analytical threshold"],
["Durasi > # detik, bukan pelanggaran","Duration > # seconds, not a violation"],
["Laporan akses pejalan terhalang","Blocked pedestrian access reports"],
["# belum diperiksa","# not yet checked"],
["PERILAKU KENDARAAN","VEHICLE BEHAVIOUR"],
["Aktivitas yang tercatat","Recorded activities"],
["Buka observasi","Open observation"],
["Periode pengamatan tidak selalu sama. Gunakan Diagnosis Hambatan untuk membandingkan kejadian per jam berdasarkan interval.","Observation periods are not always equal. Use Obstacle Diagnosis to compare events per hour by interval."],
["DAMPAK YANG DILAPORKAN","REPORTED IMPACT"],
["Indikator hambatan","Obstruction indicators"],
["Jalur pejalan terhalang","Pedestrian path blocked"],
["# dilaporkan","# reported"],
["# tidak diketahui","# unknown"],
["Lajur kendaraan terhalang","Vehicle lane blocked"],
["Antrean terbentuk","Queue formed"],
["tidak diketahui","unknown"],
["tidak boleh dihitung sebagai bukti tidak terjadi hambatan. Ini adalah laporan pengamat, belum pembuktian kausal.","must not be counted as evidence that no obstruction occurred. These are observer reports, not causal proof."],
["DI MANA PERLU DIPERIKSA","WHERE TO CHECK"],
["Zona kejadian kendaraan","Vehicle event zones"],
["Peringkat ini menunjukkan jumlah catatan terpilih, bukan tingkat kemacetan. Untuk perbandingan intensitas antarzona, gunakan interval observasi dengan durasi jelas.","This ranking shows the number of selected records, not congestion level. To compare intensity between zones, use observation intervals with a clear duration."],
["Buka peta","Open map"],
["ZONA #","ZONE #"],
["kejadian tercatat","recorded events"],
["# menunggu / # melebihi ambang / # laporan hambatan","# waiting / # over threshold / # obstruction reports"],
["DARI GEJALA KE INTERVENSI","FROM SYMPTOM TO INTERVENTION"],
["Opsi penyelesaian yang perlu diuji","Solution options to test"],
["Tindakan berikut berasal dari aturan penapisan transparan, bukan keputusan otomatis.","The following actions come from transparent screening rules, not automatic decisions."],
["Uji aturan durasi dan lokasi berhenti","Test stop duration and location rules"],
["# laporan menunggu dan # durasi di atas ambang analitis # detik.","# waiting reports and # durations above the analytical threshold of # seconds."],
["Periksa durasi dan titik berhenti, lalu bandingkan A# dengan A# melalui simulasi.","Check durations and stopping points, then compare A# with A# through simulation."],
["Periksa kapasitas dan penempatan area jemput","Check pickup area capacity and placement"],
["Zona B memiliki # kejadian pada filter ini.","Zone B has # events in this filter."],
["Zona A memiliki # kejadian pada filter ini.","Zone A has # events in this filter."],
["Zona C memiliki # kejadian pada filter ini.","Zone C has # events in this filter."],
["Ukur kapasitas area jemput dan akses sebelum menguji pemanfaatan fasilitas pada A#.","Measure pickup area capacity and access before testing facility use in A#."],
["Periksa bukti interval","Check interval evidence"],
["Uji A# / A# / A#","Test A# / A# / A#"],
["Tinjau akses & keputusan","Review access & decision"],
["KETERTELUSURAN SUMBER","SOURCE TRACEABILITY"],
["Jejak kejadian kendaraan","Vehicle event trail"],
["Waktu, zona, aktivitas, dan durasi. Tidak mencatat pelat nomor atau identitas pengemudi.","Time, zone, activity and duration. No license plates or driver identity are recorded."],
["Jenis","Type"],
["Kendaraan","Vehicle"],
["Durasi","Duration"],
["Sumber","Source"],
["Turun","Drop-off"],
["Sintetis","Synthetic"],
["Jemput","Pickup"],
["Menunggu","Waiting"],
["Batas interpretasi:","Interpretation limits:"],
["SIMPUL mengkaji aktivitas berhenti kendaraan dan keterbatasan ruang penjemputan. Pencarian kejadian tidak membuktikan pelanggaran atau identitas kendaraan. Simulasi A#/A#/A# belum terkalibrasi untuk Fatmawati.","SIMPUL examines vehicle stopping activity and limited pickup space. Searching events does not prove violations or vehicle identity. The A#/A#/A# simulation is not yet calibrated for Fatmawati."],
["Alur penyebab dan keputusan","Cause and decision flow"],
["Filter catatan kendaraan","Vehicle record filter"],
["Indikator kejadian","Event indicators"],
["PROPOSAL / DESAIN SISTEM","PROPOSAL / SYSTEM DESIGN"],
["Cara Kerja SIMPUL","How SIMPUL Works"],
["Penjelasan fungsi, input, pemrosesan, output, tanggung jawab pengguna dan bukti verifikasi sesuai proposal iSeeDesignITB.","An explanation of functions, inputs, processing, outputs, user responsibilities and verification evidence according to the iSeeDesignITB proposal."],
["SI BRIDGES INDONESIA # / FATMAWATI, JAKARTA SELATAN","SI BRIDGES INDONESIA # / FATMAWATI, SOUTH JAKARTA"],
["SATU MASALAH, SATU LOKASI","ONE PROBLEM, ONE LOCATION"],
["Bagaimana mengurangi hambatan akibat aktivitas penjemputan tanpa memperburuk akses transportasi massal?","How can obstructions from pickup activity be reduced without worsening access to mass transit?"],
["SIMPUL adalah alat bantu evaluasi pengaturan penjemputan. Sistem tidak menggantikan kewenangan pengelola jalan atau membuktikan manfaat intervensi sebelum divalidasi di lapangan.","SIMPUL is a tool for evaluating pickup arrangements. It does not replace road authorities or prove an intervention's benefit before field validation."],
["Mulai observasi","Start observation"],
["Bandingkan skenario","Compare scenarios"],
["Alur end-to-end berdasarkan proposal","End-to-end flow based on the proposal"],
["Empat modul inti","Four core modules"],
["Masukan","Input"],
["Lokasi, waktu, jenis kendaraan, durasi berhenti, volume dan antrean","Location, time, vehicle type, stop duration, volume and queue"],
["Pemrosesan","Processing"],
["Surveyor mencatat kejadian manual dari HP; pengamatan dipisahkan menurut sesi dan zona.","Surveyors record events manually from a phone; observations are separated by session and zone."],
["Keluaran","Output"],
["Dataset kejadian berstempel waktu dan sumber data.","A timestamped event dataset with data sources."],
["Dapat dicoba dalam aplikasi","Can be tried in the app"],
["Buka modul","Open module"],
["Analisis SI","AI analysis"],
["Data observasi terstruktur dan catatan anonim","Structured observation data and anonymous notes"],
["Statistik deskriptif dibentuk secara deterministik; Gemini opsional menginterpretasikan agregat.","Descriptive statistics are computed deterministically; Gemini optionally interprets the aggregates."],
["Pola kejadian, anomali, ringkasan dan item yang perlu ditinjau.","Event patterns, anomalies, summaries and items to review."],
["Statistik berfungsi; Gemini memerlukan API key","Statistics work; Gemini needs an API key"],
["Volume, geometri, lokasi akses, durasi berhenti, konfigurasi skenario","Volume, geometry, access locations, stop duration, scenario configuration"],
["Bandingkan A# kondisi eksisting, A# area jemput, A# aturan berhenti dengan permintaan setara.","Compare A# existing condition, A# pickup area and A# stopping rules with equal demand."],
["Tundaan, antrean dan indikator akses; setiap hasil menyatakan asal model.","Delay, queue and access indicators; every result states its model origin."],
["Sintetis heuristik; SUMO nyata opsional pada jaringan sintetis","Heuristic synthetic; real SUMO optional on a synthetic network"],
["Hasil skenario, asumsi, dan bukti observasi","Scenario results, assumptions and observation evidence"],
["Pengelola meninjau trade-off kendaraan dan pejalan kaki sebelum keputusan lapangan.","Managers review vehicle and pedestrian trade-offs before field decisions."],
["Rekomendasi, ekspor laporan dan catatan keterbatasan.","Recommendations, report export and limitation notes."],
["Ekspor data berfungsi; evaluasi lapangan belum dilakukan","Data export works; field evaluation not yet done"],
["Skenario perubahan","Change scenarios"],
["Alternatif dari halaman # proposal, bukan desain jalan final.","Alternatives from page # of the proposal, not a final road design."],
["Baseline sebelum intervensi. Harus dikalibrasi terhadap hasil observasi.","Baseline before intervention. Must be calibrated against observation results."],
["Area penjemputan","Pickup area"],
["Menguji pemanfaatan fasilitas penjemputan yang telah tersedia.","Tests use of existing pickup facilities."],
["Aturan berhenti","Stopping rules"],
["Menguji perubahan durasi dan lokasi kendaraan berhenti.","Tests changes to vehicle stop duration and location."],
["Buka pengaturan A# / A# / A#","Open A# / A# / A# settings"],
["Asal data dan status hasil","Data origin and result status"],
["Transparansi dari input hingga rekomendasi.","Transparency from input to recommendation."],
["Data sintetis","Synthetic data"],
["# kejadian awal: hanya untuk menguji antarmuka dan alur perangkat lunak.","# seed events: only for testing the interface and software flow."],
["Observasi manual","Manual observation"],
["# kejadian yang dimasukkan melalui aplikasi; belum otomatis tervalidasi.","# events entered through the app; not automatically validated."],
["Data publik/API","Public data/API"],
["OSM, cuaca, dan data kontekstual dilabeli sumbernya; bukan hitungan kendaraan lapangan.","OSM, weather and contextual data are labelled with their source; they are not field vehicle counts."],
["Heuristik adalah ilustrasi. Backend SUMO menjalankan jaringan sintetis, bukan model Fatmawati terkalibrasi.","The heuristic is an illustration. The SUMO backend runs a synthetic network, not a calibrated Fatmawati model."],
["Target spesifikasi dan bukti evaluasi","Specification targets and evaluation evidence"],
["Dari proposal, halaman #–#","From the proposal, pages #–#"],
["Kode","Code"],
["Yang dievaluasi","Evaluated item"],
["Status dan metode verifikasi","Status and verification method"],
["F#-score pengenalan kejadian","Event recognition F#-score"],
["Target proposal; butuh anotasi manusia","Proposal target; needs human annotation"],
["Galat estimasi volume","Volume estimation error"],
["Target proposal; butuh sesi validasi terpisah","Proposal target; needs a separate validation session"],
["Skenario yang dibandingkan","Compared scenarios"],
["Wajib memakai permintaan dan seed yang sebanding","Must use comparable demand and seed"],
["Akses pejalan kaki","Pedestrian access"],
["Evaluasi eksplisit","Explicit evaluation"],
["Detour dan keselamatan wajib diperiksa","Detours and safety must be checked"],
["Provenance keputusan","Decision provenance"],
["Log dan status","Log and status"],
["Laporan harus membedakan data dan simulasi","Reports must distinguish data from simulation"],
["UX pilot","Pilot UX"],
["Pengurangan waktu penyusunan laporan","Reduced report preparation time"],
["Target proposal; memerlukan uji pengguna","Proposal target; needs user testing"],
["Angka di atas adalah target penelitian, bukan hasil pengujian yang sudah tercapai.","The figures above are research targets, not achieved test results."],
["Pilot yang realistis","A realistic pilot"],
["# / Siapkan data","# / Prepare data"],
["Rencanakan # sesi observasi, masing-masing #–# menit. Tentukan zona, jam sibuk, izin, dan format catatan terlebih dahulu.","Plan # observation sessions of #–# minutes each. Decide zones, peak hours, permits and the record format first."],
["# / Kalibrasi","# / Calibrate"],
["Pisahkan data kalibrasi dan validasi. Reproduksi volume, antrean, dan pola berhenti pada jaringan Fatmawati yang sudah diverifikasi.","Keep calibration and validation data separate. Reproduce volume, queues and stopping patterns on a verified Fatmawati network."],
["Buka simulasi","Open simulation"],
["# / Uji bersama pengguna","# / Test with users"],
["Minta pengelola meninjau skenario dan akses pejalan kaki. Bandingkan waktu pembuatan laporan manual dengan SIMPUL.","Ask managers to review the scenarios and pedestrian access. Compare manual report preparation time with SIMPUL."],
["Lihat laporan","View reports"],
["Batas MVP:","MVP limits:"],
["aplikasi berfungsi untuk observasi manual, penyajian data, integrasi kontekstual yang terkonfigurasi, demonstrasi skenario, proyeksi bisnis, dan ekspor. Pemrosesan video otomatis, model Fatmawati terkalibrasi, sistem multi-organisasi, serta pengambilan keputusan resmi belum tersedia.","the app works for manual observation, data presentation, configured contextual integrations, scenario demonstration, business projections and export. Automatic video processing, a calibrated Fatmawati model, a multi-organisation system and official decision-making are not yet available."],
["OPERASI / KERJA LAPANGAN MOBILE","OPERATIONS / MOBILE FIELDWORK"],
["Observasi Lapangan","Field Observation"],
["Catat aktivitas kendaraan secara manual dan terstruktur. Dapat digunakan lewat browser HP tanpa perangkat akuisisi khusus.","Record vehicle activity manually and in a structured way. Works in a phone browser without special acquisition hardware."],
["Ekspor CSV","Export CSV"],
["Tambah kejadian","Add event"],
["Privasi dan asal data:","Privacy and data origin:"],
["tidak memerlukan foto, wajah, atau pelat nomor. Sumber","no photos, faces or license plates are needed. The"],
["dan","and"],
["observasi manual","manual observation"],
["ditandai secara terpisah. Data browser disimpan secara lokal dan tidak otomatis terkirim ke server.","sources are marked separately. Browser data is stored locally and is not sent to a server automatically."],
["Sinkronisasi server lokal","Local server sync"],
["Kirim hanya observasi manual ke SQLite melalui REST API.","Send only manual observations to SQLite through the REST API."],
["Kirim ke SQLite","Send to SQLite"],
["Ambil dari SQLite","Fetch from SQLite"],
["Perlu backend FastAPI aktif. Data data ilustratif tidak dikirim. Database demo ini belum memiliki autentikasi organisasi, sehingga jangan dipakai untuk data sensitif atau jaringan publik.","Requires a running FastAPI backend. Illustrative data is not sent. This demo database has no organisation authentication, so do not use it for sensitive data or public networks."],
["PROYEK SINTETIS","SYNTHETIC PROJECT"],
["Total kejadian","Total events"],
["# pencatatan manual","# manual records"],
["Rata-rata dwell time","Average dwell time"],
["Hasil agregasi kejadian tercatat","Aggregated from recorded events"],
["Zona teramati","Observed zones"],
["Zona dalam rekaman demo / manual","Zones in demo / manual records"],
["Sesi observasi","Observation session"],
["Kelola sesi dan gunakan panel pencatatan untuk kerja lapangan.","Manage sessions and use the capture panel for fieldwork."],
["BELUM ADA SESI","NO SESSION YET"],
["Lokasi studi","Study location"],
["Zona observasi aktif","Active observation zone"],
["Zona A – akses utama","Zone A – main access"],
["Zona B – area tunggu","Zone B – waiting area"],
["Zona C – koridor terdekat","Zone C – nearest corridor"],
["Periode pencatatan","Recording period"],
["Jam sibuk (ditetapkan pengamat)","Peak hours (set by observer)"],
["Luar jam sibuk (ditetapkan pengamat)","Off-peak (set by observer)"],
["Belum ada sesi aktif","No active session"],
["Tekan Mulai sesi untuk membuat rekaman baru yang terpisah dari data sintetis.","Press Start session to create a new record separate from synthetic data."],
["Mulai sesi","Start session"],
["Akhiri sesi","End session"],
["Pencatatan Cepat","Quick Capture"],
["Catat jenis aktivitas dengan satu langkah sederhana.","Record the activity type in one simple step."],
["Pilih aktivitas untuk membuka input durasi, kategori kendaraan, dan zona. Informasi yang disimpan akan masuk ke tabel kejadian di bawah.","Choose an activity to open duration, vehicle category and zone inputs. Saved information goes into the event table below."],
["Rekaman manual","Manual records"],
["Rekaman sintetis","Synthetic records"],
["Log kejadian","Event log"],
["Semua kejadian yang tersimpan pada browser saat ini.","All events stored in this browser."],
["Hapus data ilustratif","Delete illustrative data"],
["Waktu (WIB)","Time (WIB)"],
["SINTETIS","SYNTHETIC"],
["Pencatatan di aplikasi bukan pengganti validasi lapangan dan izin observasi. F#-score serta galat volume merupakan target proposal yang belum diuji.","Recording in the app does not replace field validation and observation permits. The F#-score and volume error are untested proposal targets."],
["Hapus kejadian","Delete event"],
["OPERASI PILOT / PENGUMPULAN DATA","PILOT OPERATIONS / DATA COLLECTION"],
["Rencana Survei & Cakupan","Survey Plan & Coverage"],
["Pastikan # sesi observasi yang direncanakan benar-benar mencakup zona dan periode yang diperlukan sebelum kalibrasi.","Make sure the # planned observation sessions actually cover the required zones and periods before calibration."],
["Ekspor matriks","Export matrix"],
["Mulai pencatatan","Start recording"],
["SI BRIDGES / KERJA LAPANGAN BERBASIS BUKTI","SI BRIDGES / EVIDENCE-FIRST FIELDWORK"],
["Pengamatan yang terencana menghasilkan perbandingan yang lebih dapat diuji.","Planned observations produce more testable comparisons."],
["Proposal merencanakan # sesi, masing-masing #–# menit. Distribusi # zona × # periode × # pengulangan di bawah adalah","The proposal plans # sessions of #–# minutes each. The distribution of # zones × # periods × # repetitions below is a"],
["asumsi rencana kerja yang dapat disesuaikan","work-plan assumption that can be adjusted"],
[", bukan ketentuan proposal.",", not a proposal requirement."],
["CAKUPAN YANG DITINJAU INTERNAL","INTERNALLY REVIEWED COVERAGE"],
["#% slot terpenuhi","#% slots filled"],
["Status validasi:","Validation status:"],
["peninjauan sesi di halaman ini adalah pemeriksaan internal pengguna aplikasi, bukan validasi oleh otoritas transportasi. Kelengkapan sesi juga tidak membuktikan bahwa model SUMO sudah terkalibrasi.","session review on this page is an internal check by app users, not validation by a transport authority. Session completeness also does not prove the SUMO model is calibrated."],
["Sesi memenuhi kriteria","Sessions meeting criteria"],
["Dari # slot rencana","Out of # planned slots"],
["Perlu pemeriksaan","Needs checking"],
["Sesi manual belum dapat dihitung","Manual sessions cannot be counted yet"],
["Interval baseline","Baseline intervals"],
["Pengukuran manual per interval","Manual measurement per interval"],
["Kesiapan survei","Survey readiness"],
["Belum lengkap","Incomplete"],
["Kalibrasi SUMO tetap diperlukan","SUMO calibration is still required"],
["Matriks cakupan studi","Study coverage matrix"],
["Setiap sel memerlukan sesi selesai, durasi sesuai, serta review internal.","Each cell needs a completed session, a valid duration and an internal review."],
["Periode","Period"],
["Diterima","Accepted"],
["Jam sibuk","Peak hours"],
["Luar jam sibuk","Off-peak"],
["Sesi lebih dari target pada satu sel tidak dapat menggantikan sesi yang masih kurang di zona/periode lain. Data sintetis tidak dihitung.","Extra sessions in one cell cannot replace missing sessions in another zone/period. Synthetic data is not counted."],
["Konfigurasi protokol","Protocol configuration"],
["Ubah replikasi dan durasi sebelum pelaksanaan survei.","Change replication and duration before running the survey."],
["ASUMSI RENCANA","PLAN ASSUMPTIONS"],
["Pengulangan per kombinasi zona–periode","Repetitions per zone–period combination"],
["Durasi minimal (menit)","Minimum duration (minutes)"],
["Durasi maksimal (menit)","Maximum duration (minutes)"],
["Simpan protokol","Save protocol"],
["Hal yang belum terpenuhi","Unmet items"],
["Belum ada sesi manual yang memenuhi protokol dan ditinjau internal.","No manual session meets the protocol and has been internally reviewed yet."],
["# slot observasi masih belum terpenuhi.","# observation slots are still unfilled."],
["Belum ada interval baseline manual untuk kalibrasi lalu lintas.","No manual baseline interval for traffic calibration yet."],
["Daftar sesi & pemeriksaan","Session list & checks"],
["Hanya sesi manual yang dapat ditinjau dan dihitung sebagai cakupan.","Only manual sessions can be reviewed and counted as coverage."],
["# SESI MANUAL","# MANUAL SESSIONS"],
["Belum ada sesi manual","No manual sessions yet"],
["Mulai sesi melalui halaman Observasi. Sesi demo tidak dihitung.","Start a session from the Observation page. Demo sessions are not counted."],
["OPERASI / MANUSIA DALAM PROSES","OPERATIONS / HUMAN-IN-THE-LOOP"],
["Tindak Lanjut Hambatan","Obstacle Follow-up"],
["Tindak lanjuti laporan akses pejalan kaki atau hambatan lajur, dengan penanggung jawab dan jejak status.","Follow up pedestrian access or lane obstruction reports, with an owner and a status trail."],
["Ekspor daftar","Export list"],
["Buat tindak lanjut","Create follow-up"],
["RESPONS OPERASIONAL / TANPA PENINDAKAN OTOMATIS","OPERATIONAL RESPONSE / NO AUTOMATED ENFORCEMENT"],
["Dari temuan prioritas menuju langkah pemeriksaan yang tercatat.","From priority findings to recorded inspection steps."],
["P# menunjukkan hambatan akses pejalan kaki dan P# hambatan lajur atau antrean yang dilaporkan.","P# indicates a pedestrian access obstruction and P# a reported lane obstruction or queue."],
["Prioritas bukan kesimpulan hukum atau instruksi penindakan.","Priority is not a legal conclusion or an enforcement instruction."],
["ANTREAN TINDAK LANJUT","FOLLOW-UP QUEUE"],
["# melewati batas waktu internal","# past the internal deadline"],
["Penggunaan yang bertanggung jawab:","Responsible use:"],
["kasus dibuat hanya dari catatan manual P#/P#. Tinjauan dan status pada halaman ini adalah catatan operasional internal, bukan laporan kepolisian resmi, bukti pelanggaran, atau alarm keselamatan real-time.","cases are created only from manual P#/P# records. Reviews and statuses on this page are internal operational notes, not official police reports, evidence of violations or real-time safety alarms."],
["Temuan P#/P#","P#/P# findings"],
["Manual dan dapat ditinjau","Manual and reviewable"],
["Belum dialokasikan","Not yet assigned"],
["Belum memiliki kasus tindak lanjut","No follow-up case yet"],
["Dalam penanganan","In progress"],
["Termasuk kasus menunggu penugasan","Includes cases awaiting assignment"],
["Selesai / ditutup","Done / closed"],
["Memerlukan dasar penutupan","Requires a closure basis"],
["Kasus tindak lanjut","Follow-up cases"],
["Berdasarkan pencatatan manual dengan status yang dapat diaudit.","Based on manual records with auditable status."],
["Belum ada tindak lanjut","No follow-up yet"],
["Buat catatan dari temuan manual P#/P# setelah pemeriksaan awal.","Create a record from manual P#/P# findings after the initial check."],
["Temuan yang menunggu tindak lanjut","Findings awaiting follow-up"],
["Prioritas dihitung secara deterministik dari indikator dampak yang dicatat pengamat.","Priority is computed deterministically from impact indicators recorded by observers."],
["Tidak ada kejadian P#/P# manual","No manual P#/P# events"],
["Pencatatan demo dan kejadian tanpa dampak tidak masuk antrean tindak lanjut.","Demo records and events without impact do not enter the follow-up queue."],
["Batas operasional","Operational limits"],
["Modul ini belum mendukung push notification, dispatch petugas, integrasi kepolisian, maupun pembuktian hukum. Tindakan nyata memerlukan pemeriksaan dan kewenangan institusi terkait. Semua data tersimpan pada browser pengguna sampai diekspor.","This module does not yet support push notifications, officer dispatch, police integration or legal proof. Real action requires inspection and the authority of the relevant institution. All data stays in the user's browser until exported."],
["OPERASI / OBSERVABILITAS DATA","OPERATIONS / DATA OBSERVABILITY"],
["Monitoring & Log Data","Monitoring & Data Log"],
["Pantau aktivitas lapangan, audit perubahan, kesegaran data, dan sinkronisasi server dari satu halaman.","Monitor field activity, change audits, data freshness and server sync from one page."],
["Segarkan server","Refresh server"],
["Ekspor log","Export log"],
["OPERASI LAPANGAN / OBSERVABILITAS","FIELD OPERATIONS / OBSERVABILITY"],
["Semua kejadian tercatat.","Every event recorded."],
["Setiap sumber dapat ditelusuri.","Every source traceable."],
["Grafik dan log lokal bekerja offline. Data manual dapat disinkronkan ke SQLite, kemudian diproyeksikan ke InfluxDB untuk monitoring Grafana.","Charts and local logs work offline. Manual data can be synced to SQLite, then projected to InfluxDB for Grafana monitoring."],
["Catat kejadian","Record event"],
["● LOKAL","● LOCAL"],
["Observasi terpilih","Selected observations"],
["Status backend","Backend status"],
["Offline / API belum aktif","Offline / API not active"],
["Filter data","Data filter"],
["Semua sumber","All sources"],
["Data sintetis saja","Synthetic data only"],
["Semua waktu","All time"],
["# jam","# hours"],
["# hari","# days"],
["Reset filter","Reset filters"],
["Kejadian dalam filter","Events in filter"],
["# manual - # sintetis","# manual - # synthetic"],
["Rata-rata durasi","Average duration"],
["Berdasarkan rekaman tersaring","Based on filtered records"],
["Tidak ada sesi aktif","No active session"],
["Pencatatan terakhir","Latest record"],
["VOLUME AKTIVITAS","ACTIVITY VOLUME"],
["Tren kejadian tercatat","Recorded event trend"],
["Jumlah kejadian per jam dalam periode dan zona yang dipilih.","Number of events per hour in the selected period and zone."],
["# interval","# intervals"],
["Manual lapangan","Field manual"],
["KUALITAS DATA","DATA QUALITY"],
["Kondisi pengamatan","Observation conditions"],
["Pemeriksaan administratif, bukan pengukuran lalu lintas.","Administrative checks, not traffic measurements."],
["Mode pencatatan","Recording mode"],
["Siap mencatat","Ready to record"],
["Segar terakhir","Last refreshed"],
["Belum ada observasi lapangan","No field observations yet"],
["Data sintetis tersedia untuk menguji antarmuka. Mulai sesi nyata untuk membuat data yang dapat dievaluasi.","Synthetic data is available to test the interface. Start a real session to create data that can be evaluated."],
["BUKU BESAR KEJADIAN","EVENT LEDGER"],
["Log observasi","Observation log"],
["Hanya kejadian yang tersimpan; tidak menampilkan identitas individu.","Only stored events; no individual identities are shown."],
["# baris","# rows"],
["Kejadian","Event"],
["JEJAK AUDIT","AUDIT TRAIL"],
["Aktivitas workspace","Workspace activity"],
["Log aktivitas lokal pada perangkat ini.","Local activity log on this device."],
["Belum ada aktivitas pengguna yang dicatat pada perangkat ini.","No user activity has been recorded on this device yet."],
["INTEGRASI MONITORING","MONITORING INTEGRATION"],
["Dari HP ke monitoring multi-sesi","From phone to multi-session monitoring"],
["Observasi manual dicatat di HP. Backend menyimpan data utama di SQLite dan mengirim metrik ke InfluxDB melalui antrean tahan-gagal. Grafana menampilkan deret waktu dari data manual yang benar-benar tersinkronisasi. Tidak ada streaming kamera ataupun survei otomatis.","Manual observations are recorded on a phone. The backend stores primary data in SQLite and sends metrics to InfluxDB through a fault-tolerant queue. Grafana shows time series from manual data that has actually synced. There is no camera streaming or automatic survey."],
["Sinkronkan manual","Sync manually"],
["Periksa status server","Check server status"],
["Opsional; memerlukan backend aktif","Optional; needs a running backend"],
["Baru: data interval untuk diagnosis","New: interval data for diagnosis"],
["Selain log peristiwa, catat volume lalu lintas, antrean dan akses pejalan kaki melalui modul Diagnosis Hambatan. Rekaman interval manual disimpan di SQLite dan dapat diteruskan ke InfluxDB sebagai measurement","Besides the event log, record traffic volume, queues and pedestrian access in the Obstacle Diagnosis module. Manual interval records are stored in SQLite and can be forwarded to InfluxDB as the measurement"],
["dengan dashboard Grafana terpisah.","with a separate Grafana dashboard."],
["Buka Diagnosis Hambatan","Open Obstacle Diagnosis"],
["TIME-SERIES STACK / OPSIONAL","TIME-SERIES STACK / OPTIONAL"],
["Backend berusaha mengirim observasi yang belum terkirim. Jika koneksi gagal, data tetap aman di antrean SQLite.","The backend tries to send unsent observations. If the connection fails, data stays safe in the SQLite queue."],
["# hari retensi konfigurasi Docker","# days retention in the Docker configuration"],
["Workspace monitoring di laptop","Monitoring workspace on the laptop"],
["Buka layanan lokal untuk melihat dashboard dan data deret waktu. Status pengiriman ditampilkan dari backend.","Open the local services to see dashboards and time-series data. Delivery status comes from the backend."],
["Buka Grafana ↗","Open Grafana ↗"],
["Buka InfluxDB ↗","Open InfluxDB ↗"],
["Belum diperiksa","Not checked yet"],
["Status diperiksa melalui tombol koneksi InfluxDB","Status is checked with the InfluxDB connection button"],
["# event + # interval tertunda","# events + # intervals pending"],
["Event terkirim: # / interval terkirim: #","Events sent: # / intervals sent: #"],
["Dashboard layanan lokal","Local service dashboard"],
["Buka Grafana di laptop. Ketersediaan layanan dan autentikasi diperiksa pada halaman Grafana.","Open Grafana on the laptop. Service availability and authentication are checked on the Grafana page."],
["Sinkronisasi otomatis tiap # detik saat halaman ini terbuka","Auto-sync every # seconds while this page is open"],
["Coba kirim ulang outbox","Retry sending the outbox"],
["Periksa koneksi InfluxDB","Check InfluxDB connection"],
["Status sukses berarti InfluxDB menerima data, bukan bahwa observasi telah divalidasi. Sinkronisasi otomatis dimatikan secara default. Data sintetis tidak dikirim.","A success status means InfluxDB received the data, not that the observations are validated. Auto-sync is off by default. Synthetic data is not sent."],
["Integritas data:","Data integrity:"],
["Data sintetis tidak dikirim sebagai observasi riil. Semua angka adalah rekaman input atau agregasi, bukan estimasi dampak di lapangan. Endpoint monitoring tidak boleh diekspos secara publik sebelum autentikasi diterapkan.","Synthetic data is not sent as real observations. All figures are input records or aggregates, not estimates of field impact. Monitoring endpoints must not be exposed publicly before authentication is in place."],
["Grafik jumlah kejadian per # interval. Hijau untuk manual, biru untuk data sintetis.","Chart of events per # interval. Green for manual, blue for synthetic data."],
["OPERASI / RUANG TINJAUAN","OPERATIONS / REVIEW WORKSPACE"],
["Klasifikasi & Tinjauan Lalu Lintas","Traffic Classification & Review"],
["Kategori observasi yang konsisten untuk petugas lapangan, pengelola transit, kepolisian, dan Dishub. Fitur ini membantu pemilahan kasus, bukan penerbitan tilang.","Consistent observation categories for field staff, transit managers, police and the transport agency (Dishub). This feature helps triage cases; it does not issue tickets."],
["CSV untuk tinjauan","CSV for review"],
["Bukti JSON","Evidence JSON"],
["TINJAUAN OPERASIONAL / SIMPUL v#","OPERATIONAL REVIEW / SIMPUL v#"],
["Dari kejadian tercatat menuju","From recorded events to"],
["prioritas operasional yang jelas.","clear operational priorities."],
["Klasifikasi memisahkan aktivitas, hambatan lalu lintas, kondisi rambu, dan keputusan pemeriksa. Bukti yang tidak diketahui tetap berlabel","Classification separates activity, traffic obstruction, sign conditions and reviewer decisions. Unknown evidence stays labelled"],
["belum diperiksa","not yet checked"],
["# / Prioritas operasional","# / Operational priority"],
["# / Tinjauan manusia","# / Human review"],
["# / Ekspor tersaring","# / Filtered export"],
["STATUS DATASET","DATASET STATUS"],
["kejadian manual - # data ilustratif","manual events - # illustrative records"],
["# / # catatan sudah ditinjau secara internal","# / # records internally reviewed"],
["Penting untuk kepolisian / Dishub:","Important for police / Dishub:"],
["prioritas P#–P# adalah skor operasional berbasis kondisi yang dicatat, bukan tingkatan pelanggaran hukum. Larangan berhenti dan larangan parkir tidak boleh disamakan. Tidak ada pengenalan wajah, pelat nomor, atau pengiriman otomatis kepada aparat.","P#–P# priorities are operational scores based on recorded conditions, not levels of legal violation. No-stopping and no-parking rules must not be treated as the same. There is no face or license plate recognition and nothing is sent automatically to officers."],
["LAB KLASIFIKASI / BERBASIS ATURAN","CLASSIFIER LAB / RULE-BASED"],
["Uji prioritas sebuah situasi","Test the priority of a situation"],
["Masukkan kondisi ilustratif untuk melihat alasan prioritas operasional. Percobaan ini tidak disimpan sebagai observasi lapangan.","Enter illustrative conditions to see the reasoning behind the operational priority. This trial is not saved as a field observation."],
["Durasi (detik)","Duration (seconds)"],
["Akses pejalan kaki terhalang","Pedestrian access blocked"],
["Teramati","Observed"],
["Tidak teramati","Not observed"],
["Lajur terhalang","Lane blocked"],
["Antrean teramati","Queue observed"],
["Analisis prioritas","Analyse priority"],
["Hasil dan penjelasan akan tampil di sini.","Results and explanation will appear here."],
["Aturan deterministik P#–P#. Kesimpulan hukum: belum ditentukan.","Deterministic P#–P# rules. Legal conclusion: not determined."],
["DATA LAPANGAN","FIELD DATA"],
["Rekaman manual, tidak termasuk demo","Manual records, excluding demo"],
["AKSES PEJALAN KAKI / P#","PEDESTRIAN ACCESS / P#"],
["Laporan hambatan akses yang perlu dicek","Access obstruction reports to check"],
["PERLU TINJAUAN ATURAN","NEEDS RULE REVIEW"],
["Rambu tercatat, bukan putusan hukum","Signs recorded, not a legal ruling"],
["MENUNGGU TINJAUAN","AWAITING REVIEW"],
["Belum memperoleh catatan pemeriksa","No reviewer note yet"],
["Taksonomi aktivitas","Activity taxonomy"],
["Satu kejadian bisa memiliki beberapa dampak, tetapi hanya satu jenis aktivitas.","One event can have several impacts but only one activity type."],
["Jemput / turun / menunggu","Pickup / drop-off / waiting"],
["Dampak","Impact"],
["Lajur / akses pejalan kaki / antrean","Lane / pedestrian access / queue"],
["Konteks aturan","Rule context"],
["Rambu / area / belum diperiksa","Sign / area / not checked"],
["Status tinjauan","Review status"],
["Belum ditinjau / perlu bukti / ditutup","Not reviewed / needs evidence / closed"],
["Prioritas dihitung secara deterministik dari dampak yang","Priority is computed deterministically from impacts that are"],
["dilaporkan","reported"],
[". P# akses pejalan kaki, P# hambatan lajur/antrean, P# menunggu ≥# detik, P# lainnya. Batas # detik merupakan parameter penyaringan internal, bukan batas hukum.",". P# pedestrian access, P# lane obstruction/queue, P# waiting ≥# seconds, P# other. The # second limit is an internal screening parameter, not a legal limit."],
["Distribusi berdasarkan zona","Distribution by zone"],
["Hanya rekaman manual; gunakan filter untuk menelusuri kejadian individual.","Manual records only; use the filters to trace individual events."],
["Sintetis tidak dihitung","Synthetic not counted"],
["Antrean tinjauan peristiwa","Event review queue"],
["Saring menurut tingkat perhatian, jenis sumber, zona, dan status pemeriksaan.","Filter by attention level, source type, zone and review status."],
["# CATATAN","# RECORDS"],
["Prioritas","Priority"],
["Semua prioritas","All priorities"],
["P# / Periksa keselamatan","P# / Check safety"],
["P# / Tinjau hambatan","P# / Review obstruction"],
["P# / Observasi berulang","P# / Repeat observation"],
["P# / Pemantauan rutin","P# / Routine monitoring"],
["Tinjauan","Review"],
["Semua status","All statuses"],
["Belum ditinjau","Not reviewed"],
["Bukti tambahan diperlukan","More evidence needed"],
["Konteks telah ditinjau","Context reviewed"],
["Perlu pemeriksaan lapangan","Needs field inspection"],
["Ditutup (catatan internal)","Closed (internal note)"],
["Waktu / Zona","Time / Zone"],
["Dampak teramati","Observed impact"],
["# s / Mobil","# s / Car"],
["Belum ada konfirmasi","No confirmation yet"],
["Pemantauan rutin","Routine monitoring"],
["Rambu / fungsi area belum diperiksa","Sign / area function not checked"],
["Belum dipastikan","Not confirmed"],
["Contoh saja","Example only"],
["# s / Motor","# s / Motorcycle"],
["Review disimpan secara lokal sebagai catatan internal. Ekspor untuk tinjauan resmi hanya memuat observasi manual dan tidak menyertakan catatan bebas atau data identitas individu.","Reviews are stored locally as internal notes. Exports for official review contain only manual observations and exclude free-text notes and individual identity data."],
["SERAH TERIMA / KONTROL KEBIJAKAN","HANDOFF / POLICY CONTROL"],
["Siapa yang dapat menggunakan data ini?","Who can use this data?"],
["Petugas survei:","Survey staff:"],
["memasukkan kejadian dan kondisi yang teramati.","enter observed events and conditions."],
["Pengelola MRT / Dishub:","MRT managers / Dishub:"],
["memeriksa hambatan operasional, kapasitas fasilitas, dan kebutuhan pengaturan.","check operational obstructions, facility capacity and arrangement needs."],
["Kepolisian:","Police:"],
["dapat menerima ringkasan yang telah diperiksa dan menilai dugaan masalah sesuai kewenangan, dengan verifikasi independen.","can receive reviewed summaries and assess suspected issues within their authority, with independent verification."],
["TANPA PENINDAKAN OTOMATIS","NO AUTOMATED ENFORCEMENT"],
["Tanpa pengenalan individu / tanpa keputusan pelanggaran otomatis / tanpa integrasi langsung ke sistem polisi","No individual recognition / no automatic violation decisions / no direct integration with police systems"],
["KONTEKS EKSTERNAL / HANYA BACA","EXTERNAL CONTEXT / READ-ONLY"],
["Konteks Publik & OpenOSINT","Public Context & OpenOSINT"],
["Pencarian berita publik yang menyebut lokasi di sekitar area studi. Untuk konteks perencanaan, bukan penetapan pelanggaran.","Search of public news mentioning locations around the study area. For planning context, not for determining violations."],
["Periksa adapter","Check adapter"],
["Pilih titik studi","Choose study point"],
["Sinyal publik, terpisah jelas dari bukti lapangan.","Public signals, clearly separated from field evidence."],
["Membantu petugas memahami pemberitaan area transit sambil mempertahankan perbedaan antara sumber publik, observasi primer, dan keputusan pemeriksa.","Helps staff understand news about the transit area while keeping public sources, primary observations and reviewer decisions distinct."],
["Sumber tertaut","Source linked"],
["Sebutan bergeoreferensi","Geo-referenced mentions"],
["Tanpa pencarian identitas","No identity lookup"],
["BERITA BERREFERENSI","REFERENCED NEWS"],
["Lokasi dalam berita ≠ lokasi kejadian","Location in news ≠ incident location"],
["Batas bukti:","Evidence limits:"],
["lokasi yang disebut berita tidak sama dengan lokasi insiden yang terbukti. Tidak ada penyelidikan individu, pembacaan plat, pembuktian pelanggaran, atau pengiriman otomatis ke kepolisian.","a location mentioned in news is not the same as a proven incident location. There is no individual investigation, plate reading, proof of violation or automatic sending to the police."],
["Kueri berita publik","Public news query"],
["Pilih titik melalui Peta & Data Konteks atau masukkan koordinat yang relevan.","Choose a point via Map & Context Data or enter relevant coordinates."],
["Topik publik","Public topic"],
["Semua (sangat luas)","All (very broad)"],
["Radius konteks","Context radius"],
["Rentang berita","News window"],
["# menit","# minutes"],
["Ambil konteks publik","Fetch public context"],
["Hapus hasil lokal","Clear local results"],
["Pengambilan terjadi di server melalui OpenOSINT (opsional); data tidak dikirim ke mesin SUMO atau algoritma klasifikasi pelanggaran. Karena GDELT memakai feed terbaru, hasil bisa kosong walaupun ada berita lama.","Fetching happens on the server via OpenOSINT (optional); data is not sent to the SUMO engine or any violation classifier. Because GDELT uses the latest feed, results can be empty even when older news exists."],
["Status integrasi","Integration status"],
["OpenOSINT dapat dipasang terpisah dari layanan SIMPUL.","OpenOSINT can be installed separately from the SIMPUL service."],
["Perlu konfigurasi backend","Needs backend configuration"],
["Klik “Periksa adapter” untuk mengecek ketersediaan backend.","Click “Check adapter” to check backend availability."],
["Observasi dan klasifikasi tetap mengandalkan data lapangan.","Observation and classification still rely on field data."],
["OpenOSINT mengambil pemberitaan publik berkoordinat.","OpenOSINT fetches geo-coded public news."],
["Petugas dapat membuka sumber asli untuk verifikasi manual.","Staff can open the original source for manual verification."],
["Keputusan dan status hukum tetap ditentukan oleh pihak berwenang.","Decisions and legal status remain with the authorities."],
["Instalasi opsional:","Optional installation:"],
["dan set","and set"],
["pada backend lokal.","on the local backend."],
["Hasil konteks publik","Public context results"],
["Belum ada permintaan berita yang berhasil.","No successful news request yet."],
["Belum ada hasil konteks","No context results yet"],
["Pilih topik, lokasi, lalu jalankan pencarian berizin. Tidak ada hasil palsu atau sumber sintetis.","Choose a topic and location, then run an authorised search. There are no fake results or synthetic sources."],
["Tata kelola data","Data governance"],
["OpenOSINT digunakan hanya untuk","OpenOSINT is used only for"],
[". Identitas, nomor telepon, surel, kebocoran akun, serta alat pemindaian keamanan tidak tersedia pada antarmuka SIMPUL. Seluruh tautan ditampilkan sebagai informasi publik yang perlu diverifikasi. Provenance: OpenOSINT → GDELT GKG → judul, domain, URL, dan lokasi yang disebut.",". Identities, phone numbers, emails, account leaks and security scanning tools are not available in the SIMPUL interface. All links are shown as public information that needs verification. Provenance: OpenOSINT → GDELT GKG → title, domain, URL and mentioned location."],
["Pilih lokasi pada peta","Choose location on the map"],
["ANALISIS / IDENTIFIKASI HAMBATAN","ANALYSIS / OBSTACLE IDENTIFICATION"],
["Telusuri sumber hambatan kendaraan yang menjemput, menurunkan, dan menunggu penumpang berdasarkan interval observasi.","Trace the sources of obstruction from vehicles picking up, dropping off and waiting for passengers, based on observation intervals."],
["Tambah interval","Add interval"],
["MENGAPA SIMPUL DIBUTUHKAN","WHY SIMPUL IS NEEDED"],
["Titik jemput dapat padat.","Pickup points can get crowded."],
["Akses menuju MRT harus tetap terjaga.","Access to the MRT must stay clear."],
["Periksa hubungan antara aktivitas berhenti, ketersediaan ruang tepi jalan, antrean, dan hambatan akses pejalan kaki sebelum menguji A#, A#, dan A#.","Check the relationship between stopping activity, curb space availability, queues and pedestrian access obstruction before testing A#, A# and A#."],
["Catat pengukuran interval","Record interval measurement"],
["Evaluasi alternatif","Evaluate alternatives"],
["# / MASUKAN","# / INPUT"],
["Kendaraan berhenti","Stopped vehicles"],
["jumlah, durasi, titik kejadian","count, duration, event location"],
["Ruang & antrean","Space & queue"],
["kapasitas zona, antrean maksimum","zone capacity, maximum queue"],
["Akses ke MRT","Access to the MRT"],
["jarak tempuh & hambatan pejalan","walking distance & pedestrian obstruction"],
["Makna angka:","What the figures mean:"],
["baseline di bawah hanya menghitung interval yang dimasukkan manual. Data sintetis delapan kejadian dari versi awal","the baseline below only counts manually entered intervals. The eight synthetic events from the early version are"],
["tidak","not"],
["digunakan dalam statistik lapangan ini. Jumlah berhenti per jam adalah normalisasi durasi pengamatan, bukan pengukuran tundaan kendaraan atau bukti sebab-akibat.","used in these field statistics. Stops per hour are normalised by observation duration; they are not a measurement of vehicle delay or proof of cause and effect."],
["INTERVAL BASELINE","BASELINE INTERVALS"],
["# menit pengamatan","# minutes observed"],
["AKTIVITAS BERHENTI","STOPPING ACTIVITY"],
["kejadian/jam, manual","events/hour, manual"],
["ANTREAN MAKSIMUM","MAXIMUM QUEUE"],
["kendaraan pada interval","vehicles in an interval"],
["AKSES TERHAMBAT","ACCESS OBSTRUCTED"],
["proporsi interval teramati","share of observed intervals"],
["HOTSPOT / DURASI-TERNORMALISASI","HOTSPOT / DURATION-NORMALISED"],
["Perbandingan aktivitas per zona","Activity comparison by zone"],
["Hanya fase sebelum intervensi. Zona dengan durasi observasi berbeda dibandingkan menggunakan kejadian/jam.","Pre-intervention phase only. Zones with different observation durations are compared using events/hour."],
["Belum ada baseline. Input interval lapangan untuk melihat zona yang memerlukan perhatian.","No baseline yet. Enter field intervals to see which zones need attention."],
["MEKANISME / BUKTI LAPANGAN","MECHANISM / FIELD EVIDENCE"],
["Indikator yang perlu ditindaklanjuti","Indicators to follow up"],
["Ambang durasi ditetapkan tim untuk analisis, bukan regulasi.","The duration threshold is set by the team for analysis, not regulation."],
["Belum ada pengukuran interval baseline","No baseline interval measurements yet"],
["Catat volume kendaraan, antrean dan akses dengan durasi interval yang jelas.","Record vehicle volume, queues and access with a clear interval duration."],
["Ambang durasi berhenti","Stop duration threshold"],
["# detik","# seconds"],
["DIAGNOSIS → HIPOTESIS YANG DAPAT DITINDAKLANJUTI","DIAGNOSIS → ACTIONABLE HYPOTHESIS"],
["Langkah analisis yang disarankan","Suggested analysis steps"],
["Aturan transparan dari data yang tersedia; bukan rekomendasi AI atau keputusan rekayasa final.","Transparent rules from available data; not an AI recommendation or final engineering decision."],
["Buka perbandingan alternatif","Open alternative comparison"],
["H# / HIPOTESIS KERJA","H# / WORKING HYPOTHESIS"],
["Lengkapi baseline terlebih dahulu","Complete the baseline first"],
["Belum ada interval pengukuran volume, antrean dan akses.","No volume, queue and access measurement intervals yet."],
["Tindakan berikutnya","Next action"],
["Amati jam sibuk dan non-sibuk selama durasi sesi yang dinyatakan.","Observe peak and off-peak hours for the stated session duration."],
["REKAMAN LAPANGAN","FIELD RECORDS"],
["Ledger interval pengamatan","Observation interval ledger"],
["Fase baseline dan tindak lanjut dicatat terpisah; semua berasal dari input manusia.","Baseline and follow-up phases are recorded separately; all come from human input."],
["Sinkronkan","Sync"],
["Waktu diamati","Time observed"],
["Fase","Phase"],
["Zona & periode","Zone & period"],
["Lewat","Passing"],
["Akses","Access"],
["Belum ada interval pengamatan. Mulai dari mencatat volume, antrean, dan akses pada satu zona.","No observation intervals yet. Start by recording volume, queues and access in one zone."],
["KELENGKAPAN BUKTI","EVIDENCE COMPLETENESS"],
["Kesiapan bukti","Evidence readiness"],
["Target proposal # sesi terpisah dari jumlah interval.","The proposal target of # sessions is separate from the number of intervals."],
["Sesi observasi manual selesai","Completed manual observation sessions"],
["Interval baseline berisi antrean dan akses","Baseline intervals with queue and access"],
["Data pembanding sesudah intervensi","Post-intervention comparison data"],
["Zona dan periode berpasangan","Paired zones and periods"],
["# pasangan skenario–zona–periode","# scenario–zone–period pairs"],
["Kalibrasi SUMO terhadap lapangan","SUMO calibration against the field"],
["Belum terverifikasi","Not verified"],
["Belum memenuhi semua pemeriksaan bukan berarti studi gagal. Artinya kesimpulan belum layak diperlakukan sebagai rekomendasi operasional yang tervalidasi.","Not meeting every check does not mean the study failed. It means the conclusions are not yet fit to be treated as validated operational recommendations."],
["DATA / GIS & API TERBUKA","DATA / GIS & OPEN API"],
["Peta & Data Konteks","Map & Context Data"],
["Cari lokasi, tinjau fasilitas transit dari OpenStreetMap, dan ambil konteks cuaca melalui API nyata.","Search for a location, review transit facilities from OpenStreetMap and fetch weather context through real APIs."],
["Sumber:","Sources:"],
["OpenStreetMap Nominatim (pencarian), Overpass (objek peta), dan Open-Meteo (kondisi cuaca). Peta belum diverifikasi di lapangan. Cuaca tidak boleh ditafsirkan sebagai pengukuran kemacetan.","OpenStreetMap Nominatim (search), Overpass (map objects) and Open-Meteo (weather). The map has not been verified in the field. Weather must not be read as a congestion measurement."],
["# / Temukan lokasi studi","# / Find the study location"],
["Pencarian dilakukan hanya ketika tombol ditekan; bukan autocomplete.","Searches run only when the button is pressed; there is no autocomplete."],
["API NYATA","REAL API"],
["Nama stasiun atau kawasan","Station or area name"],
["Cari lokasi","Search location"],
["Hasil pencarian akan muncul di sini. Layanan Nominatim publik membatasi penggunaan dan memerlukan atribusi.","Search results will appear here. The public Nominatim service limits usage and requires attribution."],
["# / Peta kawasan","# / Area map"],
["Pratinjau koordinat; muat peta OpenStreetMap bila diperlukan.","Coordinate preview; load the OpenStreetMap map when needed."],
["BELUM DIPILIH","NOT SELECTED"],
["Lokasi belum dipilih","No location selected"],
["Cari lokasi secara manual di atas. Peta dari OpenStreetMap akan ditampilkan setelah lokasi dipilih.","Search for a location manually above. The OpenStreetMap map appears after a location is chosen."],
["Jalankan pencarian dan pilih salah satu hasil.","Run a search and choose one of the results."],
["# / Ambil data eksternal","# / Fetch external data"],
["Permintaan tidak otomatis; klik layanan yang diperlukan.","Requests are not automatic; click the service you need."],
["Cuaca sekitar lokasi","Weather near the location"],
["Data kontekstual waktu API, bukan sensor SIMPUL.","Contextual data at API time, not a SIMPUL sensor."],
["Ambil cuaca","Fetch weather"],
["Fasilitas sekitar","Nearby facilities"],
["Halte bus, akses subway, parkir (radius # m).","Bus stops, subway access, parking (radius # m)."],
["Ambil OSM","Fetch OSM"],
["Arus Lalu Lintas Langsung","Live Traffic Flow"],
["Kecepatan segmen jalan terdekat dari TomTom. API key diperlukan.","Speed of the nearest road segment from TomTom. An API key is required."],
["Cek lalu lintas","Check traffic"],
["# / Inventaris fasilitas dari Overpass","# / Facility inventory from Overpass"],
["Objek OSM yang berhasil ditarik; bukan hasil survei fisik.","OSM objects fetched successfully; not a physical survey."],
["BELUM DIMUAT","NOT LOADED"],
["Data fasilitas belum dimuat","Facility data not loaded"],
["Pilih lokasi dan tekan Ambil OSM untuk mencari objek terdekat.","Choose a location and press Fetch OSM to find nearby objects."],
["Kebijakan Nominatim publik melarang pencarian otomatis terus-menerus serta membatasi laju permintaan. Untuk penggunaan komersial berskala besar, gunakan geocoder terkelola atau host sendiri. Open-Meteo juga menetapkan syarat berbeda untuk penggunaan komersial.","The public Nominatim policy forbids continuous automatic searches and limits request rates. For large-scale commercial use, use a managed geocoder or host your own. Open-Meteo also sets different terms for commercial use."],
["Contoh: Stasiun MRT Fatmawati, Jakarta","Example: MRT Fatmawati Station, Jakarta"],
["MOBILITAS / INTELIJEN EKSTERNAL","MOBILITY / EXTERNAL INTELLIGENCE"],
["Data kontekstual untuk studi operasional, akses pejalan kaki, dan evaluasi sebelum/sesudah.","Contextual data for operational studies, pedestrian access and before/after evaluation."],
["Status API","API status"],
["SIMPUL / DATA TERHUBUNG V#","SIMPUL / CONNECTED DATA V#"],
["Lebih banyak data. Keputusan yang dapat ditelusuri.","More data. Traceable decisions."],
["Semua panggilan API dilakukan ketika diminta pengguna. Hasil peta, cuaca, dan rute merupakan data eksternal, bukan bukti dampak intervensi.","All API calls happen only when the user asks. Map, weather and route results are external data, not evidence of intervention impact."],
["Pilih lokasi di halaman Peta & Konteks","Choose a location on the Map & Context page"],
["API key disimpan di server","API keys are stored on the server"],
["Mulai:","Start:"],
["buka Peta & Data Konteks, cari dan pilih lokasi. Semua perhitungan spasial memerlukan koordinat studi.","open Map & Context Data, then search for and choose a location. All spatial calculations need study coordinates."],
["# / LOKASI & LINGKUNGAN","# / LOCATION & ENVIRONMENT"],
["Konteks data lingkungan","Environmental data context"],
["Data tidak otomatis dijadikan parameter simulasi SUMO.","Data is not automatically used as SUMO simulation parameters."],
["Alamat dari koordinat studi","Address from study coordinates"],
["Ambil dari API","Fetch from API"],
["Belum dimuat. Klik tombol untuk meminta data dari penyedia layanan.","Not loaded. Click the button to request data from the provider."],
["Inventaris penyeberangan","Crossing inventory"],
["Metadata OSM mengenai crossing, kerb, dan tactile paving","OSM metadata on crossings, kerbs and tactile paving"],
["Kualitas udara model","Modelled air quality"],
["US AQI, PM#, PM# dari CAMS","US AQI, PM#, PM# from CAMS"],
["Prakiraan hujan # jam","# hour rain forecast"],
["Distribusi probabilitas dan presipitasi per jam","Hourly probability and precipitation distribution"],
["Elevasi kawasan","Area elevation"],
["Model digital elevasi Copernicus GLO-#","Copernicus GLO-# digital elevation model"],
["Cuaca historis","Historical weather"],
["Konteks kejadian berdasarkan tanggal observasi terdahulu","Event context based on past observation dates"],
["Tanggal historis","Historical date"],
["Kalender hari libur","Holiday calendar"],
["Pemeriksaan periode puncak perjalanan dan perilaku perjalanan","Checks on peak travel periods and travel behaviour"],
["Tahun","Year"],
["# / AKSESIBILITAS BERBASIS JARINGAN","# / NETWORK-BASED ACCESSIBILITY"],
["Rute pedestrian dan area jangkauan","Pedestrian routes and reachable area"],
["openrouteservice membutuhkan API key pada backend.","openrouteservice needs an API key on the backend."],
["Pengukuran rute dari titik studi","Route measurement from the study point"],
["Bandingkan jaringan berjalan kaki, kursi roda, dan kendaraan; bukan jarak garis lurus.","Compare walking, wheelchair and vehicle networks; not straight-line distance."],
["Latitude tujuan","Destination latitude"],
["Longitude tujuan","Destination longitude"],
["Profil perjalanan","Travel profile"],
["Pejalan kaki","Pedestrian"],
["Kursi roda (estimasi berbasis data peta)","Wheelchair (estimate from map data)"],
["Hitung rute dengan ORS","Compute route with ORS"],
["Untuk memilih tujuan dari daftar fasilitas, ambil data OSM terlebih dahulu di halaman Peta & Data Konteks.","To choose a destination from the facility list, fetch OSM data first on the Map & Context Data page."],
["Isochrone berjalan kaki","Walking isochrone"],
["Area yang diperkirakan dapat dicapai dari titik studi dalam durasi tertentu.","The area estimated to be reachable from the study point within a given time."],
["Catatan: area jangkauan dari ORS tidak membuktikan penyeberangan aman, akses kursi roda tersedia, atau perjalanan bebas hambatan.","Note: the ORS reachable area does not prove safe crossings, wheelchair access or obstacle-free travel."],
["Aturan penggunaan data","Data usage rules"],
["Jangan gabungkan data prakiraan, pemodelan, metadata peta, dan observasi manual menjadi satu metrik tanpa penanda sumber. Data-data di atas hanya mendukung konteks dan penyusunan hipotesis. Observasi serta kalibrasi lapangan tetap dibutuhkan.","Do not combine forecasts, modelling, map metadata and manual observations into one metric without source labels. The data above only supports context and hypothesis building. Field observation and calibration are still required."],
["REKAYASA / KEMBARAN DIGITAL","ENGINEERING / DIGITAL TWIN"],
["Simulasi Skenario","Scenario Simulation"],
["Bandingkan intervensi dengan asumsi konsisten. Gunakan estimasi interaktif untuk eksplorasi awal, atau SUMO jika backend tersedia.","Compare interventions with consistent assumptions. Use the interactive estimate for early exploration, or SUMO if the backend is available."],
["Reset parameter","Reset parameters"],
["Jalankan analisis","Run analysis"],
["Estimasi ilustratif, bukan SUMO:","Illustrative estimate, not SUMO:"],
["Model demonstrasi memakai pendekatan matematis sederhana, belum divalidasi dengan # sesi survei yang direncanakan. Angka bukan pengukuran dampak lalu lintas.","The demonstration model uses a simple mathematical approach and is not yet validated with the # planned survey sessions. The figures are not traffic impact measurements."],
["Parameter eksperimen","Experiment parameters"],
["Berlaku pada A#, A#, dan A# sesuai peran masing-masing parameter.","Applies to A#, A# and A# according to each parameter's role."],
["DAPAT DIUBAH","EDITABLE"],
["Arus kendaraan (kendaraan/jam)","Vehicle flow (vehicles/hour)"],
["Proporsi kendaraan jemput (%)","Pickup vehicle share (%)"],
["Dwell time awal (detik)","Initial dwell time (seconds)"],
["A#: pengalihan ke area jemput (%)","A#: diversion to pickup area (%)"],
["A#: batas waktu berhenti (detik)","A#: stopping time limit (seconds)"],
["Jarak akses pejalan kaki awal (m)","Initial pedestrian access distance (m)"],
["Hitung estimasi","Compute estimate"],
["Jalankan SUMO nyata","Run real SUMO"],
["Tombol SUMO nyata memerlukan layanan backend dengan executable","The real SUMO button needs a backend service with the executables"],
[". Jika tidak tersedia, sistem akan menampilkan pesan kegagalan, tidak memalsukan hasil.",". If they are unavailable, the system shows a failure message instead of faking results."],
["Perbandingan kinerja","Performance comparison"],
["Indikator utama: tundaan kendaraan, antrean, dan jarak akses.","Key indicators: vehicle delay, queue and access distance."],
["ESTIMASI ILUSTRATIF","ILLUSTRATIVE ESTIMATE"],
["ALTERNATIF","ALTERNATIVE"],
["Rata-rata tundaan model","Model average delay"],
["SKOR TERENDAH","LOWEST SCORE"],
["Tundaan relatif","Relative delay"],
["Lebih pendek menunjukkan tundaan estimasi yang lebih rendah.","Shorter means lower estimated delay."],
["A# - Kondisi eksisting","A# - Existing condition"],
["A# - Area penjemputan","A# - Pickup area"],
["A# - Aturan berhenti","A# - Stopping rules"],
["kend.","veh."],
["Panjang antrean model","Model queue length"],
["Akses # m","Access # m"],
["Waktu tundaan dan panjang antrean berasal dari persamaan demonstrasi heuristik. Jarak akses merupakan parameter geometri asumsi, bukan simulasi pejalan kaki.","Delay and queue length come from heuristic demonstration equations. Access distance is an assumed geometry parameter, not a pedestrian simulation."],
["Interpretasi dan keputusan","Interpretation and decision"],
["HASIL PEMERINGKATAN ILUSTRATIF","ILLUSTRATIVE RANKING RESULT"],
["Mendapat skor berbobot terkecil berdasarkan tundaan (#%), antrean (#%), dan jarak akses (#%) dalam model demo. Bukan rekomendasi operasional yang disetujui.","Has the lowest weighted score based on delay (#%), queue (#%) and access distance (#%) in the demo model. Not an approved operational recommendation."],
["Keputusan tetap memerlukan verifikasi","Decisions still need verification"],
["Periksa geometri, permintaan kendaraan, variasi seed, keselamatan pedestrian, dan keakuratan data sebelum menyarankan perubahan nyata.","Check geometry, vehicle demand, seed variation, pedestrian safety and data accuracy before suggesting real changes."],
["Keterlacakan model","Model traceability"],
["Jenis keluaran","Output type"],
["Heuristik ilustratif","Illustrative heuristic"],
["Kalibrasi Fatmawati","Fatmawati calibration"],
["Belum dilakukan","Not done"],
["Sumber data pengamatan","Observation data source"],
["Sintetis + manual","Synthetic + manual"],
["Status validasi","Validation status"],
["Belum tervalidasi","Not validated"],
["Buka temuan & keputusan","Open findings & decisions"],
["REKAYASA / ALUR KEPUTUSAN","ENGINEERING / DECISION WORKFLOW"],
["Rencana Intervensi & Dampak","Intervention Plan & Impact"],
["Uji alternatif penjemputan, periksa batas akses pejalan kaki, catat keputusan tim, dan bandingkan hasil setelah implementasi.","Test pickup alternatives, check pedestrian access limits, record team decisions and compare results after implementation."],
["Catat keputusan tim","Record team decision"],
["PENGAMBILAN KEPUTUSAN / A# - A#","DECISION-MAKING / A# - A#"],
["Kurangi hambatan kendaraan.","Reduce vehicle obstruction."],
["Lindungi akses pengguna MRT.","Protect MRT user access."],
["Alternatif yang dipilih perlu memenuhi kendala kelancaran, aksesibilitas, keselamatan, dan bukti pengamatan. Model heuristik hanya dipakai untuk screening, bukan izin implementasi.","The chosen alternative must satisfy flow, accessibility, safety and observation-evidence constraints. The heuristic model is only for screening, not approval to implement."],
["skor dan status kelayakan di bawah berasal dari parameter skenario serta ambang yang ditetapkan pengguna. Jika sumbernya heuristik atau SUMO jaringan sintetis, hasil","the scores and feasibility status below come from scenario parameters and user-set thresholds. If the source is the heuristic or SUMO on a synthetic network, the results are"],
["bukan prediksi lapangan Fatmawati","not a Fatmawati field prediction"],
[". Catatan keputusan tidak menggantikan persetujuan pihak berwenang.",". Decision notes do not replace approval from the authorities."],
["# / Diagnosa","# / Diagnose"],
["# / Bandingkan","# / Compare"],
["# / Tinjau","# / Review"],
["# / Verifikasi sesudah","# / Verify after"],
["SCREENING / PEMBATAS","SCREENING / CONSTRAINTS"],
["Kriteria operasional tim","Team operational criteria"],
["Ini merupakan ambang studi yang dapat diubah, bukan standar teknis pemerintah.","These are adjustable study thresholds, not government technical standards."],
["Batas antrean maksimum (kendaraan)","Maximum queue limit (vehicles)"],
["Batas akses/detour (m)","Access/detour limit (m)"],
["Gerbang kualitas bukti","Evidence quality gate"],
["# dari # sesi rencana selesai; # interval baseline dan # tindak lanjut. Kalibrasi lokal SUMO belum dibuktikan.","# of # planned sessions complete; # baseline and # follow-up intervals. Local SUMO calibration not yet proven."],
["SKENARIO / PERBANDINGAN","SCENARIOS / COMPARISON"],
["Mana yang layak dipelajari lebih lanjut?","Which is worth studying further?"],
["Sumber rumus ilustratif, belum terkalibrasi lokasi.","Illustrative formula source, not calibrated to the location."],
["MODEL ILUSTRATIF","ILLUSTRATIVE MODEL"],
["Optimasi area jemput","Pickup area optimisation"],
["Lolos ambang input","Passes input thresholds"],
["Tundaan model","Delay model"],
["Antrean model","Queue model"],
["Akses model","Access model"],
["Lolos kriteria numerik yang ditetapkan, tetapi tetap memerlukan verifikasi.","Passes the set numeric criteria but still needs verification."],
["Aturan durasi berhenti","Stop duration rule"],
["Perlu tinjauan","Needs review"],
["Salah satu batas antrean atau akses yang ditetapkan terlampaui.","One of the set queue or access limits is exceeded."],
["Ubah simulasi A#/A#/A#","Edit A#/A#/A# simulation"],
["UKUR / SEBELUM–SESUDAH","MEASURE / BEFORE–AFTER"],
["Evaluasi dampak dari pengamatan, bukan asumsi","Evaluate impact from observation, not assumption"],
["Bandingkan A# dengan","Compare A# with"],
["A# – area jemput","A# – pickup area"],
["A# – aturan berhenti","A# – stopping rules"],
["A# – kondisi kontrol","A# – control condition"],
["Rekam interval tindak lanjut","Record follow-up interval"],
["Belum ada pasangan pengamatan sebelum dan sesudah pada zona + periode yang sama","No before-and-after observation pairs in the same zone + period yet"],
["# baseline; # follow-up A#. Seluruh data berasal dari entri manual.","# baseline; # follow-up A#. All data comes from manual entries."],
["Kendaraan berhenti per jam","Stopped vehicles per hour"],
["unit/jam","units/hour"],
["Belum dapat dibandingkan","Cannot be compared yet"],
["Antrean rata-rata maksimum","Average maximum queue"],
["kendaraan","vehicles"],
["Rerata jarak akses pejalan","Average pedestrian access distance"],
["Interval akses terhalang","Intervals with blocked access"],
["Interpretasi hasil","Interpreting the results"],
["Selisih ini bersifat deskriptif. Perubahan belum membuktikan bahwa intervensi penyebabnya. Periksa volume lalu lintas, cuaca, hari, jam, metodologi, serta rentang ketidakpastian sebelum membentuk kesimpulan. Angka tidak ditampilkan jika tidak ada kelompok pembanding yang sepadan.","These differences are descriptive. A change does not yet prove the intervention caused it. Check traffic volume, weather, day, hour, methodology and uncertainty ranges before drawing conclusions. Figures are hidden when there is no matching comparison group."],
["REGISTER KEPUTUSAN","DECISION REGISTER"],
["Catatan pilihan intervensi","Intervention choice records"],
["Keputusan internal tim dengan jejak alasan; bukan persetujuan otoritas lalu lintas.","Internal team decisions with a reasoning trail; not traffic authority approval."],
["# catatan","# records"],
["Belum ada catatan keputusan. Dokumentasikan alasan memilih atau menolak A#/A#/A#.","No decision records yet. Document the reasons for choosing or rejecting A#/A#/A#."],
["ALUR KERJA / PILOT LAPANGAN","WORKFLOW / FIELD PILOT"],
["Tahapan keputusan yang bertanggung jawab","Responsible decision stages"],
["Urutan berikut dipakai untuk memastikan hasil benar-benar menjawab masalah.","The following order is used to make sure results actually answer the problem."],
["Baseline terukur","Measured baseline"],
["Kumpulkan volume, dwell, antrean, dan akses pada jam sibuk serta non-sibuk.","Collect volume, dwell, queue and access in peak and off-peak hours."],
["Uji dan kalibrasi","Test and calibrate"],
["Cocokkan SUMO dengan sesi observasi independen; ulang beberapa seed.","Match SUMO to independent observation sessions; repeat several seeds."],
["Tinjau alternatif","Review alternatives"],
["Periksa aksesibilitas dan keselamatan sebelum mengusulkan lokasi atau aturan berhenti.","Check accessibility and safety before proposing stopping locations or rules."],
["Persetujuan berwenang","Authority approval"],
["Implementasi di jalan publik harus mengikuti prosedur pihak terkait.","Implementation on public roads must follow the relevant authorities' procedures."],
["Ukur sesudah","Measure after"],
["Ulang pengamatan pada zona dan periode setara lalu bandingkan hasilnya.","Repeat observations in equivalent zones and periods, then compare the results."],
["WAWASAN / DUKUNGAN KEPUTUSAN","INSIGHT / DECISION SUPPORT"],
["Temuan & Keputusan","Findings & Decisions"],
["Audit sumber bukti dan alur dari observasi sampai rekomendasi sebelum tindakan fisik.","Audit evidence sources and the flow from observation to recommendation before any physical action."],
["Ekspor laporan","Export report"],
["Validasi diperlukan:","Validation required:"],
["temuan di bawah merupakan agregasi dari rekaman browser, bukan hasil Gemini yang tervalidasi. Keputusan pengaturan lalu lintas harus dikaji dan disetujui pihak berwenang.","the findings below are aggregates of browser records, not validated Gemini output. Traffic arrangement decisions must be reviewed and approved by the authorities."],
["REKAMAN YANG DITINJAU","RECORDS REVIEWED"],
["# manual; # sintetis","# manual; # synthetic"],
["DURASI BERHENTI RATA-RATA","AVERAGE STOP DURATION"],
["detik","seconds"],
["Agregasi aritmetis dari catatan tersedia","Arithmetic aggregate of available records"],
["STATUS BUKTI","EVIDENCE STATUS"],
["Observasi terpisah dan kalibrasi diperlukan","Separate observation and calibration required"],
["Ringkasan temuan","Findings summary"],
["Temuan deterministik dari data yang tersimpan","Deterministic findings from stored data"],
["HANYA SINTETIS","SYNTHETIC ONLY"],
["# kejadian penjemputan","# pickup events"],
["Jumlah berasal dari kategori Jemput yang tercatat. Belum dapat digeneralisasi ke volume lalu lintas total.","The count comes from the recorded Pickup category. It cannot yet be generalised to total traffic volume."],
["# kejadian menunggu","# waiting events"],
["Definisi menunggu mengikuti pilihan petugas saat input, bukan klasifikasi video otomatis.","\"Waiting\" follows the staff member's choice at input, not automatic video classification."],
["# zona memiliki catatan","# zones have records"],
["Distribusi zona perlu dibandingkan dengan durasi sesi yang setara.","Zone distribution needs comparing against equivalent session durations."],
["AI Gemini melalui backend","Gemini AI via the backend"],
["Analisis hanya menggunakan agregat kejadian manual (tanpa catatan bebas, foto, atau identitas). Perlu kunci GEMINI_API_KEY di server. Hasil AI adalah interpretasi yang belum diverifikasi.","The analysis uses only aggregates of manual events (no free-text notes, photos or identities). Needs a GEMINI_API_KEY on the server. AI output is an unverified interpretation."],
["Analisis dengan Gemini","Analyse with Gemini"],
["Rantai keterlacakan","Traceability chain"],
["Klik modul terkait untuk meninjau setiap tahapan.","Click the related module to review each stage."],
["#. Data observasi","#. Observation data"],
["# catatan; # manual","# records; # manual"],
["#. Asumsi model","#. Model assumptions"],
["# parameter tersimpan","# parameters saved"],
["#. Keluaran skenario","#. Scenario output"],
["Estimasi heuristik; # alternatif","Heuristic estimate; # alternatives"],
["#. Interpretasi awal","#. Initial interpretation"],
["A# skor terendah, tidak mengikat","A# lowest score, non-binding"],
["#. Laporan","#. Report"],
["Unduh bukti dan keterbatasan","Download evidence and limitations"],
["Kriteria penerimaan proposal","Proposal acceptance criteria"],
["Objektif","Objective"],
["Metode pengujian","Test method"],
["Deteksi kejadian","Event detection"],
["Bandingkan dengan anotasi manusia","Compare with human annotation"],
["BELUM DIUJI","NOT TESTED"],
["Estimasi volume","Volume estimate"],
["Galat ≤ #%","Error ≤ #%"],
["Validasi pada sesi terpisah","Validate on a separate session"],
["Pengulangan SUMO dan sensitivitas","SUMO repetitions and sensitivity"],
["Jarak dan trade-off","Distance and trade-offs"],
["Audit aksesibilitas","Accessibility audit"],
["Audit keputusan","Decision audit"],
["Asumsi dan sumber tercatat","Assumptions and sources recorded"],
["Pengujian data dan log","Data and log testing"],
["Objektif diambil dari proposal SIMPUL halaman #. Status tidak akan berubah menjadi \"lulus\" hanya karena demo berjalan.","Objectives are taken from page # of the SIMPUL proposal. The status will not change to \"passed\" just because the demo runs."],
["MONETISASI / MODEL KEUANGAN","MONETIZATION / FINANCIAL MODEL"],
["Studio Bisnis & Pendapatan","Business & Revenue Studio"],
["Rancang model komersial B#B/B#G dengan asumsi yang dapat diubah. Bedakan penjualan hipotetis dari transaksi aktual.","Design a B#B/B#G commercial model with adjustable assumptions. Keep hypothetical sales separate from actual transactions."],
["Reset ke asumsi awal","Reset to initial assumptions"],
["Unduh proyeksi","Download projection"],
["Semua angka pada halaman ini adalah skenario hipotetis.","All figures on this page are hypothetical scenarios."],
["Tidak ada pelanggan, kesepakatan, harga pasar, atau pendapatan SIMPUL yang telah diverifikasi. Model ini merupakan alat perencanaan, bukan laporan keuangan.","No SIMPUL customers, deals, market prices or revenue have been verified. This model is a planning tool, not a financial statement."],
["PROYEKSI TOTAL PENDAPATAN - # BULAN","TOTAL REVENUE PROJECTION - # MONTHS"],
["Asumsi lokasi aktif, implementasi, pilot, dan akuisisi dalam model # bulan.","Assumptions for active sites, implementation, pilots and acquisition in a # month model."],
["MODEL HIPOTETIS","HYPOTHETICAL MODEL"],
["Bukan pendapatan aktual","Not actual revenue"],
["MRR akhir tahun","Year-end MRR"],
["Langganan bulan ke-#","Subscriptions in month #"],
["MRR Desember × #","December MRR × #"],
["Laba kotor model","Model gross profit"],
["Hasil operasi # bulan","# month operating result"],
["Positif pada model","Positive in the model"],
["Asumsi harga & penjualan","Pricing & sales assumptions"],
["Ubah parameter, seluruh grafik dan biaya dihitung ulang.","Change a parameter and all charts and costs are recalculated."],
["Lokasi aktif awal","Initial active sites"],
["Tambahan lokasi / bulan","Additional sites / month"],
["Langganan / lokasi / bulan","Subscription / site / month"],
["Biaya implementasi / lokasi","Implementation fee / site"],
["Jumlah paid pilot bulan pertama","Paid pilots in the first month"],
["Harga tiap paid pilot","Price per paid pilot"],
["Churn per bulan (%)","Monthly churn (%)"],
["Biaya operasional","Operating costs"],
["Cloud + komputasi / bulan","Cloud + compute / month"],
["Dukungan / lokasi / bulan","Support / site / month"],
["Biaya layanan / pilot","Service cost / pilot"],
["Biaya tetap / bulan","Fixed cost / month"],
["Penjualan & pemasaran / bulan","Sales & marketing / month"],
["Lokasi awal diasumsikan aktif sejak bulan #. Penambahan lokasi dimulai bulan #. Pilot dibukukan sebagai pendapatan satu kali bulan #, tidak otomatis berubah menjadi lokasi berlangganan. Churn diterapkan pada basis lokasi bulanan.","Initial sites are assumed active from month #. New sites start in month #. Pilots are booked as one-off revenue in month # and do not automatically become subscribed sites. Churn applies to the monthly site base."],
["Proyeksi # bulan","# month projection"],
["Hijau: recurring revenue. Biru: implementasi dan pilot.","Green: recurring revenue. Blue: implementation and pilots."],
["# BULAN","# MONTHS"],
["Langganan","Subscription"],
["Tidak berulang","Nonrecurring"],
["Pendapatan berulang (# bln)","Recurring revenue (# mo)"],
["Jumlah tagihan hipotetis","Hypothetical billing total"],
["Implementasi + pilot","Implementation + pilots"],
["Pendapatan non-berulang","Non-recurring revenue"],
["Biaya langsung (# bln)","Direct costs (# mo)"],
["Cloud, dukungan, implementasi, pilot","Cloud, support, implementation, pilots"],
["Biaya total (# bln)","Total costs (# mo)"],
["Termasuk operasional tetap dan sales","Includes fixed operations and sales"],
["Komposisi biaya operasional bulan ke-#","Operating cost breakdown in month #"],
["Dukungan pelanggan #%","Customer support #%"],
["Operasional #%","Operations #%"],
["Akuisisi #%","Acquisition #%"],
["Metode monetisasi & rasional komersial","Monetisation methods & commercial rationale"],
["# / VALIDASI PRODUK","# / PRODUCT VALIDATION"],
["Survei awal, pemodelan ruang jalan, dan laporan perbandingan skenario. Mengurangi risiko pembeli sebelum kontrak jangka panjang.","Initial survey, road-space modelling and a scenario comparison report. Reduces buyer risk before a long-term contract."],
["Implementasi lokasi","Site implementation"],
["Digitasi geometri, pengaturan zona, data awal, kalibrasi dan pelatihan. Biaya satu kali per lokasi.","Geometry digitisation, zone setup, initial data, calibration and training. One-off fee per site."],
["Rp # / lokasi","Rp # / site"],
["# / RETENSI","# / RETENTION"],
["Langganan analitik","Analytics subscription"],
["Dashboard, arsip simulasi, pelaporan berkala, dukungan dan pembaruan model. Nilai berulang harus diuji bersama pelanggan.","Dashboards, simulation archive, periodic reporting, support and model updates. Recurring value must be tested with customers."],
["Rp # / bulan","Rp # / month"],
["Perbandingan model bisnis","Business model comparison"],
["Hipotesis strategi, bukan hasil riset pelanggan","Strategy hypotheses, not customer research results"],
["Konsultasi per proyek","Consulting per project"],
["Paling mudah diuji melalui satu pekerjaan survei dan simulasi. Pendapatan bergantung pada setiap proyek baru, sehingga skalabilitas dibatasi kapasitas tim.","Easiest to test through one survey and simulation job. Revenue depends on each new project, so scalability is limited by team capacity."],
["Uji lewat pilot","Test via a pilot"],
["SaaS murni","Pure SaaS"],
["Berpotensi recurring, tetapi memerlukan pelanggan yang sudah memiliki data, kesiapan teknis, dan kebutuhan analitik berulang.","Potentially recurring, but needs customers who already have data, technical readiness and recurring analytics needs."],
["Sesudah validasi","After validation"],
["MODEL C - PRIORITAS AWAL","MODEL C - INITIAL PRIORITY"],
["Hybrid implementasi + SaaS","Hybrid implementation + SaaS"],
["Paid pilot untuk menguji nilai, biaya setup untuk kalibrasi, dan langganan saat manfaat rutin telah terbukti. Perlu pengendalian ongkos onboarding.","A paid pilot to test value, a setup fee for calibration and a subscription once routine benefit is proven. Onboarding costs need controlling."],
["Hipotesis terbaik untuk diuji","Best hypothesis to test"],
["Lisensi Enterprise/API","Enterprise/API license"],
["Sesuai setelah stabilitas API dan kebutuhan integrasi jelas. Potensi kontrak besar berhadapan dengan siklus pengadaan dan dukungan kompleks.","Suitable once API stability and integration needs are clear. Large contract potential comes with complex procurement cycles and support."],
["Tahap ekspansi","Expansion stage"],
["Mengapa Model C menjadi prioritas eksperimen?","Why is Model C the experiment priority?"],
["Pelanggan awal kemungkinan memerlukan pengumpulan data, konfigurasi koridor, dan kalibrasi sebelum analitik bernilai. Gabungan layanan implementasi dan perangkat lunak menghubungkan pekerjaan awal dengan kebutuhan berulang. Hipotesis ini harus diuji melalui wawancara pembeli, konversi pilot, dan gross margin aktual.","Early customers likely need data collection, corridor configuration and calibration before analytics become valuable. Combining implementation services with software links the initial work to recurring needs. This hypothesis must be tested through buyer interviews, pilot conversion and actual gross margin."],
["Audit perhitungan bulanan","Monthly calculation audit"],
["Rupiah, dibulatkan untuk tampilan","Rupiah, rounded for display"],
["Bulan","Month"],
["Lokasi aktif","Active sites"],
["Berulang","Recurring"],
["Implementasi","Implementation"],
["Biaya total","Total cost"],
["Hasil operasi","Operating result"],
["Bulan #","Month #"],
["Rumus, asumsi, dan status ilustratif tersedia di","Formulas, assumptions and illustrative status are available in"],
[". Model belum mencakup pajak, piutang, modal kerja, depresiasi, diskonto, atau jadwal pembayaran. Tidak boleh digunakan sebagai laporan laba rugi aktual.",". The model does not yet include tax, receivables, working capital, depreciation, discounting or payment schedules. It must not be used as an actual profit and loss statement."],
["Bulan #: Rp #","Month #: Rp #"],
["GO-TO-MARKET / OPERASI PENJUALAN","GO-TO-MARKET / SALES OPERATIONS"],
["Akuisisi Pelanggan","Customer Acquisition"],
["Telusuri bagaimana masalah operasional berubah menjadi paid pilot, kontrak, dan langganan aktif.","Trace how operational problems turn into paid pilots, contracts and active subscriptions."],
["Tambah prospek","Add prospect"],
["Status CRM:","CRM status:"],
["# organisasi contoh adalah data sintetis. # prospek ditambahkan oleh pengguna; pencatatan prospek bukan bukti adanya kontrak atau pendapatan.","# sample organisations are synthetic data. # prospects were added by users; recording a prospect is not evidence of a contract or revenue."],
["Prospek tercatat","Recorded prospects"],
["Termasuk data sintetis","Includes synthetic data"],
["Prospek pengguna","User prospects"],
["Tidak diverifikasi eksternal","Not externally verified"],
["Kesempatan negosiasi","Negotiation opportunities"],
["Belum menjadi kontrak","Not yet a contract"],
["Pelanggan aktif (dicatat)","Active customers (recorded)"],
["Data input pengguna; belum diaudit","User-entered data; not audited"],
["Pipeline pelanggan","Customer pipeline"],
["Kelola tahapan secara manual. Setiap kartu dapat dipindahkan ke tahap berikutnya.","Manage stages manually. Each card can be moved to the next stage."],
["Temukan","Discover"],
["Contoh Organisasi A","Sample Organisation A"],
["Operator transit","Transit operator"],
["Validasi masalah operasional","Validate operational problem"],
["Tahap berikut","Next stage"],
["Contoh Organisasi B","Sample Organisation B"],
["Konsultan transportasi","Transport consultant"],
["Susun pertanyaan discovery","Prepare discovery questions"],
["Belum ada prospek","No prospects yet"],
["Negosiasi","Negotiate"],
["Aktif","Active"],
["Proses menghubungkan produk dengan pembeli","Process for connecting the product with buyers"],
["Cari pengelola masalah","Find the problem owner"],
["Mulai dari tim operasional stasiun, konsultan transportasi, dan pemilik kawasan transit. Temukan siapa pengguna, pemegang anggaran, serta penentu pengadaan.","Start with station operations teams, transport consultants and transit area owners. Find out who the users, budget holders and procurement decision-makers are."],
["Tawarkan studi berbayar","Offer a paid study"],
["Tentukan ruang lingkup satu lokasi: observasi, kalibrasi, simulasi alternatif, dan laporan yang dapat diuji. Harga perlu dikonfirmasi langsung kepada pembeli.","Define a single-site scope: observation, calibration, alternative simulation and a testable report. Pricing needs confirming directly with the buyer."],
["PERPANJANGAN","RENEWAL"],
["Bangun nilai berulang","Build recurring value"],
["Sediakan pemantauan berkala, penyimpanan hasil historis, simulasi perubahan kebijakan, dan dukungan teknis agar langganan memiliki manfaat nyata.","Provide periodic monitoring, historical result storage, policy-change simulation and technical support so the subscription has real value."],
["Pertanyaan discovery (wawancara #–# menit)","Discovery questions (#–# minute interview)"],
["Masalah","Problem"],
["Seberapa sering area penjemputan menyebabkan gangguan operasional dan bagaimana dampaknya saat ini?","How often does the pickup area cause operational disruption, and what is its current impact?"],
["Metode saat ini","Current method"],
["Bagaimana tim melakukan survei dan evaluasi penataan? Berapa lama serta berapa biaya prosesnya?","How does the team survey and evaluate arrangements? How long does the process take and what does it cost?"],
["Keputusan","Decision"],
["Siapa yang menerima rekomendasi, siapa yang menyetujui perubahan, dan bagaimana pengadaannya?","Who receives recommendations, who approves changes and how is procurement handled?"],
["Nilai pembelian","Purchase value"],
["Apa kriteria yang membuat pilot SIMPUL cukup bernilai untuk dianggarkan?","What criteria make a SIMPUL pilot valuable enough to budget for?"],
["Apakah evaluasi dilakukan berkala sehingga dashboard dan simulasi langganan relevan?","Are evaluations periodic enough that a dashboard and simulation subscription is relevant?"],
["Hapus","Delete"],
["PENERAPAN / PERENCANA PERANGKAT","DEPLOYMENT / EQUIPMENT PLANNER"],
["Perangkat & Biaya","Equipment & Cost"],
["Tiga konfigurasi realistis yang mengikuti ruang lingkup proposal SIMPUL.","Three realistic configurations following the SIMPUL proposal scope."],
["Unduh daftar perangkat","Download equipment list"],
["HP dapat digunakan sebagai perangkat antarmuka dan observasi.","A phone can be used as the interface and observation device."],
["Tanpa backend, analisis skenario hanya ilustratif. Eksekusi SUMO dan integrasi Gemini memerlukan layanan backend dan konfigurasi terkait.","Without a backend, scenario analysis is only illustrative. Running SUMO and the Gemini integration need backend services and the related configuration."],
["Pilih konfigurasi","Choose a configuration"],
["Fokus pada perangkat yang benar-benar dibutuhkan.","Focus on the equipment you actually need."],
["HP saja","Phone only"],
["Observasi manual, laporan, dan demo offline","Manual observation, reports and offline demo"],
["HP + Cloud","Phone + Cloud"],
["Rekomendasi untuk pilot","Recommended for a pilot"],
["HP + Akuisisi Opsional","Phone + Optional Acquisition"],
["Raspberry Pi sesuai opsi proposal","Raspberry Pi per the proposal option"],
["Mode operasional minimum di lapangan. Pengamatan dan visualisasi demonstrasi dapat dilakukan pada HP; simulasi SUMO sesungguhnya memerlukan komputer/server.","Minimum field operating mode. Observation and demo visualisation can run on a phone; a real SUMO simulation needs a computer/server."],
["Alur pengolahan","Processing flow"],
["Browser HP","Phone browser"],
["Observasi & hasil","Observation & results"],
["Penyimpanan lokal","Local storage"],
["Sintetis offline","Offline synthetic"],
["Daftar Material","Bill of Materials"],
["Harga awal hanya untuk kalkulasi, bukan penawaran vendor.","Initial prices are for calculation only, not vendor quotes."],
["ESTIMASI","ESTIMATE"],
["Perangkat / layanan","Equipment / service"],
["Biaya asumsi","Assumed cost"],
["Smartphone milik pengguna","User's own smartphone"],
["Wajib","Required"],
["Tripod HP","Phone tripod"],
["Opsional","Optional"],
["CAPEX asumsi","Assumed CAPEX"],
["Memasukkan item opsional yang tercantum","Includes the listed optional items"],
["OPEX cloud / bulan","Cloud OPEX / month"],
["Belum mencakup semua biaya operasi","Does not yet cover all operating costs"],
["Smartphone diasumsikan telah dimiliki (Rp# biaya pembelian baru). Jika kamera dipakai, pastikan izin pengamatan dan privasi.","The smartphone is assumed to be owned already (Rp# new purchase cost). If a camera is used, make sure observation and privacy permits are in place."],
["Kemampuan tiap konfigurasi","Capabilities of each configuration"],
["Kemampuan","Capability"],
["HP + Akuisisi","Phone + Acquisition"],
["Pencatatan observasi manual dari HP","Manual observation recording from a phone"],
["Ekspor CSV dan backup lokal","CSV export and local backup"],
["Analisis deskriptif dari rekaman","Descriptive analysis of records"],
["API konteks dan layanan Gemini (jika terkonfigurasi)","Context APIs and Gemini service (if configured)"],
["Eksekusi SUMO pada jaringan contoh (jika terpasang)","SUMO runs on the sample network (if installed)"],
["Opsi kamera berizin dan akuisisi lokal","Permitted camera option and local acquisition"],
["Tanda dukungan menjelaskan kemampuan konfigurasi, bukan bukti bahwa seluruh integrasi produksi sudah tersedia.","Support marks describe configuration capability, not evidence that every production integration is available."],
["Biaya Smartphone milik pengguna","Cost of user's own smartphone"],
["Biaya Tripod HP","Phone tripod cost"],
["Biaya Powerbank","Powerbank cost"],
["PRAKTIK INTERNASIONAL / PENJAMINAN KUALITAS","INTERNATIONAL PRACTICES / QUALITY ASSURANCE"],
["Standar & Kualitas Bukti","Standards & Evidence Quality"],
["Kesiapan bukti pengamatan untuk dibagikan, ditinjau, dan dibandingkan. Referensi internasional digunakan secara proporsional.","Readiness of observation evidence to be shared, reviewed and compared. International references are used proportionately."],
["KONTROL KUALITAS RISET / SIMPUL v#","RESEARCH QUALITY CONTROL / SIMPUL v#"],
["Dari observasi lapangan","From field observations"],
["menuju keputusan yang dapat dipertanggungjawabkan.","to defensible decisions."],
["Data dapat dipakai untuk keputusan bila asalnya jelas, definisi metrik konsisten, risiko akses ditinjau, dan hasil simulasi diperiksa terhadap pengamatan. Halaman ini mengecek prasyarat teknis; tidak menerbitkan sertifikasi.","Data can support decisions when its origin is clear, metric definitions are consistent, access risks are reviewed and simulation results are checked against observations. This page checks technical prerequisites; it does not issue certification."],
["Ekspor paket bukti","Export evidence bundle"],
["Ekspor GeoJSON","Export GeoJSON"],
["BELUM SIAP","NOT READY"],
["Perlu melengkapi atau memperbaiki data","Data needs completing or correcting"],
["Kejadian","Events"],
["Interval","Intervals"],
["Sesi","Sessions"],
["BATAS KEPUTUSAN / REGULASI INDONESIA","DECISION GUARDRAILS / INDONESIAN REGULATIONS"],
["Konteks regulasi untuk keputusan yang bertanggung jawab","Regulatory context for responsible decisions"],
["Gunakan referensi ini untuk memperkaya review lapangan dan desain privasi. Kartu dapat dibuka untuk melihat ringkasan dan relevansinya.","Use these references to enrich field review and privacy design. Open a card to see its summary and relevance."],
["referensi kunci","key references"],
["Tinjauan manusia tetap wajib.","Human review is still required."],
["SIMPUL tidak menetapkan pelanggaran, sanksi, atau legal conclusion secara otomatis. Observasi manual, sumber, izin, dan kewenangan harus ditinjau terpisah.","SIMPUL does not determine violations, sanctions or legal conclusions automatically. Manual observations, sources, permits and authority must be reviewed separately."],
["UU No. # Tahun #","Law No. # of #"],
["Pasal #","Article #"],
["Larangan berhenti yang mengganggu lalu lintas","Ban on stopping that disrupts traffic"],
["Melarang kendaraan berhenti di lokasi tertentu, termasuk lokasi yang mengganggu keselamatan, ketertiban, dan kelancaran lalu lintas.","Prohibits vehicles from stopping in certain locations, including places that disrupt traffic safety, order and flow."],
["Relevansi untuk SIMPUL","Relevance to SIMPUL"],
["Membantu memetakan aktivitas berhenti dan dampaknya pada koridor studi.","Helps map stopping activity and its impact on the study corridor."],
["Kementerian Keuangan Republik Indonesia","Ministry of Finance of the Republic of Indonesia"],
["KONTEKS HUKUM","LEGAL CONTEXT"],
["Pasal # ayat (#) dan (#)","Article # paragraphs (#) and (#)"],
["Rambu, marka, berhenti dan parkir","Signs, markings, stopping and parking"],
["Mengatur sanksi pelanggaran rambu, marka, serta tata cara berhenti dan parkir.","Sets sanctions for violating signs and markings, and the rules for stopping and parking."],
["Menjadi konteks saat hasil observasi ditinjau oleh pihak berwenang.","Provides context when observation results are reviewed by the authorities."],
["Perda DKI Jakarta No. # Tahun #","DKI Jakarta Regional Regulation No. # of #"],
["Parkir pada ruang milik jalan","Parking in the road right-of-way"],
["Melarang parkir pada ruang milik jalan tanpa marka atau rambu parkir yang sesuai.","Prohibits parking in the road right-of-way without proper parking markings or signs."],
["Mendukung pemeriksaan kesesuaian lokasi berhenti dengan penataan ruang jalan.","Supports checking whether stopping locations fit the road-space arrangement."],
["Layanan Jakarta","Jakarta Services"],
["Tindakan atas pelanggaran transportasi","Action on transport violations"],
["Menjadi dasar tindakan terhadap sejumlah pelanggaran transportasi, termasuk parkir tidak pada tempatnya dan aktivitas angkutan umum pada lokasi yang tidak ditetapkan.","The basis for action on several transport violations, including improper parking and public transport activity in undesignated locations."],
["Memberi konteks kebijakan untuk tindak lanjut manual, bukan keputusan otomatis SIMPUL.","Gives policy context for manual follow-up, not automatic SIMPUL decisions."],
["Pemerintah Provinsi DKI Jakarta","DKI Jakarta Provincial Government"],
["Kamera pemantau dan perlindungan privasi","Surveillance cameras and privacy protection"],
["Mengatur penggunaan kamera pemantau di ruang publik, termasuk tujuan pengelolaan informasi lalu lintas dan perlindungan privasi.","Regulates surveillance cameras in public spaces, including traffic information management purposes and privacy protection."],
["Menjadi pengingat untuk minimisasi data, izin pengumpulan, dan perlindungan subjek data.","A reminder about data minimisation, collection permits and data subject protection."],
["Kerangka perlindungan data Indonesia","Indonesian data protection framework"],
["DATA MANUAL","MANUAL DATA"],
["Observasi + interval yang benar-benar dimasukkan","Observations + intervals actually entered"],
["DATA SINTETIS DILUAR EVALUASI","SYNTHETIC DATA EXCLUDED FROM EVALUATION"],
["Catatan sintetis dikecualikan","Synthetic records excluded"],
["TINDAK LANJUT BERPASANGAN","MATCHED FOLLOW-UP"],
["Pasangan zona/periode untuk studi deskriptif","Zone/period pairs for descriptive study"],
["TEMUAN KUALITAS","QUALITY FINDINGS"],
["Blokir / perlu ditinjau","Blocking / needs review"],
["# / JAMINAN DATA","# / DATA ASSURANCE"],
["Gerbang kualitas bukti","Evidence quality gates"],
["Evaluasi deterministik pada data manual di browser.","Deterministic evaluation of manual data in the browser."],
["PEMERIKSAAN LANGSUNG","LIVE CHECK"],
["Data tersedia","Data available"],
["Dataset manual diperlukan sebelum hasil dipakai untuk analisis eksploratif.","A manual dataset is required before results are used for exploratory analysis."],
["Stempel waktu & zona waktu","Timestamp & timezone"],
["Waktu menggunakan format ISO # dengan offset atau UTC eksplisit.","Times use ISO # format with an explicit offset or UTC."],
["Pengenal catatan unik","Unique record identifiers"],
["Deteksi ID berulang pada event dan interval pengamatan.","Detects duplicate IDs in events and observation intervals."],
["Integritas numerik","Numerical integrity"],
["Nilai interval, kapasitas ruang jemput, dan fase harus konsisten.","Interval values, pickup space capacity and phase must be consistent."],
["Rencana sampling","Sampling plan"],
["Target proposal: # sesi observasi, bukan kewajiban standar internasional.","Proposal target: # observation sessions, not an international standard requirement."],
["Sebelum–sesudah yang sebanding","Comparable before–after"],
["Tindak lanjut dibandingkan pada zona dan periode yang sepadan.","Follow-ups are compared in matching zones and periods."],
["Validasi lapangan independen","Independent field validation"],
["Kalibrasi SUMO, data validasi terpisah, dan persetujuan intervensi belum diverifikasi.","SUMO calibration, separate validation data and intervention approval are not yet verified."],
["# / REGISTER TINDAKAN","# / ACTION REGISTER"],
["Audit & tindakan berikutnya","Audit & next actions"],
["Temuan ditautkan dengan kekurangan data dan langkah verifikasi.","Findings are linked to data gaps and verification steps."],
["# ITEM","# ITEMS"],
["PENGHAMBAT","BLOCKER"],
["TIDAK ADA DATA LAPANGAN","NO FIELD DATA"],
["Belum ada observasi manual. Data sintetis tidak digunakan untuk evidence review.","No manual observations yet. Synthetic data is not used for evidence review."],
["TINJAU","REVIEW"],
["TARGET SESI","SESSION TARGET"],
["#/# sesi manual selesai; angka # adalah rencana sampel pada proposal, bukan syarat ISO.","#/# manual sessions complete; # is the proposal's sampling plan, not an ISO requirement."],
["TIDAK ADA TINDAK LANJUT BERPASANGAN","NO MATCHED FOLLOWUP"],
["Belum ada pasangan before–after pada zona dan periode yang sama.","No before–after pairs in the same zone and period yet."],
["VALIDASI INDEPENDEN","INDEPENDENT VALIDATION"],
["Data kalibrasi/validasi terpisah, anotasi ground truth, serta kesesuaian jaringan SUMO belum dibuktikan.","Separate calibration/validation data, ground-truth annotation and SUMO network fit are not yet proven."],
["TINJAUAN KESELAMATAN","SAFETY REVIEW"],
["Persetujuan rekayasa lalu lintas dan audit aksesibilitas pejalan kaki belum diverifikasi.","Traffic engineering approval and the pedestrian accessibility audit are not yet verified."],
["Pengaman keputusan","Decision safeguard"],
["Tidak ada skor otomatis yang membuktikan keselamatan, aksesibilitas, efektivitas intervensi, atau kesiapan sertifikasi. Keputusan operasional tetap memerlukan evaluasi serta persetujuan pihak berwenang.","No automatic score proves safety, accessibility, intervention effectiveness or certification readiness. Operational decisions still need evaluation and approval from the authorities."],
["# / METODE & INTEROPERABILITAS","# / METHODS & INTEROPERABILITY"],
["Referensi standar internasional","International standard references"],
["Acuan desain yang dapat diperiksa secara publik. Penerapan tidak sama dengan sertifikasi.","Publicly checkable design references. Applying them is not the same as certification."],
["# REFERENSI","# REFERENCES"],
["Dokumen","Document"],
["Layanan kota & kualitas hidup","City services & quality of life"],
["Konteks indikator mobilitas perkotaan; metrik SIMPUL adalah indikator studi lokal, bukan otomatis indikator ISO.","Context for urban mobility indicators; SIMPUL metrics are local study indicators, not automatically ISO indicators."],
["Referensi metodologis","Methodological reference"],
["Indikator kota cerdas","Smart city indicators"],
["Prinsip indikator terdefinisi dengan sumber, periode, dan metode yang dapat ditinjau.","The principle of indicators defined with reviewable sources, periods and methods."],
["Manajemen keselamatan lalu lintas jalan","Road traffic safety management"],
["Tinjauan risiko dan akses sebelum usulan perubahan pengaturan lalu lintas; bukan sertifikasi sistem.","Risk and access review before proposing traffic arrangement changes; not system certification."],
["Referensi keselamatan","Safety reference"],
["Kualitas data geospasial","Geospatial data quality"],
["Pemeriksaan keterisian, konsistensi, validitas, dan provenance lokasi.","Checks of location completeness, consistency, validity and provenance."],
["Prinsip kualitas data","Data quality principle"],
["Pertukaran tanggal/waktu","Date/time interchange"],
["Ekspor waktu pengamatan dan pencatatan ke UTC ISO # dengan jejak zona waktu asal.","Exports observation and recording times to UTC ISO # with a trace of the original time zone."],
["Diterapkan pada ekspor","Applied in exports"],
["Titik lokasi studi sebagai WGS# [longitude, latitude], hanya jika koordinat tersedia; bukan posisi masing-masing event.","The study location point as WGS# [longitude, latitude], only when coordinates are available; not the position of each event."],
["Provenance data","Data provenance"],
["Identitas sumber, waktu, data turunan, metode dan status bukti dalam export bundle.","Source identity, time, derived data, method and evidence status in the export bundle."],
["Pemetaan provenance","Provenance mapping"],
["Aksesibilitas web","Web accessibility"],
["Target keyboard, kontras, focus state, label, dan responsivitas; memerlukan audit manual serta otomatis.","Targets for keyboard use, contrast, focus states, labels and responsiveness; needs manual and automated audits."],
["Target, belum diaudit","Target, not yet audited"],
["EKSPOR / DATA TERBACA MESIN","EXPORT / MACHINE-READABLE DATA"],
["Dataset yang bisa dipertukarkan","Interchangeable datasets"],
["Evidence bundle memuat asal data, UTC, satuan, pemeriksaan kualitas, dan provenance. GeoJSON hanya mengekspor titik referensi proyek apabila koordinat tersedia; tidak mengarang koordinat per kejadian.","The evidence bundle contains data origin, UTC, units, quality checks and provenance. GeoJSON only exports the project reference point when coordinates are available; it never invents per-event coordinates."],
["Unduh Evidence JSON","Download Evidence JSON"],
["Unduh GeoJSON","Download GeoJSON"],
["Ringkasan eksekutif bahasa Inggris","English executive brief"],
["Metodologi:","Methodology:"],
["ISO #/# dipakai sebagai acuan konseptual indikator kota, bukan klaim bahwa indikator internal SIMPUL merupakan indikator ISO. WCAG # AA adalah target desain yang memerlukan audit terpisah.","ISO #/# is used as a conceptual reference for city indicators, not a claim that SIMPUL's internal indicators are ISO indicators. WCAG # AA is a design target that needs a separate audit."],
["Lihat referensi ISO #:#","View reference ISO #:#"],
["Lihat referensi ISO #-#:#","View reference ISO #-#:#"],
["Lihat referensi RFC #","View reference RFC #"],
["Lihat referensi W#C PROV-O","View reference W#C PROV-O"],
["Lihat referensi WCAG # AA","View reference WCAG # AA"],
["DOKUMENTASI / BUKTI","DOCUMENTATION / EVIDENCE"],
["Unduh data dan hasil analisis beserta asumsi yang diperlukan untuk mereproduksi evaluasi.","Download data and analysis results with the assumptions needed to reproduce the evaluation."],
["Unduh JSON lengkap","Download full JSON"],
["Periksa keterbatasan sebelum dibagikan:","Check the limitations before sharing:"],
["laporan memuat catatan sintetis dan/atau input manual, simulasi ilustratif atau SUMO demo, serta proyeksi bisnis hipotetis. Dokumen ini belum setara dengan hasil survei terkalibrasi.","the report contains synthetic records and/or manual input, illustrative simulation or demo SUMO, and hypothetical business projections. This document is not equivalent to calibrated survey results."],
["SIAP","READY"],
["Ekspor observasi","Export observations"],
["CSV untuk ditinjau atau dikalibrasi lebih lanjut.","CSV for further review or calibration."],
["Unduh","Download"],
["Laporan proyek","Project report"],
["JSON: asumsi, rekaman, skenario, dan keterbatasan.","JSON: assumptions, records, scenarios and limitations."],
["Proyeksi finansial","Financial projection"],
["CSV # bulan untuk pengujian asumsi.","# month CSV for testing assumptions."],
["Ekspor dengan standar data internasional","Export with international data standards"],
["Untuk pertukaran dengan analis atau institusi lain, gunakan evidence bundle (UTC, unit SI, provenance, data manual) dan GeoJSON untuk titik referensi lokasi proyek. Keduanya tidak mengklaim validasi lapangan.","For exchange with analysts or other institutions, use the evidence bundle (UTC, SI units, provenance, manual data) and GeoJSON for the project location reference point. Neither claims field validation."],
["Unduh evidence bundle","Download evidence bundle"],
["GeoJSON lokasi studi","Study location GeoJSON"],
["Periksa kualitas bukti","Check evidence quality"],
["Ringkasan eksekutif (EN)","Executive brief (EN)"],
["Klasifikasi untuk tinjauan","Classification for review"],
["Ringkasan lampiran bukti","Evidence attachment summary"],
["Informasi studi","Study information"],
["Sumber: workspace browser","Source: browser workspace"],
["Proyek","Project"],
["Data observasi","Observation data"],
["Data manual","Manual data"],
["Keluaran skenario","Scenario output"],
["Status kajian","Study status"],
["Transparansi model bisnis","Business model transparency"],
["Proyeksi berdasarkan parameter pengguna","Projection based on user parameters"],
["Pendapatan model # bulan","# month model revenue"],
["Biaya langsung model","Model direct costs"],
["Laba operasi model","Model operating profit"],
["Kontrak aktual terintegrasi","Integrated actual contracts"],
["# / tidak tersedia","# / not available"],
["Status komersialisasi","Commercialisation status"],
["Proyeksi pendapatan bukan invoice, pembayaran, atau komitmen pembelian.","Revenue projections are not invoices, payments or purchase commitments."],
["Ringkasan bukti verifikasi dan kekurangan","Summary of verification evidence and gaps"],
["Peta dan geometri","Map and geometry"],
["Peta skematis antarmuka hanya ilustrasi. Data OSM perlu diverifikasi dan diatribusikan pada peta produksi.","The interface's schematic map is only an illustration. OSM data needs verifying and attributing on a production map."],
["Deteksi peristiwa","Event detection"],
["Mode manual belum memberikan nilai F#. Perlu ground truth dan anotasi independen.","Manual mode does not yet give an F# score. Ground truth and independent annotation are needed."],
["Kalibrasi SUMO","SUMO calibration"],
["Belum tersedia data observasi dan model ruas Fatmawati yang tervalidasi.","No validated observation data or Fatmawati road-segment model is available yet."],
["Analisis SI / Gemini","AI analysis / Gemini"],
["Integrasi cloud dapat ditambahkan pada backend; demo browser tidak mengaku sebagai keluaran Gemini.","Cloud integration can be added on the backend; the browser demo does not claim to be Gemini output."],
["Manfaat bagi pengguna","User benefit"],
["Perlu uji waktu kerja serta wawancara penerimaan dengan pengguna aktual.","Needs work-time testing and acceptance interviews with actual users."],
["Kelayakan finansial","Financial feasibility"],
["Willingness-to-pay, ongkos cloud, pengadaan publik, dan siklus penjualan perlu validasi pelanggan.","Willingness to pay, cloud costs, public procurement and sales cycles need customer validation."],
["SISTEM / KONEKTOR","SYSTEM / CONNECTORS"],
["API & Integrasi","API & Integrations"],
["Panel kontrol untuk melihat kesiapan endpoint, integrasi cloud, dan asal setiap respons.","A control panel showing endpoint readiness, cloud integrations and the origin of each response."],
["Periksa koneksi","Check connection"],
["Mode penggunaan:","Usage mode:"],
["file HTML mandiri tetap berfungsi offline tanpa koneksi API. Agar API aktif, jalankan FastAPI dan akses aplikasi dari http://localhost:#. Pengujian status tidak berarti layanan eksternal telah dipanggil.","the standalone HTML file still works offline without API connections. To enable the API, run FastAPI and open the app from http://localhost:#. A status test does not mean external services were called."],
["SIMPUL / LAPISAN INTEGRASI","SIMPUL / INTEGRATION LAYER"],
["Ruang Kerja Mobilitas Terhubung","Connected Mobility Workspace"],
["REST API modular - # integrasi - Kredensial hanya di backend","Modular REST API - # integrations - Credentials only on the backend"],
["Jelajahi data kota","Explore city data"],
["Sinkronisasi observasi","Sync observations"],
["KONEKSI BELUM DIUJI","CONNECTION NOT TESTED"],
["Belum dicek","Not checked"],
["Jalankan server lalu periksa koneksi","Start the server, then check the connection"],
["MESIN SUMO","SUMO ENGINE"],
["Simulasi hanya berjalan jika binary terdeteksi","Simulation only runs if the binary is detected"],
["KUNCI GEMINI","GEMINI KEY"],
["Kunci tidak pernah dikirim ke browser","The key is never sent to the browser"],
["BELUM DIPERIKSA","NOT CHECKED"],
["Konteks berita publik berkoordinat; bukan alat pembuktian pelanggaran.","Geo-coded public news context; not a tool for proving violations."],
["Integrasi dengan validasi status dan pembatasan.","Integration with status validation and rate limits."],
["Cari lokasi nyata; input manual dan kebijakan rate limit.","Search real locations; manual input and rate-limit policy."],
["Peta & Konteks","Map & Context"],
["Temukan halte, akses subway, dan parkir berdasarkan OSM.","Find bus stops, subway access and parking from OSM."],
["Cuaca dan presipitasi sebagai faktor konteks.","Weather and precipitation as context factors."],
["Kecepatan lalu lintas segmen terdekat (opsional API key).","Traffic speed on the nearest segment (optional API key)."],
["Interpretasi AI atas agregat observasi tanpa identitas.","AI interpretation of observation aggregates without identities."],
["Simpan dan tarik data observasi manual secara eksplisit.","Explicitly save and fetch manual observation data."],
["Data observasi manual sebagai time-series dengan antrean tahan-gagal.","Manual observation data as time series with a fault-tolerant queue."],
["Visualisasi durasi berhenti, zona, jenis kendaraan, dan kesegaran data.","Visualises stop duration, zone, vehicle type and data freshness."],
["Simulasi nyata di jaringan data ilustratif.","Real simulation on an illustrative data network."],
["Alamat berbasis koordinat dari Nominatim; dipanggil manual.","Coordinate-based address from Nominatim; called manually."],
["Temukan crossing, kerb, tactile paving dari Overpass.","Find crossings, kerbs and tactile paving from Overpass."],
["Prakiraan probabilitas dan presipitasi # jam.","# hour probability and precipitation forecast."],
["Cuaca historis untuk periode pengamatan.","Historical weather for the observation period."],
["PM#, PM#, US AQI berbasis model.","Model-based PM#, PM#, US AQI."],
["Elevasi medan resolusi # m, bukan kemiringan trotoar.","# m resolution terrain elevation, not sidewalk slope."],
["Kalender hari libur Indonesia, verifikasi resmi diperlukan.","Indonesian holiday calendar; official verification needed."],
["Rute berjalan kaki, kursi roda dan berkendara.","Walking, wheelchair and driving routes."],
["Poligon jangkauan pedestrian #/#/# menit.","#/#/# minute pedestrian reach polygons."],
["Alur request API","API request flow"],
["Validasi & pembatasan","Validation & rate limits"],
["Sumber & status data","Data source & status"],
["Tidak ada API key di frontend. Panggilan ke penyedia eksternal hanya dilakukan setelah tindakan pengguna. Respons gagal akan ditampilkan sebagai error, bukan diganti angka rekaan.","There are no API keys in the frontend. Calls to external providers only happen after a user action. Failed responses are shown as errors, never replaced with made-up figures."],
["Cara mengaktifkan","How to enable"],
["Langkah # / Jalankan backend","Step # / Run the backend"],
["Buka","Open"],
["dari komputer host dan klik Periksa koneksi. Browser di HP harus dapat menjangkau server secara aman.","from the host computer and click Check connection. The phone browser must be able to reach the server securely."],
["Langkah # / Kunci API opsional","Step # / Optional API keys"],
["Kunci AI disetel di server (bukan di formulir browser). Untuk publik/komersial, tambahkan autentikasi, kuota, keamanan, dan persetujuan penggunaan data.","AI keys are set on the server (not in a browser form). For public/commercial use, add authentication, quotas, security and data-use consent."],
["SISTEM / PENGATURAN","SYSTEM / SETTINGS"],
["Pengaturan & fitur lanjutan","Settings & advanced features"],
["Semua halaman pendukung dikumpulkan di sini supaya menu utama tetap ringkas.","All supporting pages are gathered here to keep the main menu short."],
["Fitur lanjutan","Advanced features"],
["Proyek & data","Project & data"],
["Rencana sesi survei dan cakupan zona","Survey session plan and zone coverage"],
["Monitoring data log dan sinkronisasi","Data log monitoring and sync"],
["Klasifikasi & tinjauan kejadian","Event classification & review"],
["Tindak lanjut hambatan P#/P#","P#/P# obstruction follow-up"],
["Cari catatan observasi dari PDF","Search observation records from PDFs"],
["Peta dan data konteks lokasi","Location map and context data"],
["Rute aksesibilitas, cuaca, elevasi","Accessibility routes, weather, elevation"],
["Temuan dan log keputusan","Findings and decision log"],
["Konteks berita publik (sekunder)","Public news context (secondary)"],
["Model bisnis # bulan","# month business model"],
["Perangkat dan biaya pilot","Pilot equipment and costs"],
["Laporan dan ekspor data","Reports and data export"],
["Integrasi","Integrations"],
["Status API dan integrasi","API and integration status"],
["ISEEDESIGNITB / TIM","ISEEDESIGNITB / THE TEAM"],
["Tim mahasiswa Institut Teknologi Bandung yang mengembangkan konsep dan prototipe SIMPUL berdasarkan proposal SI Bridges Indonesia #.","A team of Institut Teknologi Bandung students who developed the SIMPUL concept and prototype based on the SI Bridges Indonesia # proposal."],
["DI BALIK SIMPUL","BEHIND SIMPUL"],
["Dirancang untuk keputusan yang lebih baik di sekitar transit perkotaan.","Designed for better decisions around urban transit."],
["Fokus tim adalah evaluasi penjemputan MRT Fatmawati melalui observasi, analisis, simulasi, dan keputusan yang transparan. Keterangan peran diambil dari proposal tim, bukan klaim riwayat profesional pribadi.","The team focuses on evaluating pickups at MRT Fatmawati through observation, analysis, simulation and transparent decisions. Role descriptions come from the team proposal, not personal professional history claims."],
["Tim pengembang","Development team"],
["# mahasiswa ITB","# ITB students"],
["Ketua Tim","Team Lead"],
["Arsitektur sistem dan integrasi","System architecture and integration"],
["Aplikasi dan pipeline data","Application and data pipeline"],
["Profil publik tidak dicantumkan","No public profile listed"],
["Riset Pengguna","User Research"],
["Riset pengguna dan pitching","User research and pitching"],
["Verifikasi","Verification"],
["Verifikasi dan kualitas sistem","Verification and system quality"],
["Simulasi Lalu Lintas","Traffic Simulation"],
["Sistem informasi dan simulasi lalu lintas","Information systems and traffic simulation"],
["ASAL PROYEK","PROJECT ORIGIN"],
["Inisiatif riset transportasi, satu masalah pada satu lokasi. Profil tim dan tanggung jawab mengacu pada proposal SIMPUL. Hasil simulasi yang belum dikalibrasi tidak ditampilkan sebagai bukti dampak nyata.","A transport research initiative: one problem at one location. Team profiles and responsibilities follow the SIMPUL proposal. Uncalibrated simulation results are not presented as evidence of real impact."],
["Kembali ke solusi","Back to the solution"],
["Buka LinkedIn William Anthony","Open William Anthony's LinkedIn"],
["Kelola nama proyek, ekspor cadangan, dan batas kemampuan implementasi saat ini.","Manage the project name, backup exports and the current implementation limits."],
["Identitas proyek","Project identity"],
["Pengaturan disimpan di browser lokal.","Settings are stored in the local browser."],
["LOKAL","LOCAL"],
["Nama studi","Study name"],
["Lokasi administratif","Administrative location"],
["Catatan studi","Study notes"],
["Lokasi pilot sesuai proposal; geometri dan observasi berikut adalah data ilustratif.","Pilot location per the proposal; the following geometry and observations are illustrative data."],
["Simpan proyek","Save project"],
["Manajemen data","Data management"],
["Cadangkan atau pulihkan data sintetis dan hasil pekerjaan.","Back up or restore synthetic data and work results."],
["Penyimpanan","Storage"],
["LocalStorage browser","Browser LocalStorage"],
["Versi schema","Schema version"],
["Data kerja lapangan","Fieldwork data"],
["Hapus cache browser dapat menghilangkan data. Unduh backup sebelum menghapus data atau berpindah perangkat.","Clearing the browser cache can delete data. Download a backup before deleting data or switching devices."],
["Unduh backup","Download backup"],
["Impor backup","Import backup"],
["Reset ke data sintetis","Reset to synthetic data"],
["Keamanan API lokal","Local API security"],
["SIMPUL tidak memiliki login organisasi. Jika backend memakai","SIMPUL has no organisation login. If the backend uses"],
[", masukkan token untuk sesi browser ini. Jangan menyalin token ke backup, dokumen atau tangkapan layar.",", enter the token for this browser session. Do not copy the token into backups, documents or screenshots."],
["Token API (opsional)","API token (optional)"],
["Simpan token sesi","Save session token"],
["Hapus token sesi","Clear session token"],
["Status token pada tab: Tidak disimpan. Penggunaan jaringan publik tetap membutuhkan identitas pengguna, TLS dan isolasi data proyek.","Token status in this tab: Not saved. Public network use still needs user identity, TLS and project data isolation."],
["Status integrasi saat ini","Current integration status"],
["Subsistem","Subsystem"],
["Aplikasi mobile-first","Mobile-first app"],
["Web responsif & penyimpanan lokal","Responsive web & local persistence"],
["Berfungsi","Working"],
["Input manual, sesi, CSV, sinkronisasi REST ke SQLite lokal","Manual input, sessions, CSV, REST sync to local SQLite"],
["Analitik cepat","Quick analytics"],
["Agregasi dan estimasi heuristik","Aggregation and heuristic estimates"],
["Sintetis ilustratif","Illustrative synthetic"],
["Simulasi SUMO","SUMO simulation"],
["Worker FastAPI + executable eksternal","FastAPI worker + external executable"],
["Memerlukan SUMO","Requires SUMO"],
["Integrasi backend tersedia; perlu GEMINI_API_KEY","Backend integration available; needs GEMINI_API_KEY"],
["Memerlukan key","Requires a key"],
["Perhitungan # bulan dan sensitivitas","# month calculation and sensitivity"],
["Input, tahap, ekspor backup","Input, stages, backup export"],
["Pencarian lokasi, map dan objek sekitar via backend","Location search, map and nearby objects via the backend"],
["Konteks cuaca via backend","Weather context via the backend"],
["Login multi-tenant","Multi-tenant login"],
["Belum tersedia; sinkronisasi SQLite hanya untuk server lokal","Not yet available; SQLite sync is for a local server only"],
["Belum dibuat","Not built yet"],
["MVP ini memprioritaskan pengalaman demonstrasi end-to-end dengan transparansi bukti. Autentikasi organisasi, sinkronisasi multi-perangkat, integrasi kamera, izin pengamatan, dan kalibrasi model jalan harus diselesaikan sebelum pilot operasional.","This MVP prioritises an end-to-end demonstration with evidence transparency. Organisation authentication, multi-device sync, camera integration, observation permits and road model calibration must be completed before an operational pilot."],
["Disimpan hanya di sessionStorage","Stored only in sessionStorage"],
["RUANG KERJA SPASIAL","SPATIAL WORKSPACE"],
["Peta Koridor SIMPUL","SIMPUL Corridor Map"],
["Tinjau lokasi studi, tempatkan zona survei, dan telusuri koordinat dari dokumen observasi.","Review the study location, place survey zones and trace coordinates from observation documents."],
["Tambah dokumen","Add document"],
["FATMAWATI / JAKARTA SELATAN","FATMAWATI / SOUTH JAKARTA"],
["Lokasi yang jelas.","A clear location."],
["Data yang dapat ditelusuri.","Traceable data."],
["Susun konteks spasial sebelum menilai akses dan memilih skenario penataan.","Build the spatial context before assessing access and choosing an arrangement scenario."],
["Peta interaktif belum tersedia","Interactive map not available yet"],
["GPS eksplisit dari PDF","Explicit GPS from PDFs"],
["Zona referensi pengamat","Observer reference zones"],
["Koordinat latitude / longitude","Latitude / longitude coordinates"],
["AREA STUDI","STUDY AREA"],
["Pusat studi","Study centre"],
["Semua titik","All points"],
["Menyiapkan ruang geospasial","Preparing the geospatial workspace"],
["Referensi stasiun: -#, #. Peta dasar memerlukan internet pada browser.","Station reference: -#, #. The base map needs internet access in the browser."],
["Gunakan tautan OpenStreetMap untuk melihat lokasi referensi.","Use the OpenStreetMap link to view the reference location."],
["© OpenStreetMap contributors / Referensi geografis","© OpenStreetMap contributors / Geographic reference"],
["Buka OpenStreetMap ↗","Open OpenStreetMap ↗"],
["Sumber dan layer","Sources and layers"],
["Status setiap penanda tetap terlihat.","Every marker's status stays visible."],
["Stasiun MRT Fatmawati","MRT Fatmawati Station"],
["Referensi OpenStreetMap / verifikasi lapangan diperlukan","OpenStreetMap reference / field verification needed"],
["Zona pengamatan","Observation zones"],
["Koordinat ditetapkan pengamat","Coordinates set by the observer"],
["Koordinat dokumen","Document coordinates"],
["GPS eksplisit / catatan belum diverifikasi","Explicit GPS / records not verified"],
["Petakan zona survei","Map survey zones"],
["Pilih zona, kemudian klik posisi pada peta.","Choose a zone, then click its position on the map."],
["Zona yang akan ditempatkan","Zone to place"],
["Tentukan pada peta","Set on map"],
["# catatan PDF terindeks","# PDF records indexed"],
["Hapus titik zona","Clear zone points"],
["Validasi mengikuti sumber data","Validation follows the data source"],
["Titik zona mewakili lokasi referensi pengamat. Catatan PDF memperoleh pin saat memiliki GPS eksplisit yang valid. Validasi kondisi lalu lintas dilakukan melalui pemeriksaan lapangan.","Zone points represent observer reference locations. PDF records get a pin when they have valid explicit GPS. Traffic conditions are validated through field checks."],
["Peta interaktif kawasan studi SIMPUL","Interactive map of the SIMPUL study area"],
["DATA / BUKTI DOKUMEN","DATA / DOCUMENT EVIDENCE"],
["Pencari Observasi PDF","PDF Observation Finder"],
["Impor laporan observasi yang berizin dan telusuri kategori kendaraan, zona, tanggal, serta jam dari isi dokumen.","Import permitted observation reports and search vehicle category, zone, date and time from the document content."],
["Lihat pada peta","View on map"],
["Batas penggunaan:","Usage limits:"],
["hasil ekstraksi PDF berupa kandidat catatan yang perlu tinjauan manusia. Tidak ada pencarian pelat nomor, pengenalan wajah, identifikasi pemilik kendaraan, ataupun lokasi kendaraan secara langsung.","PDF extraction results are candidate records that need human review. There is no license plate search, face recognition, vehicle owner identification or live vehicle location."],
["DOKUMEN TERAKHIR","LATEST DOCUMENT"],
["Belum ada PDF","No PDF yet"],
["Unggah laporan observasi yang mengandung waktu, zona, dan jenis kendaraan","Upload an observation report containing time, zone and vehicle type"],
["BELUM DIIMPOR","NOT IMPORTED"],
["# / Unggah laporan PDF","# / Upload PDF report"],
["Maksimum # MB dan # halaman. Sistem membaca text layer; OpenOCR opsional untuk PDF hasil scan.","Maximum # MB and # pages. The system reads the text layer; OpenOCR is optional for scanned PDFs."],
["Pilih PDF laporan survei","Choose a survey report PDF"],
["Jangan unggah laporan yang memuat identitas pribadi atau nomor pelat.","Do not upload reports containing personal identities or plate numbers."],
["Impor & indeks dokumen","Import & index document"],
["Format yang bisa ditemukan","Recognised formats"],
["SIMPUL tidak mengisi nilai yang tidak tercantum di dokumen. Informasi tanpa koordinat tetap bisa dicari, tetapi tidak diberi pin kendaraan pada peta.","SIMPUL never fills in values that are not in the document. Information without coordinates can still be searched but gets no vehicle pin on the map."],
["# / Status ekstraksi","# / Extraction status"],
["Dapat digunakan secara lokal pada FastAPI; tidak mengirim PDF ke penyedia cloud.","Works locally on FastAPI; PDFs are not sent to cloud providers."],
["Pemrosesan dasar memakai PyMuPDF.","Basic processing uses PyMuPDF."],
["OpenOCR (opsional)","OpenOCR (optional)"],
["Untuk halaman scan ketika CLI telah dipasang dan operator mengaktifkannya.","For scanned pages once the CLI is installed and the operator enables it."],
["Indeks catatan","Record index"],
["Hanya tanggal, jam, zona, jenis, warna, dan GPS yang tercatat. Bukti diberi halaman dan nomor baris.","Only date, time, zone, type, colour and GPS are recorded. Evidence is tagged with page and line numbers."],
["Jika server tidak berjalan, unggahan tidak diproses. File PDF tidak disimpan setelah ekstraksi; indeks terstruktur disimpan di SQLite backend lokal.","If the server is not running, uploads are not processed. PDF files are not kept after extraction; the structured index is stored in the local backend SQLite."],
["Periksa status API/OCR","Check API/OCR status"],
["# / Cari catatan kendaraan","# / Search vehicle records"],
["Pencarian pada dokumen yang Anda unggah, bukan sistem pelacakan langsung.","Searches the documents you upload, not a live tracking system."],
["# cocok","# matches"],
["Kategori / tipe","Category / type"],
["Warna","Colour"],
["Tanggal","Date"],
["Mulai jam (WIB)","From time (WIB)"],
["Sampai jam (WIB)","To time (WIB)"],
["Cari","Search"],
["Atur ulang","Reset"],
["Belum ada hasil yang cocok","No matching results yet"],
["Impor PDF observasi dengan struktur yang didukung, atau ubah filter. Hasil kosong tidak membuktikan kendaraan tidak berada di lokasi.","Import an observation PDF with a supported structure, or change the filters. Empty results do not prove a vehicle was not at the location."],
["Seluruh catatan merupakan hasil ekstraksi otomatis berstatus BELUM DIVERIFIKASI.","All records are automatic extraction results with UNVERIFIED status."],
["Ekspor hasil JSON","Export JSON results"],
["Mobil / sedan","Car / sedan"],
["Hitam","Black"],
["PEMECAHAN MASALAH / TRANSPORTASI","PROBLEM SOLVING / TRANSPORTASI"],
["PROBLEM SOLVING / TRANSPORTASI","PROBLEM SOLVING / TRANSPORTATION"],
["OPERASI / KERJA LAPANGAN MOBILE","OPERASI / MOBILE FIELDWORK"],
["OPERASI / MOBILE FIELDWORK","OPERATIONS / MOBILE FIELDWORK"],
["OPSIONAL / API","OPTIONAL / API"],
["Rencana Survei & Cakupan","Rencana Survei & Coverage"],
["Rencana Survei & Coverage","Survey Plan & Coverage"],
["OPERASI / OBSERVABILITAS DATA","OPERASI / DATA OBSERVABILITY"],
["OPERASI / DATA OBSERVABILITY","OPERATIONS / DATA OBSERVABILITY"],
["SIMPUL / ALIRAN DATA","SIMPUL / DATA STREAM"],
["OPERASI / RUANG TINJAUAN","OPERASI / REVIEW WORKSPACE"],
["OPERASI / REVIEW WORKSPACE","OPERATIONS / REVIEW WORKSPACE"],
["# / Observasi","# / Observation"],
["LAB KLASIFIKASI / BERBASIS ATURAN","CLASSIFIER LAB / BERBASIS ATURAN"],
["CLASSIFIER LAB / BERBASIS ATURAN","CLASSIFIER LAB / RULE-BASED"],
["OPENOSINT / GDELT GKG / HANYA PASIF","OPENOSINT / GDELT GKG / PASSIVE ONLY"],
["Lalu lintas / mobilitas","Traffic / mobility"],
["MEKANISME / BUKTI LAPANGAN","MEKANISME / FIELD EVIDENCE"],
["MEKANISME / FIELD EVIDENCE","MECHANISM / FIELD EVIDENCE"],
["Arus Lalu Lintas Langsung","Traffic Flow Live"],
["Geocoding terbalik","Reverse geocoding"],
["REKAYASA / ALUR KEPUTUSAN","REKAYASA / DECISION WORKFLOW"],
["REKAYASA / DECISION WORKFLOW","ENGINEERING / DECISION WORKFLOW"],
["STATUS BUKTI","STATUS EVIDENCE"],
["STATUS EVIDENCE","EVIDENCE STATUS"],
["Pendapatan non-berulang","Revenue non-berulang"],
["Revenue non-berulang","Non-recurring revenue"],
["Pilot berbayar","Paid pilot"],
["Konsultasi per proyek","Consulting per proyek"],
["Consulting per proyek","Consulting per project"],
["PENEMUAN KEBUTUHAN","DISCOVERY"],
["Standar & Kualitas Bukti","Standar & Evidence Quality"],
["Standar & Evidence Quality","Standards & Evidence Quality"],
["BATAS KEPUTUSAN / REGULASI INDONESIA","DECISION GUARDRAILS / REGULASI INDONESIA"],
["DECISION GUARDRAILS / REGULASI INDONESIA","DECISION GUARDRAILS / INDONESIAN REGULATIONS"],
["Tinjauan manusia tetap wajib.","Human review tetap wajib."],
["Human review tetap wajib.","Human review is still required."],
["Laporan & Ekspor","Reports & Export"],
["Data kerja lapangan","Data fieldwork"],
["Data fieldwork","Fieldwork data"],
["Lapisan teks PDF","PDF text layer"],
["Monitoring & log data","Monitoring & data log"],
["Browser / HP","Browser / Phone"],
["HP / PWA","Phone / PWA"],
["OSM, ORS, cuaca, Gemini, SQLite","OSM, ORS, weather, Gemini, SQLite"],
["Penyedia / DB","Provider / DB"],
["INFLUXDB / DERET WAKTU","INFLUXDB / TIME SERIES"],
["GRAFANA / VISUALISASI","GRAFANA / VISUALIZATION"],
["Sesi observasi dimulai di Zona A","Observation session started in Zone A"],
["Sesi observasi dimulai di Zona B","Observation session started in Zone B"],
["Sesi observasi dimulai di Zona C","Observation session started in Zone C"],
["Sesi observasi dimulai di","Observation session started in"],
["Sesi observasi diakhiri","Observation session ended"],
["SUMO gagal","SUMO failed"],
["Lokasi tidak valid.","Invalid location."],
["Pilih lokasi terlebih dahulu.","Choose a location first."],
["Fasilitas dari Overpass berhasil dimuat","Facilities from Overpass loaded"],
["Data TomTom berhasil dimuat","TomTom data loaded"],
["API gagal diproses","API request failed"],
["berhasil dimuat.","loaded successfully."],
["Pilih lokasi studi terlebih dahulu.","Choose a study location first."],
["Hasil berita publik lokal dihapus","Local public news results cleared"],
["Impor gagal.","Import failed."],
["Impor PDF gagal:","PDF import failed:"],
["Status OCR diperbarui","OCR status updated"],
["Tidak ada data ilustratif","No illustrative data"],
["Tahap prospek diperbarui","Prospect stage updated"],
["Prospek dihapus","Prospect deleted"],
["Sesi tidak dapat diterima:","Session cannot be accepted:"],
["Status review tidak valid.","Invalid review status."],
["disimpan sebagai pilihan pengamat","saved as the observer's choice"],
["interval pengamatan manual ke backend lokal?","manual observation intervals to the local backend?"],
["sudah ada.","already exists."],
["dikirim ke InfluxDB","sent to InfluxDB"],
["pengamatan terkirim ke InfluxDB","observations sent to InfluxDB"],
["lokasi dari OpenStreetMap ditampilkan","locations from OpenStreetMap shown"],
["rekaman manual ke SQLite pada server lokal? Data sintetis tidak akan dikirim.","manual records to SQLite on the local server? Synthetic data will not be sent."],
["rekaman baru ditarik dari SQLite","new records fetched from SQLite"],
["lokasi berita, bukan bukti pelanggaran","news locations, not evidence of violations"],
["konteks berita ditemukan, perlu verifikasi sumber","news context found, sources need verification"],
["kandidat tanpa data identitas","candidates without identity data"],
["kejadian sintetis? Rekaman manual tetap tersimpan.","synthetic events? Manual records stay saved."],
["dicatat di","recorded in"],
["Catatan pemeriksaan kejadian","Event inspection note"],
["harus bilangan bulat antara","must be a whole number between"],
["menit ditambahkan untuk","minutes added for"],
["Belum ada kejadian.","No events yet."],
["Menghitung # menit simulasi untuk tiap skenario…","Computing # minutes of simulation for each scenario…"],
["berhenti di","stopped in"],
["km/jam di","km/h in"],
["Melambat untuk berhenti di","Slowing to stop in"],
["di jalur A#","in the A# lane"],
["SIMULASI #D ·","#D SIMULATION ·"],
["Simulasi # menit per skenario ·","# minute simulation per scenario ·"],
["kend/jam ·","veh/h ·"],
["% naik-turun penumpang. Ilustratif, belum dikalibrasi dengan data lapangan Fatmawati.","% passenger pickup/drop-off. Illustrative, not calibrated with Fatmawati field data."],
["Ojol ditaruh berhenti di lajur kiri (x","Ride-hail placed stopped in the left lane (x"],
["Skenario diganti ke","Scenario changed to"],
["Volume diubah ke","Volume changed to"],
["Naik-turun penumpang diubah ke","Passenger pickup/drop-off changed to"],
[". Tekan Ulang untuk kembali ke #D.",". Press Reset to return to #D."],
["Tidak diketahui","Unknown"],
["Belum ada","None yet"],
["kejadian melewati ambang","events over the threshold"],
["kendaraan berhenti teramati","stopped vehicles observed"],
["pasangan skenario–zona–periode","scenario–zone–period pairs"],
["/ Titik referensi yang ditetapkan pengamat.","/ Reference point set by the observer."],
["Catatan PDF / Status: belum diverifikasi.","PDF record / Status: not verified."],
["Periode belum diberi label","Period not labelled yet"],
["Sesi belum selesai atau timestamp tidak sah","Session not finished or invalid timestamp"],
["Durasi di luar batas protokol","Duration outside protocol limits"],
["kejadian terhubung memiliki zona atau waktu di luar sesi","linked events have a zone or time outside the session"],
["slot observasi masih belum terpenuhi.","observation slots still unfilled."],
["sesi manual belum memenuhi seluruh kriteria.","manual sessions do not meet all criteria yet."],
["Kategori data","Data category"],
["rekaman memiliki timestamp tidak valid atau tanpa zona waktu.","records have an invalid timestamp or no time zone."],
["interval memiliki nilai numerik di luar kontrak input.","intervals have numeric values outside the input contract."],
["laporan menunggu dan","waiting reports and"],
["durasi di atas ambang analitis","durations above the analytical threshold"],
["kejadian pada filter ini.","events in this filter."],
["laporan lajur terhalang.","blocked lane reports."],
["Negatif pada model","Negative in the model"],
["/ lokasi","/ site"],
["AI belum terhubung","AI not connected"],
["Simulasi #D sintetis siap diputar","Synthetic #D simulation ready to play"],
["SIMULASI #D · SINTETIS","#D SIMULATION · SYNTHETIC"],
["AI terhubung","AI connected"],
["Alasan dan tindakan berikutnya","Reason and next action"],
["Tinjauan bukan penindakan","Review is not enforcement"],
["Status internal tidak menyatakan pelanggaran, persetujuan kepolisian, atau laporan yang sudah dikirim.","Internal status does not state a violation, police approval or a submitted report."],
["Simpan catatan review","Save review note"],
["Lokasi berhasil ditemukan","Location found"],
["Pratinjau koordinat - bukan geometri jalan","Coordinate preview - not road geometry"],
["© OpenStreetMap contributors - Data komunitas","© OpenStreetMap contributors - Community data"],
["Kecepatan saat ini","Current speed"],
["TomTom Traffic Flow - Snapshot segmen terdekat. Bukan jumlah kendaraan atau bukti hasil intervensi.","TomTom Traffic Flow - Snapshot of the nearest segment. Not a vehicle count or evidence of intervention results."],
["Asal data","Data origin"],
["LOKASI TERPILIH","SELECTED LOCATION"],
["waktu tidak tersedia","time unavailable"],
["WIB. Data prakiraan/kondisi model, bukan pengamatan survei.","WIB. Forecast/model conditions, not survey observations."],
["entitas OSM ditemukan - cakupan tidak dijamin lengkap.","OSM entities found - coverage is not guaranteed complete."],
["Visualisasi geometri API dalam koordinat relatif. Bukan foto atau observasi lapangan.","API geometry visualised in relative coordinates. Not a photo or field observation."],
["Probabilitas dan jumlah hujan per jam adalah prakiraan model, bukan observasi aktual.","Hourly rain probability and amount are model forecasts, not actual observations."],
["Elevasi DEM tidak dapat menentukan kemiringan trotoar atau akses kursi roda.","DEM elevation cannot determine sidewalk slope or wheelchair access."],
["Isi otomatis tujuan dari fasilitas OSM di dekat studi:","Autofill the destination from OSM facilities near the study:"],
["(WGS#). Semua sumber ditampilkan sesuai metode dan keterbatasan masing-masing.","(WGS#). Every source is shown with its own method and limitations."],
["Belum ada indikator masalah pada data yang tercatat. Ini bukan bukti bahwa koridor bebas hambatan.","No problem indicators in the recorded data yet. This is not evidence that the corridor is obstruction-free."],
["Tambah pengamatan interval","Add interval observation"],
["Fase pengamatan","Observation phase"],
["Durasi pengamatan (menit)","Observation duration (minutes)"],
["Kendaraan lewat (unit)","Passing vehicles (units)"],
["Kendaraan berhenti (unit)","Stopped vehicles (units)"],
["Antrean maksimum (kendaraan)","Maximum queue (vehicles)"],
["Keterangan pengamatan","Observation notes"],
["tidak tersedia","not available"],
["belum aktif","not active"],
["Tidak dicatat","Not recorded"],
["GPS dari PDF","GPS from PDF"],
["Simulasi di server","Server-side simulation"],
["API + Basis data","API + Database"],
["Catat pilihan tim","Record team choice"],
["Pilot terencana (perlu izin)","Planned pilot (needs a permit)"],
["Alasan berbasis bukti / risiko yang masih terbuka","Evidence-based reasons / open risks"],
["Menyimpan keputusan ini tidak menyatakan intervensi sudah diizinkan atau diterapkan. Hanya catatan kajian tim.","Saving this decision does not mean the intervention is permitted or implemented. It is only a team study note."],
["kombinasi zona–periode dapat dibandingkan","zone–period combinations can be compared"],
["Gemini / Hasil belum tervalidasi","Gemini / Results not validated"],
["kejadian manual - memerlukan review manusia","manual events - need human review"],
["parameter tersimpan","parameters saved"],
["skor terendah, tidak mengikat","lowest score, non-binding"],
["Tidak tersedia","Not available"],
["Belum tersedia","Not available yet"],
["Belum diatur","Not set"],
["PERLU SETUP","NEEDS SETUP"],
["integrasi - Kredensial hanya di backend","integrations - Credentials only on the backend"],
["Belum ada kejadian pada filter ini","No events in this filter yet"],
["Pilih semua sumber atau mulai sesi observasi manual.","Choose all sources or start a manual observation session."],
["Belum ada kejadian yang sesuai filter.","No events match the filter yet."],
["Tidak ada peringatan data dasar","No basic data warnings"],
["Periksa validitas dan konsistensi secara terpisah sebelum menarik kesimpulan.","Check validity and consistency separately before drawing conclusions."],
["Belum ada data","No data yet"],
["Sesi aktif","Active session"],
["event manual tersimpan","manual events saved"],
["Catat aktivitas kendaraan","Record vehicle activity"],
["Kategori kendaraan","Vehicle category"],
["Durasi berhenti (detik)","Stop duration (seconds)"],
["PENANDA OPERASIONAL / PENGAMATAN","OPERATIONAL MARKERS / OBSERVATION"],
["Kondisi lokasi / rambu","Location / sign condition"],
["Jangan masukkan nomor pelat, nama atau identitas pribadi.","Do not enter plate numbers, names or personal identities."],
["Lajur kendaraan terhalang?","Vehicle lane blocked?"],
["Rambu/fasilitas sudah dicek langsung oleh pengamat","Signs/facilities checked in person by the observer"],
["Memerlukan ID referensi yang ditulis di atas.","Requires the reference ID written above."],
["Timestamp dicatat otomatis saat disimpan. Data berlabel MANUAL dan tersimpan pada perangkat ini.","The timestamp is recorded automatically on save. Data is labelled MANUAL and stored on this device."],
["Periode belum dilabeli","Period not labelled"],
["Sumber telah dihapus. Tidak dapat diverifikasi secara mandiri.","The source has been deleted. It cannot be verified independently."],
["Kejadian manual P#/P#","Manual P#/P# event"],
["Tindakan yang akan diperiksa","Action to be checked"],
["Identitas pribadi dan nomor kendaraan tidak diperlukan. Membuat kasus tidak otomatis menghubungi polisi.","Personal identities and vehicle numbers are not needed. Creating a case does not contact the police automatically."],
["Simpan tindak lanjut","Save follow-up"],
["Temuan, alasan perubahan atau hasil pemeriksaan","Findings, reason for change or inspection result"],
["Riwayat perubahan dipertahankan di browser. Status selesai bukan persetujuan hukum.","The change history is kept in the browser. A done status is not legal approval."],
["SUMBER KEJADIAN TIDAK TERSEDIA","EVENT SOURCE UNAVAILABLE"],
["SUDAH DITUGASKAN","ALREADY ASSIGNED"],
["Dari mana antrean bermula?","Where does the queue start?"],
["# detik · # bab · bisa dijeda","# seconds · # chapters · pause anytime"],
["CEK DI LAPANGAN","CHECK IN THE FIELD"],
["Pilih bab demo","Choose a demo chapter"],
["Terpasang dan diizinkan","Installed and permitted"],
["(Judul tidak tersedia)","(Title unavailable)"],
["menit dari","minutes of"],
["menit diminta.","minutes requested."],
["Tidak ditemukan masalah data yang dapat diverifikasi otomatis.","No automatically verifiable data problems found."],
["Cakupan survei dan interval baseline terpenuhi. Lanjutkan kalibrasi dan validasi terpisah.","Survey coverage and baseline intervals are met. Continue with separate calibration and validation."],
["Zona / periode","Zone / period"],
["Belum dinilai","Not assessed"],
["Diterima untuk matriks","Accepted for the matrix"],
["Perlu observasi ulang","Needs re-observation"],
["Saya telah memastikan tidak ada kejadian selama sesi (jika hitungan #)","I confirmed there were no events during the session (if the count is #)"],
["Status diterima tidak akan dihitung jika durasi, zona, atau periode tidak sesuai. Review ini bukan tanda tangan otoritas.","An accepted status is not counted if the duration, zone or period does not match. This review is not an authority's signature."],
["Simpan pemeriksaan","Save check"],
["Belum dilabeli","Not labelled"],
["Periode tidak diketahui","Unknown period"],
["Durasi belum diketahui","Duration unknown"],
["SESI MANUAL","MANUAL SESSION"],
["Belum ada zona dengan kejadian sesuai filter.","No zones with events matching the filter yet."],
["Tidak ada kejadian untuk filter ini. Catat observasi manual atau pilih data ilustratif.","No events for this filter. Record a manual observation or choose illustrative data."],
["OBSERVASI MANUAL / BELUM DIVERIFIKASI","MANUAL OBSERVATION / NOT VERIFIED"],
["laporan hambatan","obstruction reports"],
["Simpan","Save"],
["Batal","Cancel"],
["Tutup","Close"],
["Kembali","Back"],
["Lanjut","Next"],
["Ya","Yes"],
["Tidak","No"],
["Ubah","Change"],
["Kirim","Send"],
["Muat ulang","Reload"],
["Memuat…","Loading…"],
["Memuat...","Loading..."],
["Gagal","Failed"],
["Berhasil","Success"],
["Tersimpan","Saved"],
["Data tersimpan","Data saved"],
["Proyek disimpan","Project saved"],
["Protokol disimpan","Protocol saved"],
["Kejadian disimpan","Event saved"],
["Kejadian dihapus","Event deleted"],
["Backup diunduh","Backup downloaded"],
["Data dipulihkan","Data restored"],
["Keputusan disimpan","Decision saved"],
["Interval disimpan","Interval saved"],
["Tindak lanjut disimpan","Follow-up saved"],
["Catatan review disimpan","Review note saved"],
["Prospek ditambahkan","Prospect added"],
["Tambah prospek baru","Add new prospect"],
["Nama organisasi","Organisation name"],
["Jenis organisasi","Organisation type"],
["Catatan","Notes"],
["Zona kejadian","Event zone"],
["Jenis aktivitas","Activity type"],
["Jenis kendaraan","Vehicle type"],
["Lainnya","Other"],
["Truk","Truck"],
["Taksi","Taxi"],
["Ojek online","Ride-hailing motorcycle"],
["Mobil online","Ride-hailing car"],
["Mobil pribadi","Private car"],
["Motor pribadi","Private motorcycle"],
["Angkot","Minibus (angkot)"],
["Zona A · dilarang berhenti","Zone A · no stopping"],
["Zona B · dilarang berhenti","Zone B · no stopping"],
["Zona C · dilarang berhenti","Zone C · no stopping"],
["Stasiun MRT Fatmawati · layang ±# m","MRT Fatmawati Station · elevated ±# m"],
["Lajur khusus kendaraan kecil","Small-vehicle lane"],
["Halte Transjakarta","Transjakarta bus stop"],
["Jalan arteri sisi stasiun · dianalisis","Station-side arterial road · analysed"],
["Tol JORR · tidak dianalisis","JORR toll road · not analysed"],
["Arah Lebak Bulus ←","To Lebak Bulus ←"],
["Penyempitan · akses tol","Narrowing · toll access"],
["Jalur khusus jemput (A#)","Dedicated pickup lane (A#)"],
["Jalur MRT → Cipete Raya","MRT line → Cipete Raya"],
["# frame/dtk","# frames/s"],
["Titik pengamat","Observer point"],
["Posisi default di bawah stasiun","Default position under the station"],
["Kembalikan posisi default","Restore default positions"],
["Buka CCTV AI","Open CCTV AI"],
["Buka log data","Open data log"],
["Zona A / Lajur kiri Jl. R.A. Kartini di bawah Stasiun MRT Fatmawati. Posisi skematis dari model #D SIMPUL; perlu verifikasi lapangan.","Zone A / Left lane of Jl. R.A. Kartini under MRT Fatmawati Station. Schematic position from the SIMPUL #D model; verify on site."],
["Zona B / Lajur kiri Jl. R.A. Kartini di bawah Stasiun MRT Fatmawati. Posisi skematis dari model #D SIMPUL; perlu verifikasi lapangan.","Zone B / Left lane of Jl. R.A. Kartini under MRT Fatmawati Station. Schematic position from the SIMPUL #D model; verify on site."],
["Zona C / Lajur kiri Jl. R.A. Kartini di bawah Stasiun MRT Fatmawati. Posisi skematis dari model #D SIMPUL; perlu verifikasi lapangan.","Zone C / Left lane of Jl. R.A. Kartini under MRT Fatmawati Station. Schematic position from the SIMPUL #D model; verify on site."],
["Zona A / Titik referensi yang ditetapkan pengamat.","Zone A / Reference point set by the observer."],
["Zona B / Titik referensi yang ditetapkan pengamat.","Zone B / Reference point set by the observer."],
["Zona C / Titik referensi yang ditetapkan pengamat.","Zone C / Reference point set by the observer."],
["AI CCTV mendeteksi dan menghitung kendaraan serta durasi berhenti secara otomatis per zona, tanpa plat nomor dan wajah.","The CCTV AI detects and counts vehicles and stop durations automatically per zone, without license plates or faces."],
["MRT Fatmawati / Referensi OpenStreetMap. Verifikasi lapangan diperlukan.","MRT Fatmawati / OpenStreetMap reference. Field verification required."],
["Buka CCTV publik Jakarta","Open Jakarta public CCTV"],
["Peta dasar terhubung","Base map connected"],
["Peta dasar dimuat sebagian","Base map partially loaded"],
["Peta dasar memerlukan koneksi internet","The base map needs an internet connection"],
["Memuat peta dasar","Loading base map"],
["Menunggu koneksi peta dasar","Waiting for the base map connection"],
["Menyiapkan peta interaktif","Preparing the interactive map"],
["Default di bawah stasiun; dapat dipindah pengamat","Default under the station; observers can move them"],
["Data interval (volume, antrean, akses) akan terisi otomatis dari deteksi CCTV AI.","Interval data (volume, queue, access) will be filled automatically from CCTV AI detections."],
["Dari data kejadian yang tersimpan. Periksa posisi dan waktu terhadap arus utama.","From stored event data. Check position and timing against the main flow."],
["Hubungkan CCTV AI untuk mengisi data jam sibuk dan non-sibuk.","Connect the CCTV AI to fill in peak and off-peak data."],
["Telusuri sumber hambatan kendaraan yang menjemput, menurunkan, dan menunggu penumpang berdasarkan data interval dari deteksi CCTV AI.","Trace the sources of obstruction from vehicles picking up, dropping off and waiting for passengers, based on interval data from CCTV AI detections."],
["Lihat deteksi CCTV AI","View CCTV AI detections"],
["baseline di bawah menghitung data interval yang masuk ke SIMPUL; nantinya terisi otomatis dari deteksi CCTV AI. Data sintetis delapan kejadian dari versi awal","the baseline below counts interval data received by SIMPUL; it will be filled automatically from CCTV AI detections. The eight synthetic events from the early version are"],
["kejadian/jam","events/hour"],
["Belum ada baseline. Data interval dari CCTV AI akan menampilkan zona yang memerlukan perhatian.","No baseline yet. Interval data from the CCTV AI will show which zones need attention."],
["Ledger interval data","Interval data ledger"],
["Fase baseline dan tindak lanjut dicatat terpisah. Sumber utama: deteksi CCTV AI.","Baseline and follow-up phases are stored separately. Main source: CCTV AI detections."],
["Belum ada interval data. Hubungkan CCTV AI untuk mengisi volume, antrean, dan akses per zona.","No interval data yet. Connect the CCTV AI to fill in volume, queue and access per zone."],
["Kelengkapan data interval sebelum dan sesudah intervensi.","Completeness of interval data before and after intervention."],
["Untuk tim AI: format data interval","For the AI team: interval data format"],
["Model CCTV AI mengirim ringkasan per zona dan periode (volume lewat, kendaraan berhenti, antrean maksimum, jarak akses). Tombol di bawah hanya untuk menguji format data, bukan pencatatan lapangan.","The CCTV AI model sends a summary per zone and period (passing volume, stopped vehicles, maximum queue, access distance). The button below is only for testing the data format, not for field recording."],
["Masukkan interval uji","Enter test interval"],
["Data dari CCTV AI","Data from CCTV AI"],
["# baseline; # follow-up A#. Data interval nantinya terisi otomatis dari deteksi CCTV AI.","# baseline; # follow-up A#. Interval data will be filled automatically from CCTV AI detections."],
["# interval baseline dan # tindak lanjut. Kalibrasi lokal SUMO belum dibuktikan.","# baseline and # follow-up intervals. Local SUMO calibration not yet proven."],
["CCTV AI mengumpulkan volume, dwell, antrean, dan akses pada jam sibuk serta non-sibuk.","The CCTV AI collects volume, dwell, queue and access in peak and off-peak hours."],
["Cocokkan SUMO dengan data CCTV AI pada periode terpisah; ulang beberapa seed.","Match SUMO to CCTV AI data from a separate period; repeat several seeds."],
["Bandingkan deteksi CCTV AI pada zona dan periode setara setelah intervensi.","Compare CCTV AI detections in equivalent zones and periods after the intervention."],
["Sebutkan sumber data, batas akses, dan ketidakpastian.","State the data source, access limits and uncertainty."],
["Deteksi CCTV AI","CCTV AI detection"],
["tidak boleh dihitung sebagai bukti tidak terjadi hambatan. Ini adalah indikator dari data kejadian, belum pembuktian kausal.","must not be counted as evidence that no obstruction occurred. These are indicators from event data, not causal proof."],
["DETEKSI CCTV AI / BELUM DIVERIFIKASI","CCTV AI DETECTION / NOT VERIFIED"],
["Data dari deteksi CCTV AI; dampak dan aturan masih memerlukan pemeriksaan.","Data from CCTV AI detections; impact and rules still need checking."],
["Buka diagnosis","Open diagnosis"],
["Model demonstrasi memakai pendekatan matematis sederhana, belum divalidasi dengan data CCTV AI di lokasi. Angka bukan pengukuran dampak lalu lintas.","The demonstration model uses a simple mathematical approach and is not yet validated with on-site CCTV AI data. The figures are not traffic impact measurements."],
["Sintetis; CCTV AI belum terhubung","Synthetic; CCTV AI not connected yet"],
["Rekaman CCTV atau video di tiga zona bawah stasiun","CCTV or video footage of the three zones under the station"],
["Jumlah kendaraan, durasi berhenti, dan antrean per zona secara otomatis.","Vehicle counts, stop durations and queues per zone, automatically."],
["Simulasi 3D berfungsi; model AI tim sedang diintegrasikan","3D simulation works; the team's AI model is being integrated"],
["Deteksi CCTV AI yang sudah teragregasi per zona","CCTV AI detections aggregated per zone"],
["Hasil skenario, asumsi, dan data deteksi CCTV AI","Scenario results, assumptions and CCTV AI detection data"],
["Target proposal; butuh periode validasi terpisah","Proposal target; needs a separate validation period"],
["Baseline sebelum intervensi. Harus dikalibrasi terhadap deteksi CCTV AI.","Baseline before intervention. Must be calibrated against CCTV AI detections."],
["Jumlah dan durasi berhenti kendaraan dari model AI; hanya tampilan langsung sampai model tim terhubung.","Vehicle counts and stop durations from the AI model; live display only until the team's model is connected."],
["Hubungkan model CCTV AI ke tiga zona di bawah stasiun. Tentukan jam sibuk dan izin penggunaan rekaman CCTV terlebih dahulu.","Connect the CCTV AI model to the three zones under the station. Decide peak hours and CCTV footage permissions first."],
["Minta pengelola meninjau skenario dan akses pejalan kaki. Bandingkan waktu analisis dengan dan tanpa otomasi SIMPUL.","Ask managers to review the scenarios and pedestrian access. Compare analysis time with and without SIMPUL automation."],
["aplikasi berfungsi untuk simulasi #D CCTV AI, penyajian data, integrasi kontekstual yang terkonfigurasi, demonstrasi skenario, dan ekspor. Model deteksi AI tim sedang diintegrasikan; model Fatmawati terkalibrasi, sistem multi-organisasi, serta pengambilan keputusan resmi belum tersedia.","the app works for the #D CCTV AI simulation, data presentation, configured contextual integrations, scenario demonstration and export. The team's AI detection model is being integrated; a calibrated Fatmawati model, a multi-organisation system and official decision-making are not yet available."],
["# nyata; # sintetis","# real; # synthetic"],
["Kategori menunggu nantinya berasal dari klasifikasi CCTV AI; saat ini dari data contoh.","The waiting category will come from CCTV AI classification; for now it comes from sample data."],
["Distribusi zona perlu dibandingkan pada durasi rekaman yang setara.","Zone distribution needs comparing over equivalent footage durations."],
["Analisis hanya menggunakan agregat kejadian (tanpa foto, video, atau identitas). Perlu kunci GEMINI_API_KEY di server. Hasil AI adalah interpretasi yang belum diverifikasi.","The analysis uses only event aggregates (no photos, video or identities). Needs a GEMINI_API_KEY on the server. AI output is an unverified interpretation."],
["kejadian - memerlukan review manusia","events - need human review"],
["# catatan; # nyata","# records; # real"],
["Validasi pada periode terpisah","Validate on a separate period"],
["Simpan dan tarik data deteksi secara eksplisit.","Explicitly save and fetch detection data."],
["Data deteksi sebagai time-series dengan antrean tahan-gagal.","Detection data as time series with a fault-tolerant queue."],
["Cari lokasi nyata; dipanggil saat diminta dan sesuai kebijakan rate limit.","Search real locations; called on request and within the rate-limit policy."],
["Cuaca historis untuk periode rekaman.","Historical weather for the footage period."],
["Tinjau lokasi studi dan posisi tiga zona deteksi CCTV AI di bawah Stasiun MRT Fatmawati.","Review the study location and the three CCTV AI detection zones under MRT Fatmawati Station."],
["Zona deteksi CCTV AI","CCTV AI detection zones"],
["Default di bawah stasiun; posisi dapat disesuaikan","Default under the station; positions can be adjusted"],
["Atur posisi zona","Adjust zone positions"],
["Posisi diubah","Position adjusted"],
["Titik zona menandai area yang dipantau CCTV AI. Posisinya skematis dari model #D; kondisi lalu lintas tetap divalidasi melalui pemeriksaan lapangan.","Zone points mark the areas monitored by the CCTV AI. Positions are schematic from the #D model; traffic conditions are still validated through site checks."],
["Zona A / Posisi zona yang disesuaikan pengguna.","Zone A / Zone position adjusted by the user."],
["Zona B / Posisi zona yang disesuaikan pengguna.","Zone B / Zone position adjusted by the user."],
["Zona C / Posisi zona yang disesuaikan pengguna.","Zone C / Zone position adjusted by the user."],
["laporan memuat catatan sintetis dan/atau deteksi CCTV AI, simulasi ilustratif atau SUMO demo. Dokumen ini belum setara dengan hasil kajian terkalibrasi.","the report contains synthetic records and/or CCTV AI detections, illustrative simulation or demo SUMO. This document is not equivalent to calibrated study results."],
["Untuk pertukaran dengan analis atau institusi lain, gunakan evidence bundle (UTC, unit SI, provenance, data deteksi) dan GeoJSON untuk titik referensi lokasi proyek. Keduanya tidak mengklaim validasi lapangan.","For exchange with analysts or other institutions, use the evidence bundle (UTC, SI units, provenance, detection data) and GeoJSON for the project location reference point. Neither claims field validation."],
["Data nyata","Real data"],
["Model CCTV AI belum diuji nilai F#-nya. Perlu ground truth dan anotasi independen.","The CCTV AI model's F# score has not been tested yet. Ground truth and independent annotation are needed."],
["Membantu tim memahami pemberitaan area transit sambil mempertahankan perbedaan antara sumber publik, observasi primer, dan keputusan pemeriksa.","Helps the team understand news about the transit area while keeping public sources, primary data and reviewer decisions distinct."],
["Deteksi kendaraan tetap berasal dari CCTV AI, bukan dari berita.","Vehicle detection still comes from the CCTV AI, not from news."],
["Tim dapat membuka sumber asli untuk verifikasi.","The team can open the original source for verification."],
["Jangan gabungkan data prakiraan, pemodelan, metadata peta, dan deteksi CCTV AI menjadi satu metrik tanpa penanda sumber. Data-data di atas hanya mendukung konteks dan penyusunan hipotesis. Kalibrasi terhadap deteksi CCTV AI tetap dibutuhkan.","Do not combine forecasts, modelling, map metadata and CCTV AI detections into one metric without source labels. The data above only supports context and hypothesis building. Calibration against CCTV AI detections is still required."],
["Observasi CCTV AI","CCTV AI observation"],
["DATA INTERVAL","INTERVAL DATA"],
["# menit data","# minutes of data"],
["Evaluasi dampak dari data CCTV AI, bukan asumsi","Evaluate impact from CCTV AI data, not assumption"],
["Belum ada pasangan data sebelum dan sesudah pada zona + periode yang sama","No before-and-after data pairs in the same zone + period yet"],
["Model #D dibangun dari foto dan dimensi asli Stasiun MRT Fatmawati (# m × # m). Angka simulasi belum dikalibrasi dan siap dikalibrasi dengan rekaman CCTV. AI hanya menghitung jenis kendaraan dan durasi berhenti, tanpa plat nomor dan wajah.","The #D model is built from photos and the real dimensions of MRT Fatmawati Station (# m × # m). Simulation figures are not yet calibrated and are ready to calibrate with CCTV footage. The AI only counts vehicle types and stop durations, without license plates or faces."],
["SIMULASI #D · FATMAWATI","#D SIMULATION · FATMAWATI"],
["Simulasi #D Fatmawati siap diputar","Fatmawati #D simulation ready to play"],
["AI virtual · simulasi lalu lintas Fatmawati","Virtual AI · Fatmawati traffic simulation"],
["Simulasi Fatmawati","Fatmawati simulation"],
["SIMULASI FATMAWATI / SIAP DATA CCTV","FATMAWATI SIMULATION / READY FOR CCTV DATA"],
["Angka di bawah berasal dari skenario simulasi dan akan diganti otomatis oleh deteksi CCTV AI.","The figures below come from the simulation scenario and will be replaced automatically by CCTV AI detections."],
["baseline di bawah menghitung data interval yang masuk ke SIMPUL; nantinya terisi otomatis dari deteksi CCTV AI. Data simulasi","the baseline below counts interval data received by SIMPUL; it will be filled automatically from CCTV AI detections. Simulation data is"],
["dicampur ke statistik ini. Jumlah berhenti per jam adalah normalisasi durasi pengamatan, bukan pengukuran tundaan kendaraan atau bukti sebab-akibat.","mixed into these statistics. Stops per hour are normalised by observation duration; they are not a measurement of vehicle delay or proof of cause and effect."],
["Estimasi cepat (model heuristik):","Quick estimate (heuristic model):"],
["Model cepat memakai pendekatan matematis untuk membandingkan skenario secara adil, dan siap dikalibrasi dengan data CCTV AI di lokasi.","The quick model uses a mathematical approach to compare scenarios fairly and is ready to calibrate with on-site CCTV AI data."],
["Engine SUMO dijalankan pada jaringan koridor uji; siap dikalibrasi dengan geometri dan data CCTV Fatmawati.","The SUMO engine runs on a test corridor network, ready to calibrate with Fatmawati geometry and CCTV data."],
["ESTIMASI SIMULASI","SIMULATION ESTIMATE"],
["HASIL PEMERINGKATAN SIMULASI","SIMULATION RANKING RESULT"],
["SUMO koridor uji","SUMO test corridor"],
["Model heuristik","Heuristic model"],
["Tahap berikutnya: validasi CCTV","Next step: CCTV validation"],
["Simulasi; siap menerima data CCTV AI","Simulation; ready for CCTV AI data"],
["skor dan status kelayakan di bawah berasal dari parameter skenario serta ambang yang ditetapkan pengguna. Hasilnya berupa","the scores and feasibility status below come from scenario parameters and user-set thresholds. The results are"],
["proyeksi simulasi untuk membandingkan skenario","simulation projections for comparing scenarios"],
["; prediksi lapangan menyusul setelah kalibrasi dengan data CCTV. Catatan keputusan tidak menggantikan persetujuan pihak berwenang.","; field predictions follow after calibration with CCTV data. Decision notes do not replace approval from the authorities."],
["Sumber rumus simulasi; kalibrasi lokasi dengan data CCTV menyusul.","Simulation formula source; site calibration with CCTV data follows."],
["Sumber SUMO pada jaringan koridor uji; kalibrasi lokasi dengan data CCTV menyusul.","SUMO on a test corridor network; site calibration with CCTV data follows."],
["MODEL SIMULASI","SIMULATION MODEL"],
["SUMO KORIDOR UJI","SUMO TEST CORRIDOR"],
["Simulasi SUMO koridor uji selesai","SUMO test corridor simulation complete"],
["# nyata; # simulasi","# real; # simulation"],
["DATA SIMULASI","SIMULATION DATA"],
["CAMPURAN","MIXED"],
["Menunggu validasi CCTV","Awaiting CCTV validation"],
["Model heuristik; SUMO opsional untuk simulasi lalu lintas mikro","Heuristic model; SUMO optional for microscopic traffic simulation"],
["Data simulasi","Simulation data"],
["# kejadian simulasi untuk menunjukkan alur sistem secara lengkap.","# simulated events showing the complete system flow."],
["Model heuristik untuk perbandingan cepat; backend SUMO siap dikalibrasi dengan geometri dan data CCTV Fatmawati.","Heuristic model for quick comparison; the SUMO backend is ready to calibrate with Fatmawati geometry and CCTV data."],
["Simulasi lalu lintas mikro SUMO di jaringan koridor.","SUMO microscopic traffic simulation on the corridor network."],
["laporan memuat hasil simulasi dan/atau deteksi CCTV AI beserta asumsinya, sehingga dapat direproduksi dan dikalibrasi lebih lanjut.","the report contains simulation results and/or CCTV AI detections with their assumptions, so it can be reproduced and calibrated further."],
["Sumber data: Simulasi CCTV AI","Data source: CCTV AI simulation"],
["Interval # menit per zona (jam sibuk & luar jam sibuk) dihasilkan otomatis dari simulasi lalu lintas #D Fatmawati, dengan format yang sama seperti keluaran model AI. Akan diganti otomatis oleh deteksi CCTV AI nyata.","# minute intervals per zone (peak & off-peak) generated automatically from the Fatmawati #D traffic simulation, in the same format as the AI model output. Real CCTV AI detections replace them automatically."],
["SIMULASI","SIMULATION"],
["baseline di bawah menghitung data interval yang masuk ke SIMPUL; nantinya terisi otomatis dari deteksi CCTV AI. Selama model AI belum terhubung, interval berasal dari simulasi lalu lintas #D Fatmawati dan diberi label SIMULASI; simulasi dan data AI nyata","the baseline below counts interval data received by SIMPUL; it will be filled automatically from CCTV AI detections. Until the AI model is connected, intervals come from the Fatmawati #D traffic simulation and are labelled SIMULATION; simulation and real AI data are"],
["pernah dicampur. Jumlah berhenti per jam adalah normalisasi durasi pengamatan, bukan pengukuran tundaan kendaraan atau bukti sebab-akibat.","ever mixed. Stops per hour are normalised by observation duration; they are not a measurement of vehicle delay or proof of cause and effect."],
["# baseline; # follow-up A#. Sumber: simulasi CCTV AI (label SIMULASI); akan diganti otomatis oleh deteksi CCTV AI nyata.","# baseline; # follow-up A#. Source: CCTV AI simulation (labelled SIMULATION); real CCTV AI detections replace it automatically."],
["# baseline; # follow-up A#. Sumber: data interval CCTV AI.","# baseline; # follow-up A#. Source: CCTV AI interval data."],
["Jeda animasi","Pause animation"],
["Lima mahasiswa Institut Teknologi Bandung menguji cara membantu pengemudi memilih rute sebelum mencapai titik banjir.","Five students at Institut Teknologi Bandung are testing how to help drivers choose a route before they reach a flooded road."]
]);


// SOURCE MODULE: js/i18n-dom.js
/**
 * Whole-page language layer. Views and controllers write text in either Indonesian
 * or English; after every DOM change this module rewrites text nodes and a few
 * accessible attributes into the active language using the phrase pairs in
 * js/i18n-phrases.js. Numbers inside a sentence are matched with '#' and carried over.
 * Presentation only: it never touches the store, exports or anything sent to a server.
 * Opt out for a subtree with `data-no-i18n`.
 */



const I18N_NUM=/\d+(?:[.,]\d+)*/g;
const I18N_ATTRS=['placeholder','title','aria-label','alt'];
const I18N_SKIP='script,style,code,pre,textarea,[data-no-i18n],[contenteditable="true"]';
const i18nMaps={en:new Map(),id:new Map()};
for(const [idText,enText] of I18N_PHRASES){
  if(!i18nMaps.en.has(idText))i18nMaps.en.set(idText,enText);
  if(!i18nMaps.id.has(enText))i18nMaps.id.set(enText,idText);
}
// Last value this module wrote per node/attribute, so a translated phrase is never re-translated in a chain.
const i18nWritten=new WeakMap();
let i18nObserver=null;

/** Translate one string into `lang`; returns the input unchanged when no phrase matches. */
function translatePhrase(text,lang=getLanguage()){
  if(typeof text!=='string'||!/[A-Za-z]/.test(text))return text;
  const map=i18nMaps[lang];if(!map)return text;
  const core=text.replace(/\s+/g,' ').trim();if(!core)return text;
  let out=map.get(core);
  if(out===undefined){
    const nums=core.match(I18N_NUM);if(!nums)return text;
    const target=map.get(core.replace(I18N_NUM,'#'));if(target===undefined)return text;
    let i=0;out=target.replace(/#/g,()=>nums[Math.min(i++,nums.length-1)]);
  }
  if(out===core)return text;
  const lead=text.match(/^\s*/)[0],trail=text.match(/\s*$/)[0];
  return lead+out+trail;
}

// Apply display typography after translation so phrase keys and stored values stay intact.
function displayCopy(value,lang){
  const text=translatePhrase(value,lang);
  if(!/[·|;/]/.test(text) || /https?:\/\/|\/api\/|[\\]\w/.test(text))return text;
  return text.replace(/\bkm\/[jh]\b/gi,lang==='id'?'km per jam':'km per hour')
    .replace(/\s*[·|]\s*/g,' — ')
    .replace(/;\s*/g,'. ')
    .replace(/(\d)\s*\/\s*(?=\d)/g,lang==='id'?'$1 dari ':'$1 of ')
    .replace(/(\w)\s*\/\s*(jam|menit|detik|j|h|hr|min|s|hour|day|km|hari|tahun|vehicle|kendaraan)\b/gi,'$1 per $2')
    .replace(/\s*\/\s*/g,' — ');
}

function i18nText(node,lang){
  const parent=node.parentElement;if(!parent||parent.closest(I18N_SKIP))return;
  const value=node.nodeValue;
  const record=i18nWritten.get(node);
  if(record&&record.value===value&&record.lang===lang)return;
  const original=record?.value===value?record.original:value;
  const next=displayCopy(original,lang);
  if(next!==value)node.nodeValue=next;
  if(next!==original || record)i18nWritten.set(node,{original,value:next,lang});
}
function i18nElement(el,lang){
  if(el.closest(I18N_SKIP))return;
  for(const name of I18N_ATTRS){
    const value=el.getAttribute(name);if(!value)continue;
    const key=`${name}\u0000${value}`;const done=i18nWritten.get(el);
    if(done?.[key]===lang)continue;
    const next=displayCopy(value,lang);
    if(next!==value){el.setAttribute(name,next);i18nWritten.set(el,{...(done||{}),[`${name}\u0000${next}`]:lang});}
  }
}

/** Translate every text node and supported attribute under `root`. */
function translateTree(root=document.body,lang=getLanguage()){
  if(!root)return;
  if(root.nodeType===3){i18nText(root,lang);return;}
  if(root.nodeType!==1&&root.nodeType!==9&&root.nodeType!==11)return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  let node;while((node=walker.nextNode()))i18nText(node,lang);
  if(root.nodeType===1)i18nElement(root,lang);
  root.querySelectorAll?.('[placeholder],[title],[aria-label],[alt]').forEach(el=>i18nElement(el,lang));
}

/** Keep the whole document in the active language, including content added later. */
function installDomI18n(){
  if(typeof window==='undefined'||typeof document==='undefined'||typeof MutationObserver==='undefined'||!document.body?.querySelectorAll)return;
  if(i18nObserver)return;
  document.documentElement.lang=getLanguage();
  translateTree(document.body);
  i18nObserver=new MutationObserver(records=>{
    const lang=getLanguage();
    if(document.documentElement.lang!==lang)document.documentElement.lang=lang;
    for(const r of records){
      if(r.type==='characterData')i18nText(r.target,lang);
      else if(r.type==='attributes')i18nElement(r.target,lang);
      else r.addedNodes.forEach(n=>translateTree(n,lang));
    }
  });
  i18nObserver.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:I18N_ATTRS});
}

/** Re-run after a language switch that does not re-render everything. */
function refreshDomI18n(){
  if(typeof document==='undefined'||!document.body)return;
  document.documentElement.lang=getLanguage();
  translateTree(document.body);
}


// SOURCE MODULE: js/sim3d-engine.js
/**
 * Tiny dependency-free 3D renderer for the SIMPUL Fatmawati scene (Canvas 2D).
 * Perspective camera, near-plane clipping, flat shading, painter's sort per box,
 * and depth haze. Presentation only: it never reads or writes application state.
 */

const NEAR = 0.6;
const LIGHT = v3norm([-0.38, 0.86, 0.34]);
const colorCache = new Map();

function v3norm(v){ const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
function rgb(hex){
  let c = colorCache.get(hex);
  if (!c){
    const h = hex.replace('#', '');
    c = [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    colorCache.set(hex, c);
  }
  return c;
}
const FOG = [214, 226, 240];
function tone(hex, light, fog, alpha = 1){
  const c = rgb(hex);
  const r = Math.round((c[0] * light) * (1 - fog) + FOG[0] * fog);
  const g = Math.round((c[1] * light) * (1 - fog) + FOG[1] * fog);
  const b = Math.round((c[2] * light) * (1 - fog) + FOG[2] * fog);
  return alpha < 1 ? `rgba(${r},${g},${b},${alpha})` : `rgb(${r},${g},${b})`;
}

function createCamera(){ return {target: [0, 0, 0], yaw: -0.9, pitch: 0.55, dist: 230, fov: 50 * Math.PI / 180}; }

/** Camera basis + screen parameters for the current canvas size. */
function cameraFrame(cam, w, h){
  const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch), cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
  const t = cam.target;
  const pos = [t[0] + cam.dist * cp * sy, t[1] + cam.dist * sp, t[2] + cam.dist * cp * cy];
  const f = [-cp * sy, -sp, -cp * cy];
  const r = v3norm([cy, 0, -sy]);
  const u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]];
  return {pos, f, r, u, w, h, cx: w / 2, cy: h / 2, fpx: (h / 2) / Math.tan(cam.fov / 2)};
}

function toCam(B, p){
  const dx = p[0] - B.pos[0], dy = p[1] - B.pos[1], dz = p[2] - B.pos[2];
  return [dx * B.r[0] + dy * B.r[1] + dz * B.r[2], dx * B.u[0] + dy * B.u[1] + dz * B.u[2], dx * B.f[0] + dy * B.f[1] + dz * B.f[2]];
}

/** Project a world point to screen pixels, or null when behind the camera. */
function projectPoint(B, p){
  const c = toCam(B, p);
  if (c[2] < NEAR) return null;
  return [B.cx + B.fpx * c[0] / c[2], B.cy - B.fpx * c[1] / c[2], c[2]];
}

/** World ray through a screen pixel intersected with the ground plane y = 0. */
function screenToGround(B, sx, sy, y = 0){
  const dx = (sx - B.cx) / B.fpx, dy = -(sy - B.cy) / B.fpx;
  const dir = [B.r[0] * dx + B.u[0] * dy + B.f[0], B.r[1] * dx + B.u[1] * dy + B.f[1], B.r[2] * dx + B.u[2] * dy + B.f[2]];
  if (Math.abs(dir[1]) < 1e-6) return null;
  const t = (y - B.pos[1]) / dir[1];
  if (t <= 0) return null;
  return [B.pos[0] + dir[0] * t, y, B.pos[2] + dir[2] * t];
}

function clipNear(pts){
  const out = [];
  for (let i = 0; i < pts.length; i++){
    const a = pts[i], b = pts[(i + 1) % pts.length];
    const ain = a[2] >= NEAR, bin = b[2] >= NEAR;
    if (ain) out.push(a);
    if (ain !== bin){
      const t = (NEAR - a[2]) / (b[2] - a[2]);
      out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1]), NEAR]);
    }
  }
  return out;
}

function pathPoly(ctx, B, camPts){
  const pts = clipNear(camPts);
  if (pts.length < 3) return false;
  ctx.beginPath();
  for (let i = 0; i < pts.length; i++){
    const p = pts[i];
    const sx = B.cx + B.fpx * p[0] / p[2], sy = B.cy - B.fpx * p[1] / p[2];
    if (i) ctx.lineTo(sx, sy); else ctx.moveTo(sx, sy);
  }
  ctx.closePath();
  return true;
}

const fogAt = depth => Math.min(0.62, Math.max(0, (depth - 140) / 700));

/** Box corners in world space. Box: {c:[x,y,z], h:[hx,hy,hz], yaw}. */
function boxCorners(b){
  const c = Math.cos(b.yaw || 0), s = Math.sin(b.yaw || 0);
  const out = [];
  for (let i = 0; i < 8; i++){
    const lx = (i & 1 ? 1 : -1) * b.h[0], ly = (i & 2 ? 1 : -1) * b.h[1], lz = (i & 4 ? 1 : -1) * b.h[2];
    out.push([b.c[0] + lx * c - lz * s, b.c[1] + ly, b.c[2] + lx * s + lz * c]);
  }
  return out;
}
const FACES = [
  {idx: [1, 3, 7, 5], n: (c, s) => [c, 0, s]},
  {idx: [0, 4, 6, 2], n: (c, s) => [-c, 0, -s]},
  {idx: [2, 6, 7, 3], n: () => [0, 1, 0]},
  {idx: [0, 1, 5, 4], n: () => [0, -1, 0]},
  {idx: [4, 5, 7, 6], n: (c, s) => [-s, 0, c]},
  {idx: [0, 2, 3, 1], n: (c, s) => [s, 0, -c]}
];

function drawBox(ctx, B, b, highlight, alphaOverride){
  const alpha = alphaOverride ?? b.alpha ?? 1;
  const corners = boxCorners(b);
  const cam = corners.map(p => toCam(B, p));
  if (cam.every(p => p[2] < NEAR)) return;
  const cc = toCam(B, b.c);
  const fog = fogAt(cc[2]);
  const c = Math.cos(b.yaw || 0), s = Math.sin(b.yaw || 0);
  for (const face of FACES){
    const n = face.n(c, s);
    const p0 = corners[face.idx[0]], p2 = corners[face.idx[2]];
    const mid = [(p0[0] + p2[0]) / 2, (p0[1] + p2[1]) / 2, (p0[2] + p2[2]) / 2];
    const view = [B.pos[0] - mid[0], B.pos[1] - mid[1], B.pos[2] - mid[2]];
    if (n[0] * view[0] + n[1] * view[1] + n[2] * view[2] <= 0) continue;
    const diffuse = Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]);
    const light = 0.58 + 0.46 * diffuse;
    const color = (n[1] > 0.5 && b.top) ? b.top : b.color;
    if (!pathPoly(ctx, B, face.idx.map(i => cam[i]))) continue;
    ctx.fillStyle = tone(color, light, fog, alpha);
    ctx.fill();
    if (b.edge !== false && alpha >= 1){ ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 0.6; ctx.stroke(); }
  }
  if (highlight){
    ctx.strokeStyle = '#f86809'; ctx.lineWidth = 2.2;
    for (const face of [FACES[2]]){ if (pathPoly(ctx, B, face.idx.map(i => cam[i]))) ctx.stroke(); }
  }
}

function drawGround(ctx, B, g){
  const cam = g.pts.map(p => toCam(B, [p[0], g.y || 0, p[1]]));
  if (cam.every(p => p[2] < NEAR)) return;
  if (!pathPoly(ctx, B, cam)) return;
  const depth = cam.reduce((a, p) => a + p[2], 0) / cam.length;
  if (g.color){ ctx.fillStyle = tone(g.color, 1, g.noFog ? 0 : fogAt(depth) * 0.8, g.alpha ?? 1); ctx.fill(); }
  if (g.stroke){ ctx.strokeStyle = g.stroke; ctx.lineWidth = g.lineWidth || 1.5; if (g.dash) ctx.setLineDash(g.dash); ctx.stroke(); ctx.setLineDash([]); }
}

function drawLabel(ctx, B, l){
  const p = projectPoint(B, l.p);
  if (!p || p[0] < -80 || p[0] > B.w + 80 || p[1] < -20 || p[1] > B.h + 20) return;
  const size = l.size || 11;
  ctx.font = `700 ${size}px "Plus Jakarta Sans", Arial, sans-serif`;
  const text = translatePhrase(l.text);
  const tw = ctx.measureText(text).width;
  const padX = 7, hgt = size + 9, x = p[0] - tw / 2 - padX, y = p[1] - hgt / 2;
  ctx.fillStyle = l.bg || 'rgba(6,16,42,.72)';
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x, y, tw + padX * 2, hgt, 6); else ctx.rect(x, y, tw + padX * 2, hgt);
  ctx.fill();
  ctx.fillStyle = l.fg || '#ffffff';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + padX, p[1] + 0.5);
}

/**
 * Render a frame. scene: {ground:[], boxes:[], labels:[]}; dyn: {ground:[], boxes:[], labels:[]}.
 * Returns the camera frame used, so callers can projectPoint overlays and pick objects.
 */
function renderFrame(canvas, cam, scene, dyn, opts = {}){
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = canvas.clientWidth || 800, h = canvas.clientHeight || 450;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)){
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const B = cameraFrame(cam, w, h);
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#8fb5df'); sky.addColorStop(0.55, '#d6e2f0'); sky.addColorStop(1, '#e8eef5');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
  for (const g of scene.ground) if (!g.when || g.when(opts)) drawGround(ctx, B, g);
  for (const g of dyn.ground) drawGround(ctx, B, g);
  const boxes = [];
  const visible = b => {
    const c = toCam(B, b.c), rad = Math.hypot(b.h[0], b.h[1], b.h[2]);
    if (c[2] < -rad) return null;
    if (c[2] > NEAR + rad){
      const sx = B.cx + B.fpx * c[0] / c[2], sy = B.cy - B.fpx * c[1] / c[2], pr = B.fpx * rad / c[2];
      if (sx + pr < 0 || sx - pr > w || sy + pr < 0 || sy - pr > h || pr < 0.35) return null;
    }
    return c;
  };
  for (const b of scene.boxes){ const c = visible(b); if (c) boxes.push([c[2] + (b.bias || 0), b]); }
  for (const b of dyn.boxes){ const c = visible(b); if (c) boxes.push([c[2] + (b.bias || 0), b]); }
  boxes.sort((a, b) => b[0] - a[0]);
  const ghost = opts.stationAlpha ?? 1;
  for (const [, b] of boxes) drawBox(ctx, B, b, opts.highlight && b.ref === opts.highlight, b.group === 'station' && ghost < 1 ? Math.min(b.alpha ?? 1, ghost) : undefined);
  if (opts.labels !== false){
    for (const l of scene.labels) if (!l.when || l.when(opts)) drawLabel(ctx, B, l);
    for (const l of dyn.labels) drawLabel(ctx, B, l);
  }
  return B;
}


// SOURCE MODULE: js/viewer-controls.js
/** Temporary viewer controls. Never read or write observation/application state. */

const viewerClamp=(value,min,max)=>Math.min(max,Math.max(min,value));
function orbitCamera(camera,dx,dy){camera.yaw-=dx*0.006;camera.pitch=viewerClamp(camera.pitch+dy*0.004,0.1,1.42);}
function zoomCamera(camera,factor){if(Number.isFinite(factor)&&factor>0)camera.dist=viewerClamp(camera.dist*factor,25,520);}
function panCamera(camera,dx,dy){
 const k=camera.dist*0.0016,c=Math.cos(camera.yaw),s=Math.sin(camera.yaw);
 camera.target[0]=viewerClamp(camera.target[0]-(dx*c-dy*s)*k,-350,350);
 camera.target[2]=viewerClamp(camera.target[2]-(-dx*s-dy*c)*k,-140,140);
}
function syncFullscreen(panel){
 const active=document.fullscreenElement===panel||panel.classList.contains('viewer-fullscreen-fallback');
 panel.querySelectorAll('[data-action="viewer-fullscreen"]').forEach(button=>{
  button.setAttribute('aria-pressed',String(active));
  const label=button.querySelector('[data-fullscreen-label]');
  if(label)label.textContent=getLanguage()==='en'?(active?'Exit full screen':'Full screen'):(active?'Keluar layar penuh':'Layar penuh');
 });
 panel.dispatchEvent(new Event('viewer-resize'));
}
function fallbackFullscreen(panel,on){
 panel.classList.toggle('viewer-fullscreen-fallback',on);syncFullscreen(panel);
 if(on)panel.focus({preventScroll:true});
}
function bindViewerFullscreen(panel){
 if(!panel||panel.dataset.fullscreenBound)return;
 panel.dataset.fullscreenBound='true';
 panel.addEventListener('fullscreenchange',()=>syncFullscreen(panel));
 panel.addEventListener('keydown',event=>{if(event.key==='Escape'&&panel.classList.contains('viewer-fullscreen-fallback')){event.preventDefault();fallbackFullscreen(panel,false);}});
}
function toggleViewerFullscreen(panel){
 if(!panel)return;
 if(document.fullscreenElement===panel||panel.classList.contains('viewer-fullscreen-fallback')){exitViewerFullscreen(panel);return;}
 if(document.fullscreenEnabled&&panel.requestFullscreen){panel.requestFullscreen().catch(()=>fallbackFullscreen(panel,true));}
 else fallbackFullscreen(panel,true);
}
function exitViewerFullscreen(panel){
 if(!panel)return;
 if(document.fullscreenElement===panel)document.exitFullscreen().catch(()=>{});
 if(panel.classList.contains('viewer-fullscreen-fallback'))fallbackFullscreen(panel,false);
}

function bindFreeCamera(stage,camera,onManual,onDraw){
 const pointers=new Map();
 const start=()=>{onManual();stage.focus({preventScroll:true});};
 stage.addEventListener('pointerdown',event=>{
  if(event.target.closest('button,a,input'))return;
  pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});stage.setPointerCapture?.(event.pointerId);start();
 });
 stage.addEventListener('pointermove',event=>{
  const old=pointers.get(event.pointerId);if(!old)return;
  const next={x:event.clientX,y:event.clientY},other=[...pointers.entries()].find(([id])=>id!==event.pointerId)?.[1];
  if(other){
   const before=Math.hypot(old.x-other.x,old.y-other.y),after=Math.hypot(next.x-other.x,next.y-other.y);
   if(after>2)zoomCamera(camera,before/after);
   panCamera(camera,(next.x-old.x)/2,(next.y-old.y)/2);
  }else if(event.shiftKey||(event.buttons&2))panCamera(camera,next.x-old.x,next.y-old.y);
  else orbitCamera(camera,next.x-old.x,next.y-old.y);
  pointers.set(event.pointerId,next);onDraw();
 });
 const end=event=>pointers.delete(event.pointerId);
 stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);stage.addEventListener('lostpointercapture',end);
 stage.addEventListener('contextmenu',event=>event.preventDefault());
 stage.addEventListener('wheel',event=>{event.preventDefault();start();zoomCamera(camera,Math.exp(event.deltaY*0.0012));onDraw();},{passive:false});
 stage.addEventListener('keydown',event=>{
  if(event.target.closest('button,a,input'))return;
  const keys=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-'];if(!keys.includes(event.key))return;
  event.preventDefault();start();
  if(event.key==='+'||event.key==='=')zoomCamera(camera,0.9);
  else if(event.key==='-')zoomCamera(camera,1.1);
  else {const dx=event.key==='ArrowLeft'?-16:event.key==='ArrowRight'?16:0,dy=event.key==='ArrowUp'?-12:event.key==='ArrowDown'?12:0;if(event.shiftKey)panCamera(camera,dx,dy);else orbitCamera(camera,dx,dy);}
  onDraw();
 });
}


// SOURCE MODULE: js/cctv-controller.js
/**
 * CCTV AI Live runtime: interactive 3D traffic simulation of the MRT Fatmawati
 * frontage, a virtual AI camera that turns simulated vehicles into detection
 * boxes, and a browser-side intake for a real model
 * (window.SIMPUL_CCTV.push / 'simpul:detections').
 *
 * Presentation only. Nothing here writes to the store, observations or exports.
 * Simulated detections are synthetic and labelled as such everywhere they appear.
 */








const STOP_LOG_SEC=8;
const PANEL_INTERVAL=250;
const STALE_MS=1500;
const ZONE_IDS=new Set(CCTV_ZONES.map(z=>z.id));
const CLOCK_START={pagi:7*3600,siang:12*3600,sore:17*3600};
const KIND_LABEL={ojol:'Ojol',pribadi:'Kendaraan pribadi',transjakarta:'Bus Transjakarta',umum:'Kendaraan umum'};

const rt={
  mode:'idle', model:'', tracks:new Map(), seen:new Map(), logged:new Map(),
  feed:[], dwells:[], frames:[], showZones:true, showLabels:true, stationOpacity:1,
  videoUrl:null, videoTime:0, raf:0, lastPanel:0, root:null, threshold:60, resume:false,
  sim:null, scene:null, cam:null, camAnim:null, preset:'drone', speed:1,
  opts:{scenario:'A0', volume:2100, pickupShare:18, time:'sore', seed:7},
  frame:null, selected:null, follow:false, placing:false, compare:null, comparing:false,
  drag:null, lastBoxes:[], started:false
};

const clsKey=c=>c==='truck'?'bus':(CCTV_CLASSES[c]?c:'car');
const clsLabel=c=>CCTV_CLASSES[clsKey(c)].label;
const zoneOf=([x,y,w,h])=>{const cx=x+w/2,cy=y+h/2;return CCTV_ZONES.find(z=>z.box&&cx>=z.box[0]&&cx<=z.box[0]+z.box[2]&&cy>=z.box[1]&&cy<=z.box[1]+z.box[3])?.id||null;};
const fmtSec=s=>`${Math.round(s)} dtk`;
const nowClock=()=>new Intl.DateTimeFormat('id-ID',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false,timeZone:'Asia/Jakarta'}).format(new Date());
const simClock=()=>{const t=Math.floor((CLOCK_START[rt.opts.time]||CLOCK_START.sore)+(rt.sim?.t||0));return `${String(Math.floor(t/3600)%24).padStart(2,'0')}:${String(Math.floor(t/60)%60).padStart(2,'0')}`;};
const $=sel=>rt.root?.querySelector(sel);
const $$=sel=>[...(rt.root?.querySelectorAll(sel)||[])];

/* ======================================================= detection intake */
function pushFeed(kind,text){
  rt.feed.unshift({kind,text,at:nowClock(),demo:rt.mode!=='ai'});
  rt.feed.length=Math.min(rt.feed.length,30);
}
function closeTrack(id,t){
  const log=rt.logged.get(id)||{};
  if(t?.zone&&log.stop){rt.dwells.push(t.dwellSec||0);pushFeed('leave',`${clsLabel(t.cls)} meninggalkan ${t.zone} setelah ${fmtSec(t.dwellSec||0)}`);}
  rt.logged.delete(id);rt.tracks.delete(id);
}
function ingestDetections(detail){
  if(!detail||!Array.isArray(detail.detections))return;
  const source=detail.source==='ai'?'ai':'demo';
  if(source==='ai'&&rt.mode!=='ai'){rt.mode='ai';rt.tracks.clear();rt.logged.clear();pushFeed('info','Model AI terhubung'+(detail.model?` (${String(detail.model).slice(0,40)})`:''));}
  if(source==='demo'&&rt.mode==='ai')return;
  if(detail.model)rt.model=String(detail.model).slice(0,40);
  const now=performance.now();
  rt.frames.push(now);
  const present=new Set();
  for(const raw of detail.detections.slice(0,200)){
    const box=(Array.isArray(raw.box)?raw.box:[]).slice(0,4).map(Number);
    if(box.length!==4||box.some(v=>!Number.isFinite(v)))continue;
    const id=String(raw.id??`${raw.cls}-${box.join(',')}`).slice(0,40);
    const cls=clsKey(String(raw.cls||'car'));
    const zone='zone' in raw?(raw.zone?String(raw.zone).slice(0,20):null):zoneOf(box);
    const dwellSec=Math.max(0,Number(raw.dwellSec)||0);
    const conf=Math.min(1,Math.max(0,Number(raw.conf)||0));
    const prev=rt.tracks.get(id);
    if(prev?.zone&&prev.zone!==zone)closeTrack(id,prev);
    rt.tracks.set(id,{id,cls,conf,box,zone,dwellSec,t:now});
    present.add(id);
    if(!rt.seen.has(id))rt.seen.set(id,cls);
    const log=rt.logged.get(id)||{};
    if(zone&&dwellSec>=STOP_LOG_SEC&&!log.stop){log.stop=true;pushFeed('stop',`${clsLabel(cls)} berhenti di ${zone}`);}
    if(zone&&dwellSec>=rt.threshold&&!log.over){log.over=true;pushFeed('over',`${clsLabel(cls)} di ${zone} melewati ${rt.threshold} dtk`);}
    rt.logged.set(id,log);
  }
  for(const [id,t] of rt.tracks){
    if(source==='demo'?!present.has(id):now-t.t>STALE_MS)closeTrack(id,t);
  }  if(source==='ai'){
    const counts={car:0,motorcycle:0,bus:0};for(const c of rt.seen.values())counts[c]=(counts[c]||0)+1;
    const stoppedNow=[...rt.tracks.values()].filter(t=>t.zone&&t.dwellSec>=STOP_LOG_SEC);
    reportAiStatus({model:rt.model,counts,stopped:stoppedNow.length,over:stoppedNow.filter(t=>t.dwellSec>=rt.threshold).length});
  }
}

/* ======================================================= simulation */
function newSim(){
  rt.sim=createSim({...rt.opts});
  // Warm up so the road already carries traffic when the judges look at it.
  for(let i=0;i<180;i++)stepSim(rt.sim,0.5);
  resetStats(rt.sim);
  rt.selected=null;rt.follow=false;
  resetDetections();
}
function resetDetections(){
  rt.tracks.clear();rt.seen.clear();rt.logged.clear();rt.feed=[];rt.dwells=[];rt.frames=[];
  const layer=$('[data-cctv-overlay]');if(layer)layer.innerHTML='';
}
function ensureWorld(){
  if(!rt.scene)rt.scene=getFatmawatiScene();
  if(!rt.cam){
    rt.cam=createCamera();
    const q=new URLSearchParams(location.search);
    if(SCENARIOS[q.get('scenario')])rt.opts.scenario=q.get('scenario');
    applyPreset(CAMERA_PRESETS.some(c=>c.id===q.get('cam'))?q.get('cam'):'drone',false);
  }
  if(!rt.sim)newSim();
}
function applyPreset(id,animate=true){
  const p=CAMERA_PRESETS.find(c=>c.id===id);if(!p)return;
  rt.preset=id;rt.follow=false;
  const to={target:[...p.target],yaw:p.yaw,pitch:p.pitch,dist:p.dist};
  if(!animate){Object.assign(rt.cam,to);rt.camAnim=null;}
  else{
    let dy=to.yaw-rt.cam.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));
    rt.camAnim={from:{target:[...rt.cam.target],yaw:rt.cam.yaw,pitch:rt.cam.pitch,dist:rt.cam.dist},to:{...to,yaw:rt.cam.yaw+dy},t:0};
  }
  syncControls();
}
function stepCamera(dt){
  const a=rt.camAnim;
  if(a){
    a.t=Math.min(1,a.t+dt/0.9);const k=a.t<0.5?2*a.t*a.t:1-Math.pow(-2*a.t+2,2)/2;
    for(let i=0;i<3;i++)rt.cam.target[i]=a.from.target[i]+(a.to.target[i]-a.from.target[i])*k;
    rt.cam.yaw=a.from.yaw+(a.to.yaw-a.from.yaw)*k;rt.cam.pitch=a.from.pitch+(a.to.pitch-a.from.pitch)*k;rt.cam.dist=a.from.dist+(a.to.dist-a.from.dist)*k;
    if(a.t>=1)rt.camAnim=null;
  }
  if(rt.follow&&rt.selected){
    const v=rt.sim.vehicles.find(x=>x.id===rt.selected);
    if(!v){rt.follow=false;return;}
    const k=Math.min(1,dt*3);
    rt.cam.target[0]+=(v.x-rt.cam.target[0])*k;rt.cam.target[2]+=(v.z-rt.cam.target[2])*k;
  }
}

/* ======================================================= 3D content */
function dynScene(){
  const dyn=buildDynamicScene(rt.sim);
  if(rt.selected){
    const v=rt.sim.vehicles.find(x=>x.id===rt.selected);
    if(v)dyn.labels.push({p:[v.x,v.spec.h+2.4,v.z],text:`${KIND_LABEL[v.kind]||'Kendaraan'} · ${Math.round(v.v*3.6)} km/jam`,bg:'rgba(248,104,9,.95)',fg:'#1b2b4e'});
  }
  return dyn;
}

function detectionsFromView(B){
  const out=[],boxes=[];
  for(const v of rt.sim.vehicles){
    if(v.road==='T')continue;
    const corners=boxCorners({c:[v.x,v.spec.h/2,v.z],h:[v.spec.len/2,v.spec.h/2,v.spec.wid/2],yaw:v.yaw});
    let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity,ok=true;
    for(const c of corners){const p=projectPoint(B,c);if(!p){ok=false;break;}x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1]);}
    if(!ok||x1<0||y1<0||x0>B.w||y0>B.h)continue;
    x0=Math.max(0,x0);y0=Math.max(0,y0);x1=Math.min(B.w,x1);y1=Math.min(B.h,y1);
    const w=(x1-x0)/B.w,h=(y1-y0)/B.h;
    if(w<0.006||h<0.006||w>0.7)continue;
    const stopped=v.state==='stopped'||v.state==='bayStop';
    let zone=null;
    if(stopped)zone=v.road==='B'?LAYOUT.bayZoneId:(ZONE_IDS.has(v.plan?.zone)?v.plan.zone:null);
    out.push({id:v.id,cls:v.cls,conf:v.conf,box:[x0/B.w,y0/B.h,w,h],zone,dwellSec:stopped?v.dwellAcc:0});
    boxes.push({id:v.id,x0,y0,x1,y1});
    if(out.length>=90)break;
  }
  rt.lastBoxes=boxes;
  return out;
}

/* ======================================================= drawing */
function drawOverlay(){
  const layer=$('[data-cctv-overlay]');if(!layer)return;
  const live=new Set();
  for(const t of rt.tracks.values()){
    live.add(t.id);
    let el=layer.querySelector(`[data-track="${CSS.escape(t.id)}"]`);
    if(!el){el=document.createElement('div');el.className='cctv-box';el.dataset.track=t.id;el.innerHTML='<span></span>';layer.append(el);}
    const over=t.zone&&t.dwellSec>=rt.threshold,stopped=t.zone&&t.dwellSec>=STOP_LOG_SEC;
    el.style.left=`${t.box[0]*100}%`;el.style.top=`${t.box[1]*100}%`;el.style.width=`${t.box[2]*100}%`;el.style.height=`${t.box[3]*100}%`;
    el.dataset.state=over?'over':stopped?'stop':'move';
    el.classList.toggle('selected',t.id===rt.selected);
    el.classList.toggle('tiny',!stopped&&t.id!==rt.selected&&t.box[2]<0.04);
    el.firstChild.textContent=`${clsLabel(t.cls)} ${Math.round(t.conf*100)}%${stopped?` · ${fmtSec(t.dwellSec)}`:''}`;
  }
  layer.querySelectorAll('[data-track]').forEach(el=>{if(!live.has(el.dataset.track))el.remove();});
}
function setText(sel,v){const el=$(sel);if(el&&el.textContent!==String(v))el.textContent=v;}
function describe(v){
  const where=v.road==='B'?'jalur jemput A1':v.road==='S'?['lajur kiri','lajur tengah','lajur kanan'][v.lane]:'jalan seberang';
  return ({drive:`Melaju ${Math.round(v.v*3.6)} km/jam di ${where}`,seek:`Mencari titik ${v.plan?.mode==='bay'?'jemput A1':'berhenti '+(v.plan?.zone||'')}`,approach:`Melambat untuk berhenti di ${v.plan?.zone||''}`,
    stopped:`Berhenti ${fmtSec(v.dwellAcc)} di ${v.plan?.zone||'pinggir jalan'} (${where})${v.road==='S'&&v.lane>=1?' · parkir ganda':''}`,
    toBay:'Masuk jalur jemput A1',bay:'Menuju slot jemput A1',bayStop:`Menunggu penumpang ${fmtSec(v.dwellAcc)} di jalur A1`,bayOut:'Keluar dari jalur A1, menunggu celah'})[v.state]||'Melaju';
}
function drawInspect(){
  const box=$('[data-sim-inspect]');if(!box)return;
  const v=rt.selected&&rt.sim?.vehicles.find(x=>x.id===rt.selected);
  if(!v){box.hidden=true;if(rt.selected){rt.selected=null;rt.follow=false;}return;}
  box.hidden=false;
  if(box.dataset.id!==v.id||box.dataset.follow!==String(rt.follow)){
    box.innerHTML=`<div class="sim-inspect-head"><b></b><button type="button" data-sim="unselect" aria-label="Tutup">×</button></div><p></p><button type="button" class="sim-follow" data-sim="follow" aria-pressed="${rt.follow}">${rt.follow?'Berhenti mengikuti':'Ikuti kendaraan'}</button>`;
    box.dataset.id=v.id;box.dataset.follow=String(rt.follow);
  }
  box.querySelector('b').textContent=`${KIND_LABEL[v.kind]||'Kendaraan'} · ${clsLabel(v.cls)}`;
  box.querySelector('p').textContent=describe(v);
}
function drawPanels(){
  const root=rt.root;if(!root)return;
  const now=performance.now();
  rt.frames=rt.frames.filter(t=>now-t<1000);
  const counts={car:0,motorcycle:0,bus:0};
  for(const c of rt.seen.values())counts[c]++;
  for(const [k,v] of Object.entries(counts))setText(`[data-count="${k}"] strong`,v);
  const tracks=[...rt.tracks.values()];
  const stopped=tracks.filter(t=>t.zone&&t.dwellSec>=STOP_LOG_SEC);
  const allDwell=[...rt.dwells,...stopped.map(t=>t.dwellSec)];
  setText('[data-kpi="stopped"]',stopped.length);
  setText('[data-kpi="dwell"]',allDwell.length?fmtSec(allDwell.reduce((a,b)=>a+b,0)/allDwell.length):'0 dtk');
  setText('[data-kpi="over"]',stopped.filter(t=>t.dwellSec>=rt.threshold).length);
  for(const z of CCTV_ZONES){
    const row=root.querySelector(`[data-zone-row="${z.id}"]`);if(!row)continue;
    const inZone=tracks.filter(t=>t.zone===z.id);
    const longest=inZone.reduce((m,t)=>Math.max(m,t.dwellSec),0);
    row.querySelector('[data-zone-count]').textContent=inZone.length;
    row.querySelector('[data-zone-dwell]').textContent=inZone.length?`terlama ${fmtSec(longest)}`:'kosong';
    row.querySelector('.cctv-zone-bar i').style.width=`${Math.min(100,inZone.length/4*100)}%`;
    row.dataset.level=longest>=rt.threshold?'over':inZone.length?'busy':'free';
  }
  const feed=root.querySelector('[data-cctv-feed]');
  if(feed){
    feed.innerHTML=rt.feed.length?rt.feed.slice(0,8).map(f=>`<li data-kind="${f.kind}"><time>${f.at}</time><span></span>${f.demo?'<em>SIM</em>':''}</li>`).join(''):'<li class="cctv-feed-empty">Belum ada kejadian.</li>';
    feed.querySelectorAll('li[data-kind] span').forEach((el,i)=>{el.textContent=rt.feed[i].text;});
  }
  setText('[data-feed-count]',`${rt.feed.filter(f=>f.kind!=='info').length} kejadian`);
  setText('[data-cctv-clock]',`${nowClock()} WIB`);
  setText('[data-sim-clock]',`Sim ${simClock()}`);
  setText('[data-cctv-fps]',`${rt.frames.length} frame/dtk`);
  const states={
    idle:['AI belum terhubung','Simulasi 3D Fatmawati siap diputar'],
    demo:['Simulasi 3D berjalan','AI virtual · simulasi lalu lintas Fatmawati'],
    paused:['Simulasi dijeda','Putar lagi untuk melanjutkan'],
    ai:['AI terhubung',rt.model?`Model: ${rt.model}`:'Menerima deteksi langsung']
  };
  const status=root.querySelector('[data-cctv-status]');
  if(status){status.dataset.state=rt.mode;setText('[data-cctv-status-label]',states[rt.mode][0]);setText('[data-cctv-status-sub]',states[rt.mode][1]);}
  setText('[data-cctv-source]',rt.mode==='ai'?'SUMBER: MODEL AI':rt.videoUrl?'VIDEO LOKAL · MENUNGGU AI':`SIMULASI 3D · ${rt.opts.scenario} · ${rt.speed}×`);
  const play=root.querySelector('[data-sim="play"]');
  if(play){const on=rt.mode==='demo';play.setAttribute('aria-pressed',String(on));play.querySelector('span').textContent=on?'Jeda':'Putar';play.disabled=rt.mode==='ai'||!!rt.videoUrl;}
  if(rt.sim){
    const m=simMetrics(rt.sim);
    const k=(key,val,level)=>{const el=root.querySelector(`[data-sim-kpi="${key}"]`);if(!el)return;const s=el.querySelector('strong');if(s.textContent!==String(val))s.textContent=val;if(level)el.dataset.level=level;};
    k('speed',Math.round(m.live.speed),m.live.speed<12?'bad':m.live.speed<22?'mid':'good');
    k('queue',Math.round(m.live.queue),m.live.queue>80?'bad':m.live.queue>30?'mid':'good');
    k('blocked',m.live.blocked,m.live.blocked>=3?'bad':m.live.blocked>=1?'mid':'good');
    k('conflict',rt.sim.t>30?Math.round(m.conflictsPerHour):'–');
  }
  const cam=CAMERA_PRESETS.find(c=>c.id===rt.preset);
  const camLabel=$('[data-cctv-camlabel]');
  if(camLabel){
    const text=rt.follow?['MENGIKUTI','kendaraan terpilih']:cam?[cam.label.toUpperCase(),cam.sub]:['BEBAS','kamera diputar'];
    if(camLabel.dataset.text!==text.join()){camLabel.dataset.text=text.join();camLabel.textContent='';const b=document.createElement('b');b.textContent=text[0];camLabel.append(b,` · ${text[1]}`);}
  }
  drawInspect();
}
function syncControls(){
  if(!rt.root)return;
  $$('[data-sim="scenario"]').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.value===rt.opts.scenario)));
  $$('[data-sim="cam"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.value===rt.preset)));
  $$('[data-sim="speed"]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.value)===rt.speed)));
  $$('[data-sim="time"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.value===rt.opts.time)));
  $('[data-sim="place"]')?.setAttribute('aria-pressed',String(rt.placing));
  const vol=$('[data-sim="volume"]'),pick=$('[data-sim="pickup"]');
  if(vol){vol.value=rt.opts.volume;setText('[data-sim-out="volume"]',rt.opts.volume);}
  if(pick){pick.value=rt.opts.pickupShare;setText('[data-sim-out="pickup"]',rt.opts.pickupShare);}
  const badge=$('[data-sim-badge] .tag');if(badge)badge.textContent=`${rt.opts.scenario} · LIVE`;
  const stage=$('[data-cctv-stage]');
  if(stage){stage.dataset.labels=rt.showLabels?'on':'off';stage.classList.toggle('placing',rt.placing);stage.classList.toggle('has-video',!!rt.videoUrl);}
  $('[data-cctv="zones"]')?.setAttribute('aria-pressed',String(rt.showZones));
  $('[data-cctv="labels"]')?.setAttribute('aria-pressed',String(rt.showLabels));
  const op=$('[data-sim="opacity"]');if(op){op.value=Math.round(rt.stationOpacity*100);setText('[data-sim-out="opacity"]',Math.round(rt.stationOpacity*100));}
  renderCompare();
}

/* ======================================================= compare A0/A1/A2 */
function renderCompare(){
  const box=$('[data-sim-compare]');if(!box)return;
  if(rt.comparing){box.hidden=false;box.innerHTML='<p class="sim-compare-wait">Menghitung 10 menit simulasi untuk tiap skenario…</p>';return;}
  if(!rt.compare){box.hidden=true;return;}
  const {results,opts}=rt.compare;
  const rows=[
    ['avgSpeedKmh','Kecepatan rata-rata','km/jam',true],
    ['avgQueueM','Antrean rata-rata','m',false],
    ['delaySec','Tundaan per kendaraan','dtk',false],
    ['avgBlocked','Kendaraan berhenti di lajur','rata-rata',false],
    ['conflictsPerHour','Penumpang turun di tengah jalan','/jam',false]
  ];
  box.hidden=false;
  box.innerHTML=`<div class="sim-compare-head"><span></span>${['A0','A1','A2'].map(s=>`<b>${s}</b>`).join('')}</div>${rows.map(([key,name,unit,higher])=>{
    const vals=['A0','A1','A2'].map(s=>results[s][key]);
    const max=Math.max(...vals,1e-6),best=higher?Math.max(...vals):Math.min(...vals);
    return `<div class="sim-compare-row"><span>${name}<small>${unit}</small></span>${vals.map(v=>`<div class="${v===best?'best':''}"><i style="width:${Math.max(4,v/max*100)}%"></i><em>${v<10?v.toFixed(1):Math.round(v)}</em></div>`).join('')}</div>`;
  }).join('')}<p class="sim-compare-note">Simulasi 10 menit per skenario · ${opts.volume} kend/jam · ${opts.pickupShare}% naik-turun penumpang. Ilustratif, belum dikalibrasi dengan data lapangan Fatmawati.</p>`;
}
function runCompare(){
  if(rt.comparing)return;
  rt.comparing=true;renderCompare();
  const opts={...rt.opts},results={},order=['A0','A1','A2'];
  const next=i=>{
    if(i>=order.length){rt.comparing=false;rt.compare={results,opts};renderCompare();pushFeed('info','Perbandingan A0/A1/A2 selesai');return;}
    setTimeout(()=>{results[order[i]]=runScenario({...opts,scenario:order[i]},600,120);next(i+1);},30);
  };
  next(0);
}

/* ======================================================= main loop */
function loop(){
  cancelAnimationFrame(rt.raf);
  let last=performance.now();
  const tick=t=>{
    if(!rt.root?.isConnected){rt.raf=0;return;}
    const dt=Math.min(0.1,(t-last)/1000);last=t;
    if(rt.mode==='demo'&&rt.sim)stepSim(rt.sim,dt*rt.speed);
    stepCamera(dt);
    const canvas=$('[data-sim-canvas]');
    if(canvas&&!rt.videoUrl){
      rt.frame=renderFrame(canvas,rt.cam,rt.scene,dynScene(),{zones:rt.showZones,scenario:rt.opts.scenario,highlight:rt.selected,stationAlpha:rt.stationOpacity});
      if(rt.mode!=='ai')ingestDetections({source:'demo',detections:detectionsFromView(rt.frame)});
    }
    drawOverlay();
    if(t-rt.lastPanel>PANEL_INTERVAL){rt.lastPanel=t;drawPanels();}
    rt.raf=requestAnimationFrame(tick);
  };
  rt.raf=requestAnimationFrame(tick);
}

/* ======================================================= interaction */
function pickAt(sx,sy){
  let best=null,area=Infinity;
  for(const b of rt.lastBoxes){
    if(sx>=b.x0-4&&sx<=b.x1+4&&sy>=b.y0-4&&sy<=b.y1+4){const a=(b.x1-b.x0)*(b.y1-b.y0);if(a<area){area=a;best=b.id;}}
  }
  return best;
}
function handleClick(sx,sy){
  if(rt.placing&&rt.frame){
    const g=screenToGround(rt.frame,sx,sy);
    if(g&&g[2]>LAYOUT.southRoad.z0-1&&g[2]<LAYOUT.sidewalkS.z1){
      const id=placeStoppedVehicle(rt.sim,g[0],Math.random()<0.6?'motorcycle':'car');
      pushFeed(id?'stop':'info',id?`Ojol ditaruh berhenti di lajur kiri (x ${Math.round(g[0])} m)`:'Tidak ada ruang kosong di titik itu');
      if(id&&rt.mode!=='demo')startSim();
    }else pushFeed('info','Klik di jalan arteri sisi stasiun untuk menaruh ojol');
    drawPanels();return;
  }
  const id=pickAt(sx,sy);
  rt.selected=id;if(!id)rt.follow=false;
  drawPanels();
}
function bindStage(stage){
  const local=e=>{const r=stage.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];};
  stage.addEventListener('pointerdown',e=>{
    if(e.target.closest('button,a,input,.sim-inspect'))return;
    const [x,y]=local(e);
    rt.drag={x,y,yaw:rt.cam.yaw,pitch:rt.cam.pitch,target:[...rt.cam.target],pan:e.button===2||e.shiftKey,moved:false,id:e.pointerId};
    stage.setPointerCapture?.(e.pointerId);
  });
  stage.addEventListener('pointermove',e=>{
    const d=rt.drag;if(!d||d.id!==e.pointerId)return;
    const [x,y]=local(e),dx=x-d.x,dy=y-d.y;
    if(!d.moved&&Math.hypot(dx,dy)<5)return;
    if(!d.moved){d.moved=true;rt.camAnim=null;rt.follow=false;rt.preset='custom';syncControls();$('[data-sim-hint]')?.classList.add('gone');}
    if(d.pan){
      const k=rt.cam.dist*0.0016,c=Math.cos(rt.cam.yaw),s=Math.sin(rt.cam.yaw);
      rt.cam.target[0]=d.target[0]-(dx*c-dy*s)*k;rt.cam.target[2]=d.target[2]-(-dx*s-dy*c)*k;
    }else{
      rt.cam.yaw=d.yaw-dx*0.006;rt.cam.pitch=Math.min(1.42,Math.max(0.1,d.pitch+dy*0.004));
    }
  });
  const end=e=>{
    const d=rt.drag;if(!d||d.id!==e.pointerId)return;
    rt.drag=null;
    if(!d.moved){const [x,y]=local(e);handleClick(x,y);}
  };
  stage.addEventListener('pointerup',end);
  stage.addEventListener('pointercancel',()=>{rt.drag=null;});
  stage.addEventListener('contextmenu',e=>e.preventDefault());
  stage.addEventListener('wheel',e=>{
    e.preventDefault();rt.camAnim=null;
    rt.cam.dist=Math.min(520,Math.max(18,rt.cam.dist*Math.exp(e.deltaY*0.0012)));
    if(rt.preset!=='custom'){rt.preset='custom';syncControls();}
  },{passive:false});
  stage.addEventListener('dblclick',e=>{if(!e.target.closest('button'))applyPreset(rt.preset==='custom'?'drone':rt.preset);});
  stage.addEventListener('keydown',e=>{
    const k=e.key;let used=true;
    if(k==='ArrowLeft')rt.cam.yaw+=0.08;else if(k==='ArrowRight')rt.cam.yaw-=0.08;
    else if(k==='ArrowUp')rt.cam.pitch=Math.min(1.42,rt.cam.pitch+0.05);else if(k==='ArrowDown')rt.cam.pitch=Math.max(0.1,rt.cam.pitch-0.05);
    else if(k==='+'||k==='=')rt.cam.dist=Math.max(18,rt.cam.dist*0.9);else if(k==='-')rt.cam.dist=Math.min(520,rt.cam.dist*1.1);
    else used=false;
    if(used){e.preventDefault();rt.camAnim=null;}
  });
}
function startSim(){
  if(rt.mode==='ai'||rt.videoUrl)return;
  rt.mode='demo';rt.started=true;
  if(!rt.feed.length)pushFeed('info',`Simulasi ${rt.opts.scenario} dimulai · ${TIME_PRESETS[rt.opts.time]?.label||''}`);
}
function rebuild(msg){
  newSim();
  if(msg)pushFeed('info',msg);
}
function onAction(el){
  const a=el.dataset.sim||el.dataset.cctv,v=el.dataset.value;
  if(a==='play'){if(rt.mode==='demo')rt.mode='paused';else startSim();}
  else if(a==='scenario'&&SCENARIOS[v]){rt.opts.scenario=v;rebuild(`Skenario diganti ke ${SCENARIOS[v].label}`);startSim();}
  else if(a==='cam')applyPreset(v);
  else if(a==='speed')rt.speed=Number(v)||1;
  else if(a==='time'&&TIME_PRESETS[v]){const p=TIME_PRESETS[v];rt.opts={...rt.opts,time:v,volume:p.volume,pickupShare:p.pickupShare};rebuild(`Waktu: ${p.label} · ${p.volume} kend/jam`);startSim();}
  else if(a==='place'){rt.placing=!rt.placing;if(rt.placing)pushFeed('info','Mode taruh ojol: klik di lajur kiri jalan arteri');}
  else if(a==='compare')runCompare();
  else if(a==='follow'){rt.follow=!rt.follow;if(rt.follow)rt.camAnim=null;}
  else if(a==='unselect'){rt.selected=null;rt.follow=false;}
  else if(a==='zones')rt.showZones=!rt.showZones;
  else if(a==='labels')rt.showLabels=!rt.showLabels;
  else if(a==='reset'){
    if(rt.videoUrl){URL.revokeObjectURL(rt.videoUrl);rt.videoUrl=null;attachVideo();}
    if(rt.mode==='ai')rt.mode='paused';
    rebuild('Simulasi diulang dari awal');startSim();
  }
  syncControls();drawPanels();
}

/* ======================================================= lifecycle */
function attachVideo(){
  const video=$('[data-cctv-video]');if(!video)return;
  if(!rt.videoUrl){video.hidden=true;video.removeAttribute('src');return;}
  video.src=rt.videoUrl;video.hidden=false;
  video.addEventListener('loadedmetadata',()=>{try{video.currentTime=rt.videoTime||0;}catch{}video.play().catch(()=>{});},{once:true});
  video.addEventListener('timeupdate',()=>{rt.videoTime=video.currentTime;});
}

/** Called by app.js after the CCTV page renders (re-renders keep the running simulation). */
function activateCctv(root,{threshold=60}={}){
  if(!root)return;
  rt.root=root;rt.threshold=threshold;
  ensureWorld();
  root.addEventListener('click',e=>{
    const el=e.target.closest('[data-sim],[data-cctv]');
    if(!el||el.tagName==='INPUT')return;
    onAction(el);
  });
  root.addEventListener('input',e=>{
    const el=e.target;
    if(el.dataset.sim==='volume')setText('[data-sim-out="volume"]',el.value);
    if(el.dataset.sim==='pickup')setText('[data-sim-out="pickup"]',el.value);
    if(el.dataset.sim==='opacity'){rt.stationOpacity=Math.min(1,Math.max(0.1,Number(el.value)/100));setText('[data-sim-out="opacity"]',el.value);}
  });
  root.addEventListener('change',e=>{
    const el=e.target;
    if(el.dataset.sim==='volume'){rt.opts.volume=Number(el.value);rebuild(`Volume diubah ke ${el.value} kend/jam`);startSim();}
    else if(el.dataset.sim==='pickup'){rt.opts.pickupShare=Number(el.value);rebuild(`Naik-turun penumpang diubah ke ${el.value}%`);startSim();}
    else if(el.dataset.cctv==='file'){
      const file=el.files?.[0];if(!file||!file.type.startsWith('video/'))return;
      if(rt.videoUrl)URL.revokeObjectURL(rt.videoUrl);
      rt.videoUrl=URL.createObjectURL(file);rt.videoTime=0;
      if(rt.mode==='demo')rt.mode='paused';
      resetDetections();pushFeed('info',`Video lokal dimuat: ${file.name.slice(0,48)}. Tekan Ulang untuk kembali ke 3D.`);
      attachVideo();
    }
    syncControls();drawPanels();
  });
  bindViewerFullscreen(root.querySelector('[data-viewer]'));
  const stage=root.querySelector('[data-cctv-stage]');if(stage)bindStage(stage);
  setTimeout(()=>root.querySelector('[data-sim-hint]')?.classList.add('gone'),9000);
  attachVideo();
  if(rt.resume&&rt.mode==='paused')rt.mode='demo';
  rt.resume=false;
  const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if(rt.mode==='idle'&&!rt.started&&(!reduced||new URLSearchParams(location.search).get('demo')==='1'))startSim();
  syncControls();drawPanels();
  loop();
}
function deactivateCctv(){
  rt.resume=rt.mode==='demo';
  if(rt.mode==='demo')rt.mode='paused';
  cancelAnimationFrame(rt.raf);rt.raf=0;rt.root=null;rt.drag=null;
}

if(typeof window!=='undefined'){
  window.SIMPUL_CCTV=Object.freeze({push:ingestDetections,reset:()=>{resetDetections();}});
  window.addEventListener('simpul:detections',e=>ingestDetections(e.detail));
}


// SOURCE MODULE: js/home-sim.js
/**
 * Live 3D preview on Beranda: the same Fatmawati scene and traffic simulation
 * as the CCTV AI page, with a guided problem-to-evaluation story.
 * The guided camera flies close to each process and follows the vehicle it explains.
 * Presentation only; never touches the store. Pauses when the panel is off-screen.
 */








const hs={raf:0,root:null,sim:null,cam:null,scenario:'A0',visible:true,observer:null,lastKpi:0,story:initialDemo(),dirty:true,comparison:null,
  focusId:null,zoom:1,frozen:false,clock:0};
const words=pair=>pair[getLanguage()==='en'?1:0];
const homeText=(selector,value)=>{const el=hs.root?.querySelector(selector);if(el)el.textContent=value;};
const homeClamp=(v,a,b)=>Math.min(b,Math.max(a,v));

/** Which vehicles a chapter explains: kerb stops, the slow queue behind them, or the A1 bay. */
function focusCandidates(mode){
  const list=hs.sim?.vehicles||[];
  if(mode==='stopped')return list.filter(v=>v.road==='S'&&v.state==='stopped');
  if(mode==='queued')return list.filter(v=>v.road==='S'&&v.v<2.5&&v.state!=='stopped');
  if(mode==='bay')return list.filter(v=>v.state==='bayStop'||v.state==='bay');
  return [];
}
function pickFocus(stage){
  if(!stage.follow){hs.focusId=null;return null;}
  const pool=focusCandidates(stage.follow);
  const kept=pool.find(v=>v.id===hs.focusId);
  if(kept)return kept;
  // Hysteresis for the queue: keep following a vehicle while it is still crawling.
  if(stage.follow==='queued'){const crawl=hs.sim.vehicles.find(v=>v.id===hs.focusId&&v.v<5);if(crawl)return crawl;}
  if(!pool.length){hs.focusId=null;return null;}
  const ref=hs.cam.target[0];
  pool.sort((a,b)=>Math.abs(a.x-ref)-Math.abs(b.x-ref));
  hs.focusId=pool[0].id;return pool[0];
}
function desiredCamera(stage,focus){
  const sway=hs.story.playing?Math.sin(hs.clock*0.18)*0.16:0;
  const target=focus?[focus.x+4,2,focus.z]:[...stage.target];
  return {target,yaw:stage.yaw+sway,pitch:stage.pitch,dist:homeClamp(stage.dist*hs.zoom,25,320)};
}
function snapCamera(stage){Object.assign(hs.cam,desiredCamera(stage,null));}
function flyCamera(stage,focus,dt){
  const want=desiredCamera(stage,focus),k=dt>=1?1:1-Math.exp(-dt*2.2);
  for(let i=0;i<3;i++)hs.cam.target[i]+=(want.target[i]-hs.cam.target[i])*k;
  hs.cam.yaw+=(want.yaw-hs.cam.yaw)*k;hs.cam.pitch+=(want.pitch-hs.cam.pitch)*k;hs.cam.dist+=(want.dist-hs.cam.dist)*k;
}

function newHomeSim(warmup=100){
  hs.sim=createSim({...DEMO_INPUTS,scenario:hs.scenario});
  for(let t=0;t<warmup;t+=0.5)stepSim(hs.sim,0.5);
  resetStats(hs.sim);hs.focusId=null;
}
function applyStory(){
 hs.root.dataset.cameraFree='false';
 const stage=DEMO_STAGES[hs.story.index];hs.scenario=stage.scenario;
 newHomeSim(stage.warmup);
 hs.dirty=true;syncHome();drawKpis();
}
function drawProgress(){
 const progress=hs.root?.querySelector('[data-demo-progress]');
 if(!progress)return;
 const percent=(hs.story.index+hs.story.elapsed/DEMO_SECONDS)/DEMO_STAGES.length*100;
 progress.style.setProperty('--demo-progress',`${percent}%`);progress.setAttribute('aria-valuenow',String(Math.round(percent)));
}
function syncHome(){
  drawProgress();
  const story=hs.story,stage=DEMO_STAGES[story.index];
  hs.root?.querySelectorAll('[data-home-scenario]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.homeScenario===hs.scenario)));
  const cap=hs.root?.querySelector('[data-home-caption]');
  if(cap)cap.textContent=stage.scenario+' · '+words(stage.label);
  hs.root?.querySelectorAll('[data-demo-play-label]').forEach(el=>{el.textContent=story.complete?words(['Ulangi demo lengkap','Replay full demo']):story.playing?words(['Jeda demo','Pause demo']):story.started?words(['Lanjutkan demo','Resume demo']):words(['Putar demo lengkap','Play full demo']);});
  hs.root?.querySelectorAll('[data-action="home-demo-play"]').forEach(el=>el.setAttribute('aria-pressed',String(story.playing)));
  hs.root?.querySelectorAll('[data-action="home-demo-step"]').forEach(el=>{el.setAttribute('aria-pressed',String(Number(el.dataset.index)===story.index));});
  homeText('[data-demo-count]',`${String(story.index+1).padStart(2,'0')} / 06 · ${stage.scenario}`);
  homeText('[data-demo-title]',words(stage.title));homeText('[data-demo-text]',words(stage.text));
  homeText('[data-demo-focus]',words(stage.focus));homeText('[data-demo-question]',words(stage.question));
  homeText('[data-demo-status]',story.complete?words(['Demo selesai · tinjauan manusia tetap diperlukan','Demo complete · human review still required']):story.playing?words(['Sedang diputar · kamera mengikuti prosesnya','Playing · the camera follows each process']):words(['Lalu lintas tetap berjalan · seret untuk memutar, +/− untuk zoom','Traffic keeps running · drag to orbit, +/− to zoom']));
  const curtain=hs.root?.querySelector('[data-demo-curtain]');if(curtain)curtain.hidden=story.started;
  const previous=hs.root?.querySelector('[data-action="home-demo-prev"]');if(previous)previous.disabled=story.index===0;
  const next=hs.root?.querySelector('[data-action="home-demo-next"]');if(next)next.disabled=story.index===DEMO_STAGES.length-1;
  const summary=hs.root?.querySelector('[data-demo-summary]');
  if(summary){
   summary.hidden=story.index!==DEMO_STAGES.length-1;
   if(!summary.hidden){
    if(!hs.comparison)hs.comparison=['A0','A1','A2'].map(scenario=>runScenario({...DEMO_INPUTS,scenario},300,90));
    summary.querySelectorAll('[data-demo-result]').forEach(el=>{
     const result=hs.comparison[['A0','A1','A2'].indexOf(el.dataset.demoResult)];
     el.querySelector('[data-result-speed]').textContent=result.avgSpeedKmh.toFixed(1);
     el.querySelector('[data-result-queue]').textContent=result.avgQueueM.toFixed(1);
    });
   }
  }
}

/** Called only by app.js DOM actions; all state here is temporary presentation. */
function controlHomeDemo(action,value){
 if(!hs.root||!hs.cam)return;
 const before=hs.story;
 if(action==='expand'){hs.root.classList.add('demo-expanded');hs.dirty=true;return;}
 if(action==='zoom-in'||action==='zoom-out'){
  const f=action==='zoom-in'?0.75:1.33;
  if(hs.root.dataset.cameraFree==='true')zoomCamera(hs.cam,f);else hs.zoom=homeClamp(hs.zoom*f,0.55,3);
  hs.dirty=true;return;
 }
 if(action==='camera-reset'){
  hs.zoom=1;hs.frozen=false;hs.root.dataset.cameraFree='false';hs.dirty=true;syncHome();return;
 }
 if(action==='play')hs.story=playDemo(before);
 else if(action==='replay')hs.story=playDemo(initialDemo());
 else if(action==='step')hs.story=selectDemo(before,Number(value));
 else if(action==='next'||action==='prev')hs.story=selectDemo(before,before.index+(action==='next'?1:-1));
 else if(action==='close'){hs.story={...before,playing:false};exitViewerFullscreen(hs.root.querySelector('[data-viewer]'));hs.root.classList.remove('demo-expanded');syncHome();hs.dirty=true;return;}
 else return;
 // An explicit pause freezes traffic; choosing a chapter keeps it moving so it can be explored.
 hs.frozen=action==='play'&&before.started&&!before.complete&&!hs.story.playing;
 hs.root.classList.add('demo-expanded');
 hs.root.dataset.demoComplete='false';
 if(!before.started||before.index!==hs.story.index||before.complete||action==='replay')applyStory();else syncHome();
 hs.dirty=true;
 if(action==='play'&&!before.started){
  const panel=hs.root.querySelector('.mc-preview');panel?.scrollIntoView({behavior:'instant',block:'start'});panel?.focus({preventScroll:true});
 }
}
function drawKpis(){
  const m=simMetrics(hs.sim).live;
  const set=(k,v,level)=>{const el=hs.root?.querySelector(`[data-home-kpi="${k}"]`);if(!el)return;el.querySelector('b').textContent=v;el.dataset.level=level;};
  set('speed',`${Math.round(m.speed)} km/jam`,m.speed<12?'bad':m.speed<22?'mid':'good');
  set('queue',`${Math.round(m.queue)} m`,m.queue>80?'bad':m.queue>30?'mid':'good');
  set('blocked',`${m.blocked}`,m.blocked>=3?'bad':m.blocked>=1?'mid':'good');
}
/** Beranda "Status CCTV AI" card: real AI detections when connected, otherwise the live 3D simulation. */
function drawAiStatus(){
  const card=document.querySelector('[data-ai-status]');if(!card)return;
  const ai=getAiStatus(),en=getLanguage()==='en';
  let counts=ai.counts,stopped=ai.stopped;
  if(!ai.connected&&hs.sim){
    counts={car:0,motorcycle:0,bus:0};stopped=0;
    for(const v of hs.sim.vehicles){if(v.road!=='S')continue;const k=v.cls==='truck'?'bus':v.cls;if(k in counts)counts[k]++;if(v.state==='stopped')stopped++;}
  }
  const put=(k,v)=>{const el=card.querySelector(`[data-ai-metric="${k}"]`);if(el&&el.textContent!==String(v))el.textContent=String(v);};
  put('car',counts.car);put('motorcycle',counts.motorcycle);put('bus',counts.bus);put('stopped',stopped);
  const state=ai.connected?'ai':'sim';
  if(card.dataset.state!==state){
    card.dataset.state=state;
    const title=card.querySelector('[data-ai-title]'),text=card.querySelector('[data-ai-text]'),chip=card.querySelector('[data-ai-chip]');
    if(title)title.textContent=ai.connected?(en?'AI connected':'AI terhubung')+(ai.model?` · ${ai.model}`:''):(en?'AI not connected yet':'AI belum terhubung');
    if(text)text.textContent=ai.connected?(en?'Live detections from the AI model. Only vehicle type and stop duration; no license plates or faces.':'Deteksi langsung dari model AI. Hanya jenis kendaraan dan durasi berhenti; tanpa plat nomor dan wajah.'):(en?'Until the AI model from the team sends detections, the figures below come from the live 3D simulation of MRT Fatmawati.':'Sampai model AI tim mengirim deteksi, angka di bawah berasal dari simulasi 3D MRT Fatmawati yang sedang berjalan.');
    if(chip)chip.lastChild.textContent=ai.connected?'AI LIVE':(en?'3D SIMULATION':'SIMULASI 3D');
  }
}
function focusLabel(stage,focus){
  const base=words(stage.label);
  if(!focus)return base;
  if(focus.state==='stopped'||focus.state==='bayStop')return `${base} · ${words(['berhenti','stopped'])} ${Math.round(focus.dwellAcc)} ${words(['dtk','s'])}`;
  return `${base} · ${Math.round(focus.v*3.6)} km/${words(['jam','h'])}`;
}

function activateHomeSim(root){
  const canvas=root?.querySelector('[data-home-canvas]');
  if(!canvas)return;
  hs.root=root;
  if(!hs.sim)newHomeSim();
  if(!hs.cam)hs.cam=createCamera();
  hs.story=initialDemo();hs.root.dataset.demoComplete='false';hs.scenario='A0';hs.zoom=1;hs.frozen=false;
  snapCamera(DEMO_STAGES[0]);applyStory();
  const panel=root.querySelector('[data-viewer]');bindViewerFullscreen(panel);
  panel.addEventListener('viewer-resize',()=>{hs.dirty=true;});
  bindFreeCamera(root.querySelector('[data-home-camera]'),hs.cam,()=>{
   hs.story={...hs.story,started:true,playing:false};root.dataset.cameraFree='true';syncHome();
   homeText('[data-demo-status]',words(['Kamera bebas · narasi dijeda. Seret untuk memutar, cubit/gulir untuk zoom. Reset kamera untuk kembali mengikuti.','Free camera · story paused. Drag to orbit, pinch/scroll to zoom. Reset camera to follow again.']));
  },()=>{hs.dirty=true;});
  syncHome();
  hs.observer?.disconnect();
  if('IntersectionObserver' in window){
    hs.observer=new IntersectionObserver(entries=>{hs.visible=entries.some(e=>e.isIntersecting);hs.dirty=true;},{threshold:0.01});
    hs.observer.observe(root.querySelector('.mc-preview'));
  }
  const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  cancelAnimationFrame(hs.raf);
  let last=performance.now();
  const tick=t=>{
    if(!canvas.isConnected){hs.raf=0;hs.observer?.disconnect();return;}
    const dt=Math.min(0.1,(t-last)/1000);last=t;
    if(hs.visible&&!document.hidden){
      const previous=hs.story.index;
      hs.story=advanceDemo(hs.story,dt);
      if(previous!==hs.story.index)applyStory();
      else if(hs.story.complete&&hs.story.playing===false&&hs.root.dataset.demoComplete!=='true'){hs.root.dataset.demoComplete='true';syncHome();}
      const live=!reduced&&hs.story.started&&!hs.frozen;
      if(live){stepSim(hs.sim,dt);hs.clock+=dt;}
      const stage=DEMO_STAGES[hs.story.index];
      const free=hs.root.dataset.cameraFree==='true';
      const focus=pickFocus(stage);
      if(!free){flyCamera(stage,focus,reduced?1:dt);}
      if(hs.dirty||live||(!reduced&&!free&&hs.story.started)){
       const dynamic=buildDynamicScene(hs.sim);
       const queuedView=stage.follow==='queued';
       const byId=new Map(hs.sim.vehicles.map(x=>[x.id,x]));
       for(const box of dynamic.boxes){
        const v=box.ref&&byId.get(box.ref);
        if(!v||v.road!=='S')continue;
        if(v.state==='stopped')box.color='#f86809';else if(queuedView&&v.v<2.5)box.color='#e44553';
        if(focus&&v.id===focus.id)box.color='#ffd23f';
       }
       const point=focus?[focus.x,3.2,focus.z]:stage.target;
       dynamic.labels=[{p:[...point],text:focusLabel(stage,focus),bg:'rgba(4,37,115,.95)'}];
       if(focus){
        const pulse=0.3+0.25*Math.abs(Math.sin(hs.clock*3));
        dynamic.ground.push({pts:[[focus.x-4.5,focus.z-1.9],[focus.x+4.5,focus.z-1.9],[focus.x+4.5,focus.z+1.9],[focus.x-4.5,focus.z+1.9]],y:0.09,color:'#f86809',alpha:pulse,noFog:true});
       }
       const scene={...getFatmawatiScene(),labels:[]};
       renderFrame(canvas,hs.cam,scene,dynamic,{zones:true,scenario:hs.scenario,labels:true,stationAlpha:0.18});hs.dirty=false;
      }
      if(t-hs.lastKpi>250){
       hs.lastKpi=t;drawKpis();
       drawProgress();
      }
    }
    // The AI status card sits below the 3D preview, so refresh it even when the preview is scrolled away.
    if(!document.hidden&&t-(hs.lastAi||0)>500){hs.lastAi=t;drawAiStatus();}
    hs.raf=requestAnimationFrame(tick);
  };
  hs.raf=requestAnimationFrame(tick);
}
function deactivateHomeSim(){
  cancelAnimationFrame(hs.raf);hs.raf=0;hs.observer?.disconnect();hs.root=null;
}


// SOURCE MODULE: js/motion.js
/**
 * SIMPUL motion layer (presentation only).
 *
 * Uses GSAP 3 when an optional self-hosted runtime is present,
 * otherwise uses the standard Web Animations API. Neither is required for
 * navigation or data operations to work. Motion cannot change application data.
 *
 * Accessibility: `prefers-reduced-motion: reduce` disables movement. Tests may
 * inject a mock GSAP object without importing UI modules or network libraries.
 */
const MOTION_TIMING = Object.freeze({ page: 510, cards: 440, menu: 290, modal: 250, toast: 260 });
let activeAnimations = new Set();
let routeContext = null;

function canMove() {
  return typeof window !== 'undefined' &&
    !(typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}
function engine() {
  return typeof window !== 'undefined' && window.gsap && typeof window.gsap.fromTo === 'function' ? window.gsap : null;
}
function watch(animation) {
  if (!animation) return;
  activeAnimations.add(animation);
  const tidy = () => activeAnimations.delete(animation);
  if (animation.finished && typeof animation.finished.then === 'function') animation.finished.then(tidy, tidy);
  else animation.onfinish = tidy;
}
function animate(el, frames, opts = {}) {
  if (!el || !canMove() || typeof el.animate !== 'function') return null;
  const anim = el.animate(frames, { duration: opts.duration || 350, delay: opts.delay || 0,
    easing: opts.easing || 'cubic-bezier(.18,.72,.2,1)', fill: opts.fill || 'backwards' });
  watch(anim);
  return anim;
}
function stopMotion() {
  if (routeContext?.revert) routeContext.revert();
  routeContext = null;
  for (const anim of activeAnimations) { try { anim.cancel(); } catch {} }
  activeAnimations = new Set();
}

/** Animate only after a navigation transition, not after each data update. */
function enterPage(main, { initial = false } = {}) {
  if (!main || !canMove()) return;
  stopMotion();
  const heading = main.querySelector('.main-head, .hero, .dia-hero, .eval-hero, .pilot-hero, .monitor-hero, .intel-hero, .scope-hero, .ctx-hero, .revenue-hero');
  const cards = [...main.querySelectorAll('.cards > .card, .dia-stat, .pilot-stats > div, .monitor-kpi, .scope-stage, .card, .pilot-case, .intel-item, .solution-hero, .solution-step, .solution-evidence, .vehicle-story, .vehicle-kpis > article, .vehicle-panel, .creator-card, .creators-intro, .creators-outro')]
    .filter((node, i, arr) => arr.indexOf(node) === i && !node.closest('[hidden]')).slice(0, 15);
  const gsap = engine();
  if (gsap) {
    // GSAP context scopes cleanup to the current routed page.
    routeContext = gsap.context(() => {
      if (heading) gsap.fromTo(heading, { opacity: 0, y: initial ? 12 : 16 },
        { opacity: 1, y: 0, duration: .46, ease: 'power3.out', clearProps: 'opacity,transform' });
      if (cards.length) gsap.fromTo(cards, { opacity: 0, y: 13 },
        { opacity: 1, y: 0, duration: .45, delay: .085, stagger: .038,
          ease: 'power2.out', clearProps: 'opacity,transform' });
    }, main);
    return;
  }
  if (heading) animate(heading, [{opacity: 0, transform: 'translate3d(0,14px,0)'},
    {opacity: 1, transform: 'translate3d(0,0,0)'}], {duration: MOTION_TIMING.page});
  cards.forEach((item, i) => animate(item,
    [{opacity: 0, transform: 'translate3d(0,11px,0)'}, {opacity: 1, transform: 'translate3d(0,0,0)'}],
    { duration: MOTION_TIMING.cards, delay: 65 + Math.min(i, 10) * 34 }));
}

/** Drawers are animated after DOM replacement; the data model is unaffected. */
function openMobileDrawer(sidebar, curtain) {
  if (!sidebar || !canMove()) return;
  const gsap = engine();
  if (gsap) {
    gsap.fromTo(sidebar, {xPercent:-100}, {xPercent:0, duration:.31, ease:'power3.out', clearProps:'transform'});
    if(curtain) gsap.fromTo(curtain,{opacity:0},{opacity:1,duration:.25,clearProps:'opacity'});
  } else {
    animate(sidebar,[{transform:'translateX(-100%)'},{transform:'translateX(0)'}],{duration:320});
    animate(curtain,[{opacity:0},{opacity:1}],{duration:260});
  }
}
function closeMobileDrawer(sidebar, curtain, done) {
  if (!sidebar || !canMove()) { done(); return; }
  const gsap = engine();
  if (gsap) {
    gsap.to(sidebar,{xPercent:-100,duration:.21,ease:'power2.in',onComplete:done});
    if(curtain)gsap.to(curtain,{opacity:0,duration:.2});
  } else {
    const a=animate(sidebar,[{transform:'translateX(0)'},{transform:'translateX(-100%)'}],{duration:220});
    animate(curtain,[{opacity:1},{opacity:0}],{duration:200});
    if(a?.finished)a.finished.then(done,done); else done();
  }
}

/** Toggle a navigation panel with measured height. Hidden is set only on close completion. */
function toggleAccordion(panel, expand) {
  if (!panel) return;
  if (panel._simpulMotion?.kill) panel._simpulMotion.kill();
  if (panel._simpulMotion?.cancel) panel._simpulMotion.cancel();
  panel._simpulMotion = null;
  if (!canMove()) { panel.hidden = !expand; panel.style.removeProperty('height'); panel.style.removeProperty('overflow'); return; }
  if (expand) panel.hidden = false;
  const height = Math.max(panel.scrollHeight, 1);
  panel.style.overflow = 'hidden';
  const complete=()=>{panel.style.removeProperty('height');panel.style.removeProperty('overflow');panel.style.removeProperty('opacity'); if(!expand)panel.hidden=true; panel._simpulMotion=null;};
  const gsap = engine();
  if (gsap) {
    panel._simpulMotion=gsap.fromTo(panel,{height:expand?0:height,opacity:expand?0:1},
      {height:expand?height:0,opacity:expand?1:0,duration:.28,ease:'power2.inOut',onComplete:complete});
  } else {
    const a=animate(panel,[{height:`${expand?0:height}px`,opacity:expand?0:1},
      {height:`${expand?height:0}px`,opacity:expand?1:0}],{duration:MOTION_TIMING.menu});
    panel._simpulMotion=a;
    if (a?.finished) a.finished.then(complete, complete); else complete();
  }
}
function showModal(overlay) {
  if (!overlay || !canMove()) return;
  const box=overlay.querySelector('.modal');
  const gsap=engine();
  if(gsap){gsap.fromTo(overlay,{opacity:0},{opacity:1,duration:.2});
    if(box)gsap.fromTo(box,{opacity:0,y:22,scale:.985},{opacity:1,y:0,scale:1,duration:.32,ease:'power3.out',clearProps:'transform,opacity'});}
  else {animate(overlay,[{opacity:0},{opacity:1}],{duration:190});
    animate(box,[{opacity:0,transform:'translateY(20px) scale(.985)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:320});}
}
function hideModal(overlay, done) {
  if (!overlay || !canMove()) {done();return;}
  const gsap=engine();
  if(gsap)gsap.to(overlay,{opacity:0,duration:.16,onComplete:done});
  else {const a=animate(overlay,[{opacity:1},{opacity:0}],{duration:160});
    if(a?.finished)a.finished.then(done,done);else done();}
}
function showToast(node) {
  if (!node || !canMove()) return;
  const gsap=engine();
  if(gsap)gsap.fromTo(node,{opacity:0,y:12},{opacity:1,y:0,duration:.28,ease:'power2.out',clearProps:'opacity,transform'});
  else animate(node,[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:MOTION_TIMING.toast});
}
function accentActiveNav(root) {
  if (!root || !canMove())return;
  const active=root.querySelector('.nav-link.active');
  if (!active)return;
  const gsap=engine();
  if(gsap)gsap.fromTo(active,{scale:.985},{scale:1,duration:.24,ease:'power2.out',clearProps:'transform'});
  else animate(active,[{transform:'scale(.985)'},{transform:'scale(1)'}],{duration:250});
}



// SOURCE MODULE: js/services/csv.js
/** RFC-4180 CSV output with spreadsheet-formula injection protection.
 * Strings beginning with = + - @, including leading whitespace/control
 * characters, are forced to text. Numeric values retain their numeric type.
 */
function encodeCsvCell(value) {
  let cell = String(value ?? '');
  if (typeof value === 'string' && /^[\u0000-\u0020]*[=+\-@]/.test(cell)) cell = "'" + cell;
  return '"' + cell.replaceAll('"', '""') + '"';
}

function encodeCsvRows(rows) {
  if (!Array.isArray(rows)) throw new TypeError('CSV rows must be an array');
  return '\ufeff' + rows.map(row => row.map(encodeCsvCell).join(',')).join('\r\n') + '\r\n';
}


// SOURCE MODULE: js/services/export-data.js
/**
 * Pure export data transformations.
 * No DOM, localStorage, fetching, or downloads: pass state in and receive CSV text.
 * The traffic-review export deliberately excludes synthetic observations.
 */




function observationCsv(state) {
  return encodeCsvRows([
    ['id','timestamp_utc','type','vehicle','duration_seconds','zone','source','notes'],
    ...state.observations.map(x=>[x.id,x.at,x.type,x.vehicle,x.duration,x.zone,x.source,x.note]),
  ]);
}

function policeCsv(state) {
  const records = makePoliceReviewBundle(state).records;
  const columns = ['id','at','zone','activity','vehicleCategory','durationSec','fieldContext','laneBlocked','pedestrianBlocked','queueObserved','operationalPriority','ruleReviewFlag','evidenceStatus','reviewStatus','reviewedAt','legalConclusion'];
  return encodeCsvRows([columns, ...records.map(r=>[
    r.id,r.at,r.zone,r.activity,r.vehicleCategory,r.durationSec,r.fieldContext,
    r.observedImpact.lane,r.observedImpact.pedestrian,r.observedImpact.queue,
    r.operationalPriority,r.ruleReviewFlag,r.evidenceStatus,r.reviewStatus,
    r.reviewedAt||'',r.legalConclusion,
  ])]);
}

function fieldReadingCsv(state) {
  const columns = ['id','observed_at_utc','recorded_at_utc','phase','scenario','period','zone','interval_minutes','vehicles_passing','vehicles_stopping','max_queue_vehicles','access_meters','pedestrians','access_blocked','available_bays','occupied_bays','source','notes'];
  return encodeCsvRows([columns, ...state.fieldReadings.map(r=>[
    r.id,r.at,r.recordedAt||'',r.phase,r.scenario,r.period,r.zone,r.minutes,
    r.passingVehicles,r.stoppedVehicles,r.maxQueue,r.accessMeters,r.pedestrians,
    r.blockedAccess,r.availableBays,r.occupiedBays,r.source,r.note,
  ])]);
}

function forecastCsv(state) {
  const rows = forecast(state.finance).rows;
  const columns = ['month','active_sites','recurring_idr','setup_idr','pilot_idr','total_revenue_idr','direct_cost_idr','fixed_cost_idr','total_cost_idr','operating_result_idr'];
  return encodeCsvRows([columns,...rows.map(x=>[
    x.month,x.active,x.recurring,x.setupRevenue,x.pilotRevenue,x.revenue,
    x.direct,x.fixed,x.costs,x.net,
  ])]);
}

const EQUIPMENT_SETS = Object.freeze({
  phone: ['phone','tripod','powerbank'],
  cloud: ['phone','cloud','tripod','powerbank'],
  edge: ['phone','pi','camera','router','storage','cloud'],
});
const EQUIPMENT_NAMES = Object.freeze({
  phone:'Smartphone milik pengguna', cloud:'Hosting cloud per bulan',
  tripod:'Tripod',powerbank:'Powerbank',pi:'Raspberry Pi / mini PC',
  camera:'Kamera berizin',router:'Router',storage:'Penyimpanan',
});

function equipmentCsv(state) {
  const list = EQUIPMENT_SETS[state.equipmentMode];
  if (!list) throw new TypeError(`Unknown equipment mode: ${state.equipmentMode}`);
  return encodeCsvRows([
    ['mode','equipment','estimated_price_idr','frequency'],
    ...list.map(k=>[state.equipmentMode,EQUIPMENT_NAMES[k],state.equipmentPrices[k],k==='cloud'?'monthly':'one-time']),
  ]);
}

function monitoringCsv(state) {
  return encodeCsvRows([
    ['timestamp_utc','record_type','activity','source','zone','duration_seconds','session_id','description'],
    ...state.observations.map(e=>[e.at,'observation',e.type,e.source,e.zone,e.duration,e.sessionId||'',e.note||'']),
    ...(state.activityLog||[]).map(e=>[e.at,'audit',e.kind,'local','','','',e.message]),
  ]);
}


// SOURCE MODULE: js/monitoring.js
/** Pure monitoring projections. Never turn demo records into field evidence. */
const SOURCES = ['manual','demo'];
const validDate=x=>{const t=Date.parse(x);return Number.isFinite(t)?t:null;};
function filterEvents(records=[], filter={}){
  const now=Date.now();const range=filter.range||'all';const span=({day:86400000,week:7*86400000,month:30*86400000})[range];
  return records.filter(r=>{
    if(!SOURCES.includes(r.source))return false;
    if(filter.source&&filter.source!=='all'&&r.source!==filter.source)return false;
    if(filter.zone&&filter.zone!=='all'&&r.zone!==filter.zone)return false;
    const t=validDate(r.at);return t!==null&&(!span||(t>=now-span&&t<=now+300000));
  }).sort((a,b)=>Date.parse(a.at)-Date.parse(b.at));
}
function jakartaHour(date){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jakarta',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'}).format(new Date(date)).replace(', ','T');}
function jakartaDay(date){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jakarta',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(date));}
function timeSeries(records=[], filter={}){
  const filtered=filterEvents(records,filter);const days=new Set(filtered.map(x=>jakartaDay(x.at)));
  const granularity=(filter.range==='day'||(filter.range==='all'&&days.size<=1))?'hour':'day';
  const keyOf=x=>granularity==='hour'?jakartaHour(x.at):jakartaDay(x.at);
  const bins=new Map();for(const e of filtered){const key=keyOf(e);if(!bins.has(key))bins.set(key,{key,manual:0,demo:0});bins.get(key)[e.source]++;}
  return {granularity,bins:[...bins.values()].sort((a,b)=>a.key.localeCompare(b.key)).slice(-24),filtered};
}
function monitorStats(records=[],sessions=[],filter={}){
  const items=filterEvents(records,filter),manual=items.filter(x=>x.source==='manual'),demo=items.length-manual.length;
  const dwell=items.reduce((s,e)=>s+(Number(e.duration)||0),0);
  const completed=sessions.filter(s=>s.status==='Selesai'&&((filter.source||'all')==='all'||s.source===filter.source)).length;
  const counts={};for(const e of items)counts[e.type]=(counts[e.type]||0)+1;
  return {total:items.length,manual:manual.length,demo,completed,meanDwell:items.length?dwell/items.length:null,counts,last:items.at(-1)||null};
}
function monitorAlerts(records=[],sessions=[],now=Date.now()){
  const alerts=[];const manual=records.filter(e=>e.source==='manual');
  if(!manual.length)alerts.push({type:'info',title:'Belum ada observasi lapangan',detail:'Data sintetis tersedia untuk menguji antarmuka. Mulai sesi nyata untuk membuat data yang dapat dievaluasi.'});
  if(sessions.some(s=>s.status==='Berjalan'&&Date.parse(s.startedAt)<now-2*60*60*1000))alerts.push({type:'warning',title:'Sesi berlangsung lebih dari 2 jam',detail:'Periksa apakah sesi masih aktif dan pastikan pencatatan sesuai periode survei.'});
  if(manual.length&&Math.max(...manual.map(e=>Date.parse(e.at)||0))<now-24*60*60*1000)alerts.push({type:'info',title:'Tidak ada rekaman manual 24 jam terakhir',detail:'Ini merupakan indikator kesegaran data, bukan bukti gangguan lalu lintas.'});
  return alerts;
}


// SOURCE MODULE: js/custom-select.js
/**
 * Themed form controls: rounded dropdowns and range sliders with a filled track.
 * Dropdowns: Progressive enhancement over native <select>:
 * the native element stays in the DOM (visually hidden) and remains the source of
 * truth, so existing `change` handlers, forms and tests keep working.
 * Opt out per element with `data-native`. Presentation only; never touches the store.
 */
const CS_CHEVRON='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const CS_CHECK='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
let csOpen=null,csSeq=0,csTypeBuf='',csTypeTimer=0;

const csLabel=select=>select.selectedOptions?.[0]?.textContent?.trim()||select.options[0]?.textContent?.trim()||'';
const csEnabled=select=>[...select.options].filter(o=>!o.disabled&&!o.hidden);

function csSync(select){
  const trigger=select._csTrigger;if(!trigger)return;
  // Write only on change: the document MutationObserver would otherwise re-trigger this forever.
  const value=trigger.querySelector('.cs-value'),label=csLabel(select);
  if(value.textContent!==label)value.textContent=label;
  if(trigger.disabled!==select.disabled)trigger.disabled=select.disabled;
  if(trigger.title!==label)trigger.title=label;
}

function csPlace(){
  if(!csOpen)return;
  const {trigger,list}=csOpen,r=trigger.getBoundingClientRect(),gap=6;
  const below=window.innerHeight-r.bottom-gap-8,above=r.top-gap-8;
  const up=below<180&&above>below;
  list.style.minWidth=`${Math.max(r.width,160)}px`;
  list.style.maxHeight=`${Math.max(120,Math.min(320,up?above:below))}px`;
  const width=list.offsetWidth;
  list.style.left=`${Math.max(8,Math.min(r.left,window.innerWidth-width-8))}px`;
  list.style.top=up?'':`${r.bottom+gap}px`;
  list.style.bottom=up?`${window.innerHeight-r.top+gap}px`:'';
  list.dataset.side=up?'top':'bottom';
}

function csActivate(item){
  if(!csOpen||!item)return;
  csOpen.list.querySelectorAll('.cs-option.is-active').forEach(o=>o.classList.remove('is-active'));
  item.classList.add('is-active');csOpen.trigger.setAttribute('aria-activedescendant',item.id);
  item.scrollIntoView({block:'nearest'});
}

function csClose(focus=true){
  if(!csOpen)return;
  const {trigger,list}=csOpen;csOpen=null;
  trigger.setAttribute('aria-expanded','false');trigger.removeAttribute('aria-activedescendant');
  trigger.closest('.cs-wrap')?.classList.remove('is-open');
  list.remove();
  if(focus)trigger.focus({preventScroll:true});
}

function csChoose(select,value){
  if(select.value!==value){
    select.value=value;
    select.dispatchEvent(new Event('input',{bubbles:true}));
    select.dispatchEvent(new Event('change',{bubbles:true}));
  }
  csSync(select);csClose();
}

function csOpenList(select){
  if(select.disabled)return;
  csClose(false);
  const trigger=select._csTrigger,list=document.createElement('ul');
  list.className='cs-list';list.id=`${trigger.id}-list`;list.setAttribute('role','listbox');
  list.setAttribute('aria-label',trigger.getAttribute('aria-label')||csLabel(select));
  [...select.options].forEach((o,i)=>{
    if(o.hidden)return;
    const li=document.createElement('li');
    li.className='cs-option';li.id=`${trigger.id}-opt-${i}`;li.setAttribute('role','option');li.dataset.value=o.value;
    const selected=o.selected;li.setAttribute('aria-selected',String(selected));
    if(o.disabled){li.setAttribute('aria-disabled','true');li.classList.add('is-disabled');}
    li.innerHTML=`<span class="cs-check">${selected?CS_CHECK:''}</span><span></span>`;
    li.lastChild.textContent=o.textContent.trim();
    list.append(li);
  });
  list.addEventListener('pointerdown',e=>e.preventDefault());
  list.addEventListener('click',e=>{const li=e.target.closest('.cs-option');if(li&&!li.classList.contains('is-disabled'))csChoose(select,li.dataset.value);});
  list.addEventListener('pointermove',e=>{const li=e.target.closest('.cs-option');if(li&&!li.classList.contains('is-active')&&!li.classList.contains('is-disabled'))csActivate(li);});
  const dark=trigger.closest('.cctv-page,.mc-hero,[data-theme="dark"]');if(dark)list.classList.add('cs-dark');
  document.body.append(list);
  csOpen={select,trigger,list};
  trigger.setAttribute('aria-expanded','true');trigger.setAttribute('aria-controls',list.id);
  trigger.closest('.cs-wrap')?.classList.add('is-open');
  csPlace();
  csActivate(list.querySelector('.cs-option[aria-selected="true"]')||list.querySelector('.cs-option:not(.is-disabled)'));
}

function csMove(step){
  if(!csOpen)return;
  const items=[...csOpen.list.querySelectorAll('.cs-option:not(.is-disabled)')];if(!items.length)return;
  const at=items.findIndex(li=>li.classList.contains('is-active'));
  const next=step==='first'?0:step==='last'?items.length-1:Math.min(items.length-1,Math.max(0,at+step));
  csActivate(items[next]);
}

function csTypeahead(select,key){
  clearTimeout(csTypeTimer);csTypeBuf+=key.toLowerCase();csTypeTimer=setTimeout(()=>{csTypeBuf='';},600);
  const match=csEnabled(select).find(o=>o.textContent.trim().toLowerCase().startsWith(csTypeBuf));
  if(!match)return;
  if(csOpen)csActivate([...csOpen.list.children].find(li=>li.dataset.value===match.value));
  else csChoose(select,match.value);
}

function csKeydown(e,select){
  const open=csOpen?.select===select;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
    e.preventDefault();
    if(!open){csOpenList(select);return;}
    csMove(e.key==='ArrowDown'?1:-1);
  }else if(e.key==='Home'||e.key==='End'){if(open){e.preventDefault();csMove(e.key==='Home'?'first':'last');}}
  else if(e.key==='PageDown'||e.key==='PageUp'){if(open){e.preventDefault();csMove(e.key==='PageDown'?5:-5);}}
  else if(e.key==='Enter'||e.key===' '){
    if(e.key===' '&&csTypeBuf)return csTypeahead(select,' ');
    e.preventDefault();
    if(!open)csOpenList(select);
    else{const li=csOpen.list.querySelector('.cs-option.is-active');if(li)csChoose(select,li.dataset.value);else csClose();}
  }else if(e.key==='Escape'){if(open){e.preventDefault();e.stopPropagation();csClose();}}
  else if(e.key==='Tab'){if(open){const li=csOpen.list.querySelector('.cs-option.is-active');if(li)csChoose(select,li.dataset.value);csClose(false);}}
  else if(e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey){csTypeahead(select,e.key);}
}

function csEnhance(select){
  if(select._csTrigger||select.multiple||select.size>1||select.hasAttribute('data-native'))return;
  const wrap=document.createElement('span');
  wrap.className='cs-wrap';
  const trigger=document.createElement('button');
  trigger.type='button';
  trigger.id=`cs-${select.id||'field'}-${++csSeq}`;
  // Keep the original classes so existing layout rules (.control, .monitor-select …) still size it.
  trigger.className=`${select.className} cs-trigger`.trim();
  trigger.setAttribute('role','combobox');trigger.setAttribute('aria-haspopup','listbox');trigger.setAttribute('aria-expanded','false');
  const labelText=select.getAttribute('aria-label')||select.closest('label')?.firstChild?.textContent?.trim()||(select.id&&document.querySelector(`label[for="${CSS.escape(select.id)}"]`)?.textContent?.trim());
  if(labelText)trigger.setAttribute('aria-label',labelText);
  if(select.title)trigger.title=select.title;
  trigger.innerHTML=`<span class="cs-value"></span><span class="cs-chevron">${CS_CHEVRON}</span>`;
  select.classList.add('cs-native');select.tabIndex=-1;select.setAttribute('aria-hidden','true');
  select.before(wrap);wrap.append(select,trigger);
  select._csTrigger=trigger;
  trigger.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(csOpen?.select===select)csClose();else csOpenList(select);});
  trigger.addEventListener('keydown',e=>csKeydown(e,select));
  trigger.addEventListener('blur',()=>{setTimeout(()=>{if(csOpen?.select===select&&document.activeElement!==trigger)csClose(false);},0);});
  select.addEventListener('change',()=>csSync(select));
  // A <label> click focuses the hidden select; redirect it to the visible trigger.
  select.addEventListener('focus',()=>trigger.focus({preventScroll:true}));
  csSync(select);
}

/** Range sliders: expose the filled share as --fill so CSS can paint the track up to the knob. */
function rangeFill(input){
  const min=Number(input.min||0),max=Number(input.max||100),v=Number(input.value);
  const p=max>min?Math.min(1,Math.max(0,(v-min)/(max-min))):0;
  const fill=`calc(12px + (100% - 24px) * ${p.toFixed(4)})`;
  if(input.style.getPropertyValue('--fill')!==fill)input.style.setProperty('--fill',fill);
}
function csRanges(root){root.querySelectorAll?.('input[type=range]').forEach(rangeFill);}

/** Enhance every native <select> under `root`. Safe to call repeatedly. */
function enhanceSelects(root=document){
  root.querySelectorAll?.('select:not(.cs-native)').forEach(csEnhance);
  root.querySelectorAll?.('select.cs-native').forEach(csSync);
}

/** Watch the document so selects in re-rendered pages and modals are enhanced automatically. */
function installCustomSelects(){
  // Progressive enhancement: skip silently in minimal DOMs (render tests, very old browsers).
  if(typeof window==='undefined'||typeof document==='undefined'||typeof MutationObserver==='undefined'||!document.body?.querySelectorAll)return;
  if(window.__csInstalled)return;window.__csInstalled=true;
  enhanceSelects(document);
  let queued=false;
  new MutationObserver(()=>{
    if(queued)return;queued=true;
    queueMicrotask(()=>{queued=false;if(csOpen&&!csOpen.trigger.isConnected)csClose(false);enhanceSelects(document);csRanges(document);});
  }).observe(document.body,{childList:true,subtree:true});
  csRanges(document);
  document.addEventListener('input',e=>{if(e.target?.matches?.('input[type=range]'))rangeFill(e.target);},true);
  document.addEventListener('pointerdown',e=>{if(csOpen&&!csOpen.list.contains(e.target)&&!csOpen.trigger.contains(e.target))csClose(false);},true);
  window.addEventListener('resize',()=>csPlace());
  window.addEventListener('scroll',e=>{if(csOpen&&!csOpen.list.contains(e.target))csPlace();},true);
}


// SOURCE MODULE: js/app.js




























// The renderer registry is maintained separately from action orchestration.
const components = pageRenderers;
const names=Object.fromEntries(views.map(v=>[v.id,v.label]));
let mobileOpen=false,toastTimer=null,serverStatus=null,monitorTimer=null,monitorBusy=false,lastMonitorSync=0,expandedNavGroup=null,lastRenderedRoute=null;
// Pages removed from the website: manual field observation and its survey/monitoring/review/follow-up/PDF pages
// (the CCTV AI automates input) and the business model (moved to the pitch deck).
const REMOVED_ROUTES={observation:'cctv',business:'overview',pipeline:'overview',equipment:'overview',
 survey:'cctv',monitor:'cctv',classification:'vehicles',operations:'vehicles',documents:'mapview',standards:'reports'};
const currentPage=()=>{let p=decodeURIComponent(location.hash.replace('#',''))||'overview';p=REMOVED_ROUTES[p]||p;return components[p]?p:'overview';};
function sidebar(){
  const active=currentPage();
  const open=expandedNavGroup===null?sectionForRoute(active):expandedNavGroup;
  return `<aside class="sidebar ${mobileOpen?'open':''}" id="sidebar" aria-label="${t('shell.openNav')}"><div class="brand"><span class="brand-mark"><img src="./assets/simpul-logo.jpg" alt="Logo SIMPUL" width="40" height="40"></span><div><div class="wordmark">SIMPUL</div><small>Mobility intelligence</small></div></div><nav class="nav-area" aria-label="${t('shell.openNav')}">${renderNavigation(active,open)}</nav><div class="sidebar-foot"><div class="mini">${t('shell.workspace')}</div><strong>${safe(getState().project.name)}</strong><div class="presence"><span class="dot"></span> ${t('shell.local')}</div><button type="button" data-route="settings">${icon('settings-2',13)} &nbsp; ${t('shell.settings')}</button></div></aside>`;
}
function layout(){const route=currentPage(),names=Object.fromEntries(views.map(v=>[v.id,labelForRoute(v.id,v.label)])),dateStr=new Intl.DateTimeFormat(getLanguage()==='en'?'en-US':'id-ID',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Jakarta'}).format(new Date()),lang=getLanguage();return `<div class="shell">${sidebar()}<div class="mobile-curtain ${mobileOpen?'show':''}" data-action="close-mobile"></div><div class="workspace"><header class="topbar"><div class="crumb"><button class="hamburger" data-action="toggle-mobile" aria-label="${t('shell.openNav')}">${icon('menu',22)}</button><span class="crumb-section">${sectionTitleForRoute(route)}</span>${icon('chevron-right',13)}<strong>${names[route]}</strong></div><div class="top-actions"><div class="header-date">${dateStr} - WIB</div><div class="header-divider"></div><div class="language-switch" role="group" aria-label="Language"><span>${icon('languages',15)}</span><button type="button" data-action="switch-language" data-language="en" aria-pressed="${lang==='en'}">EN</button><button type="button" data-action="switch-language" data-language="id" aria-pressed="${lang==='id'}">ID</button></div><div class="partner-logos"><img src="./assets/jakarta-coat-of-arms.png" alt="Lambang Provinsi DKI Jakarta" width="40" height="45"><img src=".data:image/png;base64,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" alt="AIERA Foundation" width="40" height="42"><img src="./assets/itb-seal-blue.png" alt="Institut Teknologi Bandung" width="44" height="44"></div></header><main class="main" id="main-content">${components[route]()}<footer class="app-footer"><span><img class="footer-crest" src="./assets/simpul-logo.jpg" alt="" width="16" height="16"> © 2026 SIMPUL / iSeeDesignITB / SI Bridges Indonesia 2026</span><span><a href="#creators">${t('shell.about')}</a> / <a href="https://www.linkedin.com/in/wlmoi/" target="_blank" rel="noopener noreferrer">${t('shell.linkedin')}</a></span></footer></main></div></div><nav class="mobile-bottom-nav" aria-label="${t('shell.quickNav')}">${[['overview','layout-dashboard',labelForRoute('overview','Overview')],['cctv','cctv','CCTV AI'],['vehicles','car-front',labelForRoute('vehicles','Vehicle Problem')],['simulation','git-compare-arrows',labelForRoute('simulation','Simulation')],['evaluation','clipboard-check',labelForRoute('evaluation','Evaluation')]].map(v=>`<button type="button" data-route="${v[0]}" class="${route===v[0]?'active':''}" aria-label="${v[2]}">${icon(v[1],19)}<span>${v[2]}</span></button>`).join('')}</nav><div class="toasts" id="toasts" aria-live="polite"></div>`;}
let introIndex=0,introPlaying=false,introTimer=null;
function syncIntro(){
 clearTimeout(introTimer);introTimer=null;
 const panel=document.querySelector('.simpul-intro');
 if(!panel){introPlaying=false;return;}
 const stages=getIntroStages(),stage=stages[introIndex];
 panel.dataset.introStage=String(introIndex);
 panel.classList.toggle('intro-playing',introPlaying);
 panel.querySelector('#intro-count').textContent=`0${introIndex+1} — 04 — ${stage.label.toUpperCase()}`;
 panel.querySelector('#intro-title').textContent=stage.title;
 panel.querySelector('#intro-description').textContent=stage.text;
 const destination=panel.querySelector('#intro-destination');
 destination.textContent=stage.cta+' ↗';destination.dataset.route=stage.route;
 panel.querySelectorAll('[data-action="intro-stage"]').forEach((button,index)=>button.setAttribute('aria-pressed',String(index===introIndex)));
 const play=panel.querySelector('[data-action="intro-play"]');
 play.textContent=introPlaying?(getLanguage()==='en'?'Pause':'Jeda'):(getLanguage()==='en'?'Play tour':'Putar tour');play.setAttribute('aria-pressed',String(introPlaying));
 // Only user-requested playback advances the explanation. No data is changed.
 if(introPlaying)introTimer=setTimeout(()=>{if(introIndex===stages.length-1)introPlaying=false;else introIndex++;syncIntro();},6000);
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){introPlaying=false;syncIntro();}});
function render(){
  const route=currentPage();
  const changed=route!==lastRenderedRoute;
  const first=lastRenderedRoute===null;
  if(lastRenderedRoute==='cctv')deactivateCctv();
  if(lastRenderedRoute==='overview')deactivateHomeSim();
  document.getElementById('app').innerHTML=layout();
  lastRenderedRoute=route;
  syncIntro();
  // Motion is a progressive enhancement; page data and events work without it.
  if(changed){
    const main=document.getElementById('main-content');
    requestAnimationFrame(()=>{
      if(main?.isConnected && currentPage()===route){
        enterPage(main,{initial:first});
        accentActiveNav(document.getElementById('sidebar'));
      }
    });
  }
  if(route==='overview')activateHomeSim(document.querySelector('.mc-hero'));
  if(route==='cctv')activateCctv(document.querySelector('.cctv-page'),{threshold:Number(getState().fieldSettings?.dwellThresholdSec)||60});
  if(route==='mapview')requestAnimationFrame(()=>activateMapView(getState(),(zone,coords)=>{
    updateState(s=>({...s,zonePins:{...(s.zonePins||{}),[zone]:coords}}));
    toast(`Titik referensi ${zone} disimpan sebagai pilihan pengamat`);
  }));
  if(mobileOpen && window.matchMedia('(max-width: 1020px)').matches){
    requestAnimationFrame(()=>openMobileDrawer(document.getElementById('sidebar'),document.querySelector('.mobile-curtain')));
  }
}
function go(p){mobileOpen=false;expandedNavGroup=sectionForRoute(p)||expandedNavGroup;if(currentPage()===p){render();window.scrollTo(0,0)}else location.hash=p;}
function toast(msg){
  let el=document.getElementById('toasts');if(!el)return;
  el.innerHTML=`<div class="toast">${icon('check',17)}<span>${safe(msg)}</span></div>`;
  showToast(el.firstElementChild);
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>{if(el)el.innerHTML=''},4800);
}
function modal(inner){const e=document.createElement('div');e.className='overlay';e.id='app-modal';e.innerHTML=`<div class="modal" role="dialog" aria-modal="true">${inner}</div>`;document.body.append(e);showModal(e);e.addEventListener('click',ev=>{if(ev.target===e)closeModal({animate:true})});setTimeout(()=>{if(e.isConnected&&!e.contains(document.activeElement))e.querySelector('input:not([type=hidden]),select')?.focus();},20)}
function closeModal({animate=false}={}){const overlay=document.getElementById('app-modal');if(overlay){if(animate)hideModal(overlay,()=>overlay.remove());else overlay.remove()}}
// Pure CSV builders live in js/services/export-data.js; the app only handles downloads.
function downloadObservations(){download('SIMPUL_observasi.csv',observationCsv(getState()),'text/csv;charset=utf-8');toast('CSV observasi berhasil disiapkan')}
function downloadPoliceCsv(){download('SIMPUL_traffic_review_manual_only.csv',policeCsv(getState()),'text/csv;charset=utf-8');toast('CSV klasifikasi tanpa data sintetis disiapkan')}
function downloadFieldReadings(){download('SIMPUL_interval_lapangan.csv',fieldReadingCsv(getState()),'text/csv;charset=utf-8');toast('CSV interval lapangan disiapkan')}
async function syncFieldReadings(){
 const items=getState().fieldReadings.filter(r=>r.source==='manual');
 if(!items.length)return toast('Belum ada interval pengamatan manual untuk dikirim.');
 if(!confirm(`Kirim ${items.length} interval pengamatan manual ke backend lokal?`))return;
 try{const data=await apiRequest('/api/field-readings/sync',{method:'POST',body:{items},timeout:15000});recordLocalActivity('field.sync',`${data.inserted} interval baru tersinkronisasi`);toast(`${data.inserted} interval baru tersimpan; ${data.alreadyPresent} sudah ada.`);}catch(err){toast('Sinkronisasi gagal: '+err.message);}
}
function downloadForecast(){download('SIMPUL_proyeksi_finansial.csv',forecastCsv(getState()),'text/csv;charset=utf-8');toast('Proyeksi finansial disiapkan')}
function downloadEquipment(){download('SIMPUL_bom.csv',equipmentCsv(getState()),'text/csv;charset=utf-8');toast('Daftar perangkat disiapkan')}
function resetScenario(){updateState(s=>({...s,scenario:initialData().scenario,lastAnalysis:null}));toast('Parameter skenario dikembalikan')}
function resetFinance(){updateState(s=>({...s,finance:initialData().finance}));toast('Asumsi finansial dikembalikan')}
function startSession(){const state=getState();if(state.activeSession)return toast('Sesi sudah berjalan');const item={id:uid('ses'),startedAt:nowIso(),zone:document.getElementById('current-zone')?.value||'Zona A',period:document.getElementById('current-period')?.value||'Jam sibuk',source:'manual',status:'Berjalan'};updateState(s=>({...s,activeSession:item,sessions:[...s.sessions,item]}));recordLocalActivity('session.start','Sesi observasi dimulai di '+item.zone);toast('Sesi manual dimulai')}
function endSession(){if(!getState().activeSession)return toast('Tidak ada sesi aktif');updateState(s=>({...s,activeSession:null,sessions:s.sessions.map(x=>x.id===s.activeSession.id?{...x,endedAt:nowIso(),status:'Selesai'}:x)}));recordLocalActivity('session.end','Sesi observasi diakhiri');toast('Sesi diakhiri dan disimpan')}
function recordLocalActivity(kind,message,level='info'){
 updateState(s=>({...s,activityLog:[...(s.activityLog||[]),{id:uid('log'),at:nowIso(),kind,message,level}].slice(-500)}));
}
function monitorCsv(){download('SIMPUL_monitoring_log.csv',monitoringCsv(getState()),'text/csv;charset=utf-8');toast('Log monitoring diekspor dalam CSV')}
async function refreshMonitor({silent=false}={}){
 if(monitorBusy)return;monitorBusy=true;
 try{const [health,summary,logs,stream]=await Promise.all([
  apiRequest('/api/monitor/health',{timeout:5000}),apiRequest('/api/monitor/summary',{timeout:5000}),apiRequest('/api/monitor/logs?limit=60',{timeout:5000}),apiRequest('/api/monitor/stream/status',{timeout:5000})]);
  updateState(s=>({...s,monitorRemote:{connected:true,health,summary,logs:logs.items,stream,checkedAt:nowIso()}}));
  if(!silent)toast('Monitoring backend diperbarui');
 }catch(e){updateState(s=>({...s,monitorRemote:{connected:false,message:e.message,checkedAt:nowIso()}}));if(!silent)toast('Backend belum tersedia; monitoring lokal tetap aktif');}
 finally{monitorBusy=false;}
}
async function syncMonitorAutomatically(){
 const items=getState().observations.filter(x=>x.source==='manual').map(x=>({id:x.id,at:x.at,type:x.type,vehicle:x.vehicle,duration:x.duration,zone:x.zone,source:'manual',note:x.note||'',sessionId:x.sessionId||null,zoneContext:x.zoneContext||'unknown',laneBlocked:x.laneBlocked||'unknown',pedestrianBlocked:x.pedestrianBlocked||'unknown',queueObserved:x.queueObserved||'unknown',signageVerified:x.signageVerified===true,evidenceReference:x.evidenceReference||''}));
 if(!items.length)return;
 try{
  const result=await apiRequest('/api/observations/sync',{method:'POST',body:{items},timeout:10000});
  if(result.inserted||result.telemetry?.written)recordLocalActivity('monitor.autosync',`${result.inserted} event manual baru, ${result.telemetry?.written??0} dikirim ke InfluxDB`);
 }catch(e){console.warn('SIMPUL autosync: backend unavailable (data retained locally)');}
}
async function flushTelemetry(probe=false){
 try{const result=await apiRequest(probe?'/api/monitor/stream/status?probe=true':'/api/monitor/stream/flush',{method:probe?'GET':'POST',timeout:6500});
  if(probe){toast(result.configured?(result.reachable?'InfluxDB dapat diakses dari backend':'InfluxDB dikonfigurasi tetapi belum terjangkau'):'InfluxDB belum dikonfigurasi. Jalankan Docker Compose monitoring.');}
  else {toast(result.status==='delivered'?`${result.written} pengamatan terkirim ke InfluxDB`:`Status antrean: ${result.status}; ${result.pending??0} pending`);}
  refreshMonitor({silent:true});
 }catch(e){toast('Tidak dapat memeriksa InfluxDB: '+e.message);}
}
function manageMonitorPolling(){
 if(monitorTimer){clearInterval(monitorTimer);monitorTimer=null;}
 if(currentPage()==='monitor'){refreshMonitor({silent:true});monitorTimer=setInterval(()=>{if(currentPage()==='monitor'&&!document.hidden){refreshMonitor({silent:true});if(getState().monitorAutoSync&&Date.now()-lastMonitorSync>=30000){lastMonitorSync=Date.now();syncMonitorAutomatically();}}},15000);}
}
async function runSumo(){const button=document.querySelector('[data-action="run-sumo"]');if(button){button.disabled=true;button.textContent='Memeriksa backendâ€¦'}
 try{
  const data=await apiRequest('/api/status',{timeout:3000});
  if(!data.engineAvailable)throw new Error('Engine SUMO/netconvert belum terpasang. Lihat README.');
  const p=getState().scenario;
  const job=await apiRequest('/api/simulation',{method:'POST',body:{...p,seeds:2},timeout:10000});
  recordLocalActivity('simulation.submit','Pekerjaan SUMO diminta ke backend');
  toast('SUMO dijalankan di server, menunggu hasil');
  for(let i=0;i<90;i++){
    await new Promise(r=>setTimeout(r,1500));
    const j=await apiRequest(`/api/simulation/${encodeURIComponent(job.jobId)}`,{timeout:10000});
    if(j.status==='failed')throw new Error(j.error||'SUMO gagal');
    if(j.status==='complete'){
      updateState(s=>({...s,lastAnalysis:j.result,history:[...s.history,{id:uid('run'),engine:'sumo',createdAt:nowIso()}]}));
      recordLocalActivity('simulation.complete','Simulasi SUMO koridor uji selesai');
      toast('SUMO selesai: hasil jaringan uji sintetis dimuat');return;
    }
  }
  throw new Error('Pekerjaan belum selesai; lihat log server.');
 }catch(e){toast(e.message||'Gagal menjalankan SUMO');console.error(e)}finally{render()}}

async function searchLocation(query){
  try{const data=await apiRequest('/api/geo/search?q='+encodeURIComponent(query));
    updateState(s=>({...s,context:{...s.context,query,results:data.results}}));
    toast(`${data.results.length} lokasi dari OpenStreetMap ditampilkan`);
  }catch(e){toast(e.message)}
}
async function connectedAction(action,el){
  try{
    if(action==='check-apis'){
      const [status,services]=await Promise.all([apiRequest('/api/status'),apiRequest('/api/integrations')]);
      updateState(s=>({...s,integrationStatus:{backend:true,status,services,checkedAt:nowIso()}}));
      toast('Backend terhubung. Periksa status masing-masing provider.');return;
    }
    if(action==='select-geo'){
      const index=Number(el.dataset.index),p=getState().context.results[index];
      if(!p||!Number.isFinite(p.lat)||!Number.isFinite(p.lon))throw new Error('Lokasi tidak valid.');
      updateState(s=>({...s,project:{...s.project,geo:{...p}},context:{...s.context,weather:null,nearby:null,traffic:null,mapVisible:false},contextPlus:{historyDay:s.contextPlus?.historyDay||'2026-10-20',year:s.contextPlus?.year||2026,destination:null}}));
      toast('Lokasi studi diperbarui berdasarkan hasil OSM');return;
    }
    if(action==='load-map'){if(!getState().project.geo)throw new Error('Pilih lokasi terlebih dahulu.');updateState(s=>({...s,context:{...s.context,mapVisible:true}}));return;}
    if(action==='fetch-weather'||action==='fetch-nearby'||action==='fetch-traffic'){
      const p=getState().project.geo;if(!p)throw new Error('Pilih lokasi dari pencarian OpenStreetMap terlebih dahulu.');
      const part=`lat=${p.lat}&lon=${p.lon}`;
      const key=action==='fetch-weather'?'weather':action==='fetch-nearby'?'nearby':'traffic';
      const url=key==='weather'?'/api/context/weather?'+part:key==='nearby'?'/api/geo/nearby?'+part:'/api/traffic/live?'+part;
      toast(key==='weather'?'Mengambil data cuacaâ€¦':key==='nearby'?'Mencari fasilitas sekitarâ€¦':'Mengambil snapshot lalu lintasâ€¦');
      const result=await apiRequest(url,{timeout:30000});
      updateState(s=>({...s,context:{...s.context,[key]:result}}));
      toast(key==='weather'?'Cuaca Open-Meteo berhasil dimuat':key==='nearby'?'Fasilitas dari Overpass berhasil dimuat':'Data TomTom berhasil dimuat');return;
    }
    if(action==='sync-observations'){
      const items=getState().observations.filter(x=>x.source==='manual').map(x=>({id:x.id,at:x.at,type:x.type,vehicle:x.vehicle,duration:x.duration,zone:x.zone,source:'manual',note:x.note||'',sessionId:x.sessionId||null,zoneContext:x.zoneContext||'unknown',laneBlocked:x.laneBlocked||'unknown',pedestrianBlocked:x.pedestrianBlocked||'unknown',queueObserved:x.queueObserved||'unknown',signageVerified:x.signageVerified===true,evidenceReference:x.evidenceReference||''}));
      if(!items.length)throw new Error('Belum ada rekaman manual. Buat sesi dan masukkan kejadian dahulu.');
      if(!confirm(`Kirim ${items.length} rekaman manual ke SQLite pada server lokal? Data sintetis tidak akan dikirim.`))return;
      const result=await apiRequest('/api/observations/sync',{method:'POST',body:{items},timeout:15000});
      toast(`${result.inserted} rekaman baru tersinkronisasi; ${result.alreadyPresent} sudah ada.`);return;
    }
    if(action==='pull-observations'){
      const result=await apiRequest('/api/observations');
      const known=new Set(getState().observations.map(x=>x.id));const newer=result.items.filter(x=>!known.has(x.id)&&x.source==='manual');
      updateState(s=>({...s,observations:[...s.observations,...newer]}));
      toast(`${newer.length} rekaman baru ditarik dari SQLite`);return;
    }
    if(action==='ai-insights'){
      const events=getState().observations.filter(x=>x.source==='manual');
      if(!events.length)throw new Error('Analisis AI memerlukan minimal satu observasi manual. Data sintetis tidak dikirim.');
      const byType={},byZone={};let sum=0;
      for(const e of events){byType[e.type]=(byType[e.type]||0)+1;byZone[e.zone]=(byZone[e.zone]||0)+1;sum+=Number(e.duration)||0;}
      const result=await apiRequest('/api/ai/insights',{method:'POST',body:{count:events.length,meanDwellSec:sum/events.length,byType,byZone},timeout:45000});
      updateState(s=>({...s,aiInsights:{...result,createdAt:nowIso(),sourceEvents:events.length}}));
      toast('Analisis SI diterima; tetap membutuhkan peninjauan manusia');return;
    }
  }catch(e){toast(e.message||'API gagal diproses');console.error('SIMPUL API',e)}
}
async function contextPlusAction(action,el){
  try{
    if(action==='ctx-select-poi'){
      const lat=Number(el.dataset.lat),lon=Number(el.dataset.lon);
      if(!Number.isFinite(lat)||!Number.isFinite(lon))throw new Error('Koordinat fasilitas tidak tersedia.');
      updateState(s=>({...s,contextPlus:{...s.contextPlus,destination:{lat,lon}}}));
      toast('Tujuan diisi dari fasilitas OSM');return;
    }
    const p=getState().project.geo;
    if(!p)throw new Error('Pilih lokasi studi pada halaman Peta & Data Konteks terlebih dahulu.');
    const query=new URLSearchParams({lat:String(p.lat),lon:String(p.lon)});
    const services={
      'ctx-reverse':['reverse','/api/geo/reverse'],
      'ctx-crossings':['crossings','/api/geo/crossings'],
      'ctx-airquality':['airquality','/api/context/air-quality'],
      'ctx-forecast':['forecast','/api/context/forecast'],
      'ctx-elevation':['elevation','/api/context/elevation'],
      'ctx-history':['history','/api/context/history'],
      'ctx-holidays':['holidays','/api/context/holidays'],
      'ctx-isochrone':['isochrone','/api/accessibility/isochrone']
    };
    const conf=services[action];if(!conf)throw new Error('Tindakan tidak dikenal.');
    if(action==='ctx-history'){
      const day=document.getElementById('ctx-history-day')?.value;
      if(!day)throw new Error('Tanggal historis belum dipilih.');query.set('day',day);
      updateState(s=>({...s,contextPlus:{...s.contextPlus,historyDay:day}}));
    }
    if(action==='ctx-holidays'){
      query.delete('lat');query.delete('lon');const year=document.getElementById('ctx-year')?.value||'2026';query.set('year',year);
      updateState(s=>({...s,contextPlus:{...s.contextPlus,year:Number(year)}}));
    }
    if(action==='ctx-isochrone')query.set('minutes',String(el.dataset.minutes||10));
    const result=await apiRequest(conf[1]+'?'+query.toString(),{timeout:35000});
    updateState(s=>({...s,contextPlus:{...s.contextPlus,[conf[0]]:{data:result,checkedAt:nowIso()}}}));
    toast('Data '+(result.provider||'API')+' berhasil dimuat.');
  }catch(err){toast(err.message||'Gagal meminta data dari API');console.error('SIMPUL Context+ API',err)}
}
async function requestRoute(){
  try{
    const p=getState().project.geo;if(!p)throw new Error('Pilih lokasi studi terlebih dahulu.');
    const lat=Number(document.getElementById('ctx-dest-lat')?.value),lon=Number(document.getElementById('ctx-dest-lon')?.value);
    if(!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)throw new Error('Koordinat tujuan tidak valid.');
    const mode=document.getElementById('ctx-route-mode')?.value||'foot-walking';
    const qs=new URLSearchParams({lat:String(p.lat),lon:String(p.lon),destLat:String(lat),destLon:String(lon),mode});
    const result=await apiRequest('/api/accessibility/route?'+qs.toString(),{timeout:35000});
    updateState(s=>({...s,contextPlus:{...s.contextPlus,destination:{lat,lon},route:{data:result,checkedAt:nowIso()}}}));
    toast('Rute '+mode+' berhasil dihitung berdasarkan data peta.');
  }catch(err){toast(err.message||'Gagal menghitung rute');console.error('SIMPUL route',err)}
}
async function osintAction(action){
 try{
  if(action==='osint-clear'){
   updateState(s=>({...s,osintLookup:null}));toast('Hasil berita publik lokal dihapus');return;
  }
  if(action==='osint-status'){
   const status=await apiRequest('/api/v1/public-intelligence/status',{timeout:10000});
   updateState(s=>({...s,osintLookup:{...(s.osintLookup||{}),status}}));
   toast(status.available?'Adapter OpenOSINT siap':'Adapter belum siap; lihat status di halaman');return;
  }
  const lat=Number(document.getElementById('osint-lat')?.value),lon=Number(document.getElementById('osint-lon')?.value);
  const topic=document.getElementById('osint-topic')?.value||'fatmawati';
  const radius_km=Number(document.getElementById('osint-radius')?.value||3);
  const minutes=Number(document.getElementById('osint-minutes')?.value||60);
  if(!document.getElementById('osint-lat')?.value || !document.getElementById('osint-lon')?.value || !Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180) throw new Error('Titik studi belum tersedia. Pilih pada peta atau isi koordinat.');
  const data=await apiRequest('/api/v1/public-intelligence/news',{method:'POST',body:{lat,lon,topic,radius_km,minutes},timeout:32000});
  updateState(s=>({...s,osintLookup:{...data,status:{available:true,notice:data.notice}}}));
  recordLocalActivity('public-intelligence.lookup',`Konteks publik ${topic}: ${data.items.length} lokasi berita, bukan bukti pelanggaran`);
  toast(`${data.items.length} konteks berita ditemukan, perlu verifikasi sumber`);
 }catch(err){toast(err.message||'OpenOSINT belum tersedia');console.warn('SIMPUL OpenOSINT',err)}
}

async function importPdfDocument(){
 const input=document.getElementById('doc-pdf-file');const file=input?.files?.[0];
 if(!file)return toast('Pilih satu dokumen PDF.');
 if(file.size>10*1024*1024)return toast('Ukuran PDF maksimum 10 MB.');
 if(location.protocol==='file:')return toast('Impor PDF memerlukan backend; jalankan python server/app.py.');
 const form=new FormData();form.append('file',file,file.name);
 try{
   const headers={};const token=getSessionApiToken();if(token)headers.Authorization='Bearer '+token;
   const result=await fetch('/api/v1/documents/import',{method:'POST',headers,body:form});
   const payload=await result.json();if(!result.ok)throw new Error(payload.detail||'Impor gagal.');
   const data=await apiRequest('/api/v1/documents/records',{timeout:15000});
   updateState(s=>({...s,pdfEvidence:{...s.pdfEvidence,lastImport:payload,items:data.items}}));
   recordLocalActivity('documents.import',`Impor PDF ${payload.recordsFound} kandidat tanpa data identitas`);
   toast(`${payload.recordsFound} kandidat terindeks dari PDF; perlu pemeriksaan manusia.`);
 }catch(error){toast('Impor PDF gagal: '+error.message)}
}
async function refreshPdfRecords(){
 try{const data=await apiRequest('/api/v1/documents/records');updateState(s=>({...s,pdfEvidence:{...s.pdfEvidence,items:data.items}}));return data;}
 catch(error){toast('Indeks PDF belum tersedia: '+error.message);return null;}
}

function selectOverviewNode(el){
 const node=el.dataset.node,panel=document.getElementById('overview-node-inspector');
 if(!panel)return;
 const labels={station:['map.station','map.stationDetail'],zoneA:['map.zoneA','map.zoneDetail'],zoneB:['map.zoneB','map.zoneDetail'],zoneC:['map.zoneC','map.zoneDetail'],pickup:['map.pickup','map.pickupDetail']};
 const selected=labels[node]||labels.station;
 panel.innerHTML=`<div><span class="overview-node-kicker">${safe(t(selected[0]))}</span><strong>${safe(t(selected[1]))}</strong></div>${node==='station'?`<a href="https://jakcctv.jakarta.go.id/publik" target="_blank" rel="noopener noreferrer">${icon('video',14)} ${safe(t('map.cctv'))}</a>`:''}<button type="button" class="overview-node-map-link" data-route="mapview">${icon('map',14)} ${safe(t('map.openMap'))}</button>`;
 document.querySelectorAll('.overview-map-node').forEach(button=>button.setAttribute('aria-pressed',String(button===el)));
}

function handleAction(action,el){switch(action){
case 'switch-language':setLanguage(el.dataset.language);introIndex=0;render();refreshDomI18n();break;
case 'select-overview-node':selectOverviewNode(el);break;
case 'scene-alternative':{const scene=el.closest('.corridor-lab'),key=el.dataset.scene;if(!['A0','A1','A2'].includes(key))break;scene.dataset.scene=key;scene.querySelectorAll('.scene-switch button').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));scene.querySelector('.scene-description').textContent=({A0:'A0: ilustrasi ruang jalan dan aktivitas penjemputan.',A1:'A1: ilustrasi pemusatan aktivitas di area jemput.',A2:'A2: ilustrasi pengaturan titik dan durasi berhenti.'})[key];break;}
case 'preview-classifier':{const val=id=>document.getElementById('lab-'+id).value,duration=Number(val('duration')),out=document.getElementById('classifier-result');if(!Number.isFinite(duration)||duration<0||duration>86400){out.textContent='Isi durasi antara 0 dan 86400 detik.';break;}const result=classifyTrafficEvent({source:'demo',type:val('activity'),duration,pedestrianBlocked:val('pedestrian'),laneBlocked:val('lane'),queueObserved:val('queue')});out.textContent=result.priorityLabel+' - '+result.priorityReason+' Sumber: percobaan sintetis.';break;}

case 'intro-skip':{introPlaying=false;syncIntro();const target=document.getElementById('intro-end');target?.focus({preventScroll:true});target?.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});break;}
case 'intro-stage':introPlaying=false;introIndex=Math.max(0,Math.min(3,Number(el.dataset.index)||0));syncIntro();break;
case 'intro-next':{const stages=getIntroStages();introPlaying=false;introIndex=(introIndex+1)%stages.length;syncIntro();break;}
case 'intro-prev':{const stages=getIntroStages();introPlaying=false;introIndex=(introIndex+stages.length-1)%stages.length;syncIntro();break;}
case 'intro-play':introPlaying=!introPlaying;syncIntro();break;
case 'home-demo-play':case 'home-demo-replay':case 'home-demo-step':case 'home-demo-next':case 'home-demo-prev':case 'home-demo-close':case 'home-demo-camera-reset':case 'home-demo-zoom-in':case 'home-demo-zoom-out':controlHomeDemo(action.replace('home-demo-',''),el.dataset.index);break;
case 'viewer-fullscreen':{if(el.closest('.mc-hero'))controlHomeDemo('expand');toggleViewerFullscreen(el.closest('[data-viewer]'));break;}
case 'intro-replay':introIndex=0;introPlaying=true;syncIntro();break;
case 'doc-status':apiRequest('/api/v1/documents/status').then(data=>{updateState(s=>({...s,pdfEvidence:{...s.pdfEvidence,status:data}}));toast('Status OCR diperbarui')}).catch(e=>toast(e.message));break;
case 'doc-reset':updateState(s=>({...s,pdfEvidence:{...s.pdfEvidence,filters:{}}}));break;
case 'doc-export':{const data=getState().pdfEvidence||{items:[],filters:{}};download('SIMPUL_pdf_observations_filtered.json',JSON.stringify({source:'uploaded_pdf',status:'unverified',records:filterDocumentRecords(data.items,data.filters)},null,2));toast('Hasil PDF yang sedang difilter disiapkan');break;}
case 'map-reset-zones':if(confirm('Hapus semua titik referensi zona yang dibuat manual?'))updateState(s=>({...s,zonePins:{}}));break;
case 'osint-status':case 'osint-search':case 'osint-clear':osintAction(action);break;
case 'toggle-mobile':{if(mobileOpen)closeMobileDrawer(document.getElementById('sidebar'),document.querySelector('.mobile-curtain'),()=>{mobileOpen=false;render()});else {mobileOpen=true;render();}break;}
case 'settings-tab':{setSettingsTab(el.dataset.tab);render();window.scrollTo(0,0);break;}
case 'toggle-nav-group':{
  const target=el.dataset.group;
  if(target===MORE_GROUP){
    const panel=el.closest('.nav-more')?.querySelector('.nav-more-panel');
    const open=panel?panel.hidden:true;
    expandedNavGroup=open?MORE_GROUP:'';
    el.setAttribute('aria-expanded',String(open));el.closest('.nav-more')?.classList.toggle('open',open);
    if(panel)toggleAccordion(panel,open);
    break;
  }
  const currentOpen=expandedNavGroup===null?sectionForRoute(currentPage()):expandedNavGroup;
  expandedNavGroup=currentOpen===target?'':target;
  const nav=el.closest('.nav-area');
  nav?.querySelectorAll('[data-nav-section]').forEach(section=>{
    const sectionId=section.dataset.navSection;
    const button=section.querySelector('.nav-fold-trigger');
    const panel=section.querySelector('.nav-fold-content');
    const shouldOpen=sectionId===expandedNavGroup;
    if(button){button.setAttribute('aria-expanded',String(shouldOpen));}
    if(panel && (shouldOpen || !panel.hidden))toggleAccordion(panel,shouldOpen);
  });
  break;
}
case 'close-mobile':closeMobileDrawer(document.getElementById('sidebar'),document.querySelector('.mobile-curtain'),()=>{mobileOpen=false;render()});break;
case 'export-survey':download('SIMPUL_survey_coverage_manual.json',JSON.stringify(exportSurveyCoverage(getState()),null,2));toast('Matriks survei diekspor dengan status review');break;
case 'export-operations':download('SIMPUL_operational_response_manual.json',JSON.stringify(exportOperations(getState()),null,2));toast('Daftar tindak lanjut diekspor tanpa catatan bebas');break;
case 'export-police-csv':downloadPoliceCsv();break;
case 'export-police-json':{download('SIMPUL_traffic_review_manual_only.json',JSON.stringify(makePoliceReviewBundle(getState()),null,2));toast('Berkas review JSON disiapkan, tanpa data ilustratif');break;}

case 'add-field-reading':modal(fieldReadingModal());break;
case 'add-decision':modal(decisionModal());break;
case 'export-field-readings':downloadFieldReadings();break;
case 'sync-field-readings':syncFieldReadings();break;
case 'delete-field-reading':if(confirm('Hapus interval ini dari penyimpanan lokal? Data yang sudah tersinkronisasi ke server tidak otomatis terhapus.')){updateState(s=>({...s,fieldReadings:s.fieldReadings.filter(r=>r.id!==el.dataset.id)}));recordLocalActivity('field.delete','Interval manual dihapus lokal','warning');toast('Interval dihapus dari browser');}break;
case 'close-modal':closeModal();break;
case 'start-session':startSession();break;
case 'end-session':endSession();break;
case 'clear-demo':{const count=getState().observations.filter(e=>e.source==='demo').length;if(!count)return toast('Tidak ada data ilustratif');if(confirm(`Hapus ${count} kejadian sintetis? Rekaman manual tetap tersimpan.`)){updateState(s=>({...s,observations:s.observations.filter(e=>e.source!=='demo')}));recordLocalActivity('data.cleanup','Data sintetis sintetis dihapus');toast('Data contoh dihapus')}}break;
case 'delete-event':if(getState().responseCases?.some(c=>c.eventId===el.dataset.id)){toast('Rekaman sudah memiliki tindak lanjut. Ekspor/arsipkan catatan dulu sebelum menghapus sumber.');break;}if(confirm('Hapus satu kejadian ini?')){updateState(s=>({...s,observations:s.observations.filter(e=>e.id!==el.dataset.id)}));recordLocalActivity('observation.delete','Satu kejadian dihapus','warning');toast('Kejadian dihapus')}break;
case 'run-simulation':updateState(s=>({...s,lastAnalysis:heuristicSimulation(s.scenario),history:[...s.history,{id:uid('run'),engine:'heuristic',createdAt:nowIso()}]}));recordLocalActivity('simulation.demo','Estimasi heuristik ilustratif dijalankan');toast('Estimasi heuristik ilustratif diperbarui');break;
case 'run-sumo':runSumo();break;
case 'ctx-reverse':case 'ctx-crossings':case 'ctx-airquality':case 'ctx-forecast':case 'ctx-elevation':case 'ctx-history':case 'ctx-holidays':case 'ctx-isochrone':case 'ctx-select-poi':contextPlusAction(action,el);break;
case 'check-apis':case 'select-geo':case 'load-map':case 'fetch-weather':case 'fetch-traffic':case 'fetch-nearby':case 'sync-observations':case 'pull-observations':case 'ai-insights':connectedAction(action,el);break;
case 'refresh-monitor':refreshMonitor();break;
case 'export-monitor':monitorCsv();break;
case 'flush-telemetry':flushTelemetry(false);break;
case 'probe-telemetry':flushTelemetry(true);break;
case 'reset-monitor-filters':updateState(s=>({...s,monitorFilter:{source:'all',zone:'all',range:'all'}}));break;
case 'reset-scenario':resetScenario();break;
case 'reset-finance':resetFinance();break;


case 'select-equipment':updateState(s=>({...s,equipmentMode:el.dataset.value}));break;
case 'export-executive-brief':{download('SIMPUL_Executive_Brief_EN.html',buildExecutiveBriefHTML(getState()),'text/html;charset=utf-8');toast('Executive brief berbahasa Inggris siap dibuka atau dicetak');break;}
case 'export-evidence-package':{const bundle=buildStandardsBundle(getState());download('SIMPUL_evidence_bundle_v1.json',JSON.stringify(bundle,null,2));recordLocalActivity('export.evidence','Evidence bundle manual diekspor');toast('Evidence bundle dengan kualitas dan provenance diekspor');break;}
case 'export-study-geojson':{try{download('SIMPUL_study_reference.geojson',JSON.stringify(buildProjectGeoJSON(getState()),null,2),'application/geo+json');toast('GeoJSON lokasi referensi proyek berhasil diekspor')}catch(error){toast(error.message)}break;}
case 'export-observations':downloadObservations();break;
case 'export-forecast':downloadForecast();break;
case 'export-equipment':downloadEquipment();break;
case 'export-report':download('SIMPUL_laporan.json',JSON.stringify(makeReport(),null,2));toast('Laporan dengan asumsi dan keterbatasan diekspor');break;
case 'export-backup':download('SIMPUL_backup.json',exportState());toast('Backup workspace diunduh');break;
case 'save-api-token':{
  const value=document.getElementById('simpul-api-token')?.value?.trim()||'';
  if(!value)return toast('Masukkan token API dari environment backend.');
  setSessionApiToken(value);
  document.getElementById('simpul-api-token').value='';
  toast('Token API disimpan hanya untuk sesi tab ini.');render();break;
}
case 'clear-api-token':setSessionApiToken('');toast('Token sesi dihapus.');render();break;
case 'reset-data':if(confirm('Reset seluruh pekerjaan menjadi data sintetis awal? Backup terlebih dahulu jika diperlukan.')){resetState();toast('Workspace direset ke data awal')}break;
default:if(action.startsWith('goto-')){const target=action.slice(5);go(REMOVED_ROUTES[target]||target);}}
}
document.addEventListener('click',e=>{const route=e.target.closest('[data-route]');if(route){go(route.dataset.route);return;}const action=e.target.closest('[data-action]');if(action){e.preventDefault();handleAction(action.dataset.action,action);}});
document.addEventListener('input',e=>{if(e.target.id==='simpul-nav-search'){filterNavigation(e.target.closest('.nav-area'),e.target.value);return;}if(e.target.matches('input[type=range].scenario-input')){const display=document.querySelector(`[data-range-out="${e.target.id}"]`);if(display){const suffix=display.textContent.endsWith('%')?'%':display.textContent.endsWith('s')?'s':display.textContent.endsWith('m')?'m':'';display.textContent=e.target.value+suffix}}});
document.addEventListener('change',async e=>{const el=e.target;
 if(['vehicle-source','vehicle-type','vehicle-zone'].includes(el.id)){
  const key=el.id.replace('vehicle-','');
  updateState(s=>({...s,vehicleView:{...s.vehicleView,[key]:el.value,...(key==='source'?{zone:'all',type:'all'}:null)}}));return;
 }
 if(el.id==='fld-phase'){const scenario=document.getElementById('fld-scenario');if(scenario)scenario.value=el.value==='baseline'?'A0':'A1';return;}
 if(el.id==='compare-scenario'){updateState(s=>({...s,comparisonScenario:el.value}));return;}
 if(el.id==='field-dwell-threshold' || el.id==='guard-queue' || el.id==='guard-detour'){const mapping={'field-dwell-threshold':'dwellThresholdSec','guard-queue':'maxQueue','guard-detour':'maxDetour'},key=mapping[el.id],value=Number(el.value);if(Number.isFinite(value)&&value>=0)updateState(s=>({...s,fieldSettings:{...s.fieldSettings,[key]:value}}));return;}
 if(['class-source','class-priority','class-zone','class-review'].includes(el.id)){
  const key=el.id.replace('class-','');updateState(s=>({...s,policeFilter:{...s.policeFilter,[key]:el.value}}));return;
 }
 if(el.id==='monitor-auto-sync'){if(el.checked&&!confirm('Aktifkan sinkronisasi otomatis observasi manual ke server lokal setiap 30 detik selama halaman Monitoring dibuka?')){el.checked=false;return;}updateState(s=>({...s,monitorAutoSync:el.checked}));recordLocalActivity('monitor.auto',el.checked?'Sinkronisasi otomatis diaktifkan':'Sinkronisasi otomatis dimatikan');lastMonitorSync=0;return;}
 if(['monitor-source','monitor-range','monitor-zone'].includes(el.id)){const key=el.id.replace('monitor-','');updateState(s=>({...s,monitorFilter:{...s.monitorFilter,[key]:el.value}}));return;}
 if(el.matches('.scenario-input')){const key=el.id;const v=Number(el.value);updateState(s=>({...s,scenario:{...s.scenario,[key]:v},lastAnalysis:heuristicSimulation({...s.scenario,[key]:v})}));return;}
 if(el.matches('.finance-input')){updateState(s=>({...s,finance:{...s.finance,[el.id]:Math.max(0,Number(el.value)||0)}}));return;}
 if(el.matches('.equipment-input')){updateState(s=>({...s,equipmentPrices:{...s.equipmentPrices,[el.dataset.equip]:Math.max(0,Number(el.value)||0)}}));return;}
 if(el.id==='import-backup'&&el.files?.length){try{const content=await el.files[0].text();if(!confirm('Timpa semua data workspace dengan file backup ini?'))return;importState(content);toast('Backup dipulihkan')}catch(err){toast('Gagal mengimpor: '+err.message)}el.value='';}
});
document.addEventListener('submit',e=>{e.preventDefault();const id=e.target.id;const get=k=>document.getElementById(k)?.value||'';
 if(id==='document-upload-form'){importPdfDocument();return;}
 if(id==='document-filter-form'){const filters={zone:get('doc-zone').trim(),vehicle:get('doc-vehicle').trim(),color:get('doc-color').trim(),date:get('doc-date'),after:get('doc-after'),before:get('doc-before')};updateState(s=>({...s,pdfEvidence:{...s.pdfEvidence,filters}}));return;}
 if(id==='survey-protocol-form'){
  try{
    const before=getState().surveyProtocol;
    const next=normalizeProtocol({...before,replicates:Number(get('survey-replicates')),minMinutes:Number(get('survey-min')),maxMinutes:Number(get('survey-max'))});
    updateState(s=>({...s,surveyProtocol:next}));
    recordLocalActivity('survey.protocol','Protokol survei diperbarui (asumsi perencanaan)');
    toast('Protokol survei tersimpan; sesi akan dihitung ulang.');
  }catch(error){toast(error.message);}return;
 }
 if(id==='survey-review-form'){
  const sessionId=get('survey-review-id'),state=getState(),session=state.sessions.find(x=>x.id===sessionId&&x.source==='manual');
  if(!session)return toast('Sesi manual tidak ditemukan');
  const status=get('survey-review-status'),reviewer=get('survey-reviewer').trim().slice(0,80),note=get('survey-review-note').trim().slice(0,500),zeroConfirmed=document.getElementById('survey-zero')?.checked===true;
  if(!['pending','approved','rejected'].includes(status)||reviewer.length<2||note.length<10)return toast('Isi status, pemeriksa, dan alasan minimal 10 karakter.');
  const review={status,reviewer,note,zeroConfirmed,at:nowIso()};
  const quality=sessionQuality(session,review,state.observations,normalizeProtocol(state.surveyProtocol));
  if(status==='approved'&&!quality.accepted)return toast('Sesi tidak dapat diterima: '+quality.reasons.join('; '));
  updateState(s=>({...s,sessionReviews:{...s.sessionReviews,[sessionId]:review},activityLog:[...(s.activityLog||[]),{id:uid('log'),at:review.at,kind:'survey.review',message:'Sesi '+sessionId+' '+status+' (internal)',level:'info'}].slice(-500)}));
  closeModal();toast('Review sesi tersimpan');return;
 }
 if(id==='operation-form'){
  try{
    const draft=validateCaseDraft({eventId:get('operation-event'),owner:get('operation-owner'),action:get('operation-action'),dueAt:get('operation-due')},getState());
    const item={...draft,id:uid('case'),status:'open',createdAt:nowIso()};
    updateState(s=>({...s,responseCases:[...s.responseCases,item],responseAudit:[...s.responseAudit,{id:uid('log'),caseId:item.id,eventId:item.eventId,at:item.createdAt,status:'open',action:'created'}].slice(-2500)}));
    closeModal();toast('Tindak lanjut dibuat sebagai catatan internal');
  }catch(error){toast(error.message);}return;
 }
 if(id==='operation-update-form'){
  const caseId=get('operation-case-id'),state=getState(),record=state.responseCases.find(x=>x.id===caseId);
  try{
    const checked=validateCaseUpdate(record,get('operation-status'),get('operation-reason'));
    const at=nowIso();
    updateState(s=>({...s,responseCases:s.responseCases.map(c=>c.id===caseId?{...c,status:checked.status,updatedAt:at}:c),
      responseAudit:[...s.responseAudit,{id:uid('log'),caseId,eventId:record.eventId,at,status:checked.status,action:'status_change',reason:checked.reason}].slice(-2500)}));
    closeModal();toast('Status dan riwayat tindak lanjut disimpan');
  }catch(error){toast(error.message);}return;
 }
 if(id==='geo-search-form'){searchLocation(get('geo-query'));return;}
 if(id==='ctx-route-form'){requestRoute();return;}
 if(id==='event-form'){const duration=Number(get('event-duration'));if(!Number.isFinite(duration)||duration<0||duration>3600)return toast('Durasi harus antara 0â€“3600 detik');const active=getState().activeSession;if(!active){toast('Mulai sesi dari halaman Observasi sebelum mencatat kejadian');closeModal();go('observation');return;}
  const evidenceReference=get('event-evidence').trim().slice(0,80);
  const signageVerified=document.getElementById('event-signage')?.checked===true;
  if(signageVerified&&!evidenceReference)return toast('Isi ID referensi sebelum menandai rambu/fasilitas sudah diperiksa.');
  if(evidenceReference&&!/^[A-Za-z0-9:_-]+$/.test(evidenceReference))return toast('ID referensi hanya boleh huruf, angka, :, - dan _.');
  if(get('event-zone')!==active.zone)return toast('Zona kejadian harus sama dengan zona sesi aktif.');
  const item={id:uid('evt'),at:nowIso(),type:get('event-type'),vehicle:get('event-vehicle'),duration,zone:get('event-zone'),note:get('event-note').trim().slice(0,500),source:'manual',sessionId:active.id,
   zoneContext:get('event-context'),laneBlocked:get('event-lane'),pedestrianBlocked:get('event-pedestrian'),queueObserved:get('event-queue'),signageVerified,evidenceReference};closeModal();updateState(s=>({...s,observations:[...s.observations,item]}));recordLocalActivity('observation.create',`Kejadian ${item.type} dicatat di ${item.zone}`);toast('Observasi manual tersimpan');}
 if(id==='traffic-review-form'){
  const eventId=get('traffic-review-id'),event=getState().observations.find(x=>x.id===eventId),status=get('traffic-review-status'),reviewer=get('traffic-reviewer').trim().slice(0,80),reviewNote=get('traffic-review-note').trim().slice(0,600);
  if(!event||event.source!=='manual')return toast('Review hanya tersedia untuk rekaman lapangan manual.');
  if(!Object.hasOwn(REVIEW_STATUS,status))return toast('Status review tidak valid.');
  if(status!=='pending'&&(!reviewer||reviewNote.length<8))return toast('Isi label pemeriksa dan alasan minimal 8 karakter.');
  const current=getState().eventReviews?.[eventId]||null;
  const record={status,reviewer,note:reviewNote,at:nowIso(),version:(current?.version||0)+1};
  updateState(s=>({...s,eventReviews:{...s.eventReviews,[eventId]:record},classificationAudit:[...(s.classificationAudit||[]),{id:uid('review'),eventId,at:record.at,action:'update_status',status,reviewer}].slice(-1000)}));
  closeModal();recordLocalActivity('classification.review',`Catatan pemeriksaan kejadian ${eventId}: ${status}`);toast('Review internal disimpan dengan audit trail');return;
 }
 if(id==='field-reading-form'){
  const bounded=(key,min,max)=>{const v=Number(get(key));if(!Number.isFinite(v)||v<min||v>max||!Number.isInteger(v))throw new Error(`Nilai ${key} harus bilangan bulat antara ${min} dan ${max}`);return v;};
  try{
   const minutes=bounded('fld-minutes',5,240),passingVehicles=bounded('fld-passing',0,50000),stoppedVehicles=bounded('fld-stopped',0,50000),maxQueue=bounded('fld-queue',0,2000),accessMeters=bounded('fld-access',0,10000),pedestrians=bounded('fld-pedestrians',0,50000),availableBays=bounded('fld-bays',0,1000),occupiedBays=bounded('fld-occupied',0,1000);
   if(availableBays>0&&occupiedBays>availableBays)throw new Error('Ruang terisi tidak boleh melebihi kapasitas terukur.');
   if(availableBays===0&&occupiedBays>0)throw new Error('Kapasitas 0 berarti belum diketahui; isi ruang terisi dengan 0 juga.');
   if(stoppedVehicles>passingVehicles)throw new Error('Jumlah berhenti tidak boleh melebihi total kendaraan yang lewat pada interval yang sama.');
   const observedAt=new Date(get('fld-observed-at'));if(!Number.isFinite(observedAt.getTime())||observedAt.getTime()+minutes*60000>Date.now()+5*60000||observedAt.getTime()<Date.parse('2000-01-01'))throw new Error('Waktu awal interval tidak valid atau berada di masa depan.');
   const phase=get('fld-phase'),scenario=get('fld-scenario');if(phase==='baseline'&&scenario!=='A0')throw new Error('Baseline harus mencatat kondisi eksisting A0.');
   const reading={id:uid('interval'),at:observedAt.toISOString(),recordedAt:nowIso(),phase,scenario,period:get('fld-period'),zone:get('fld-zone'),minutes,passingVehicles,stoppedVehicles,maxQueue,accessMeters,pedestrians,blockedAccess:get('fld-blocked')==='yes',availableBays,occupiedBays,source:'manual',sessionId:getState().activeSession?.id??null,note:get('fld-note').trim().slice(0,400)};
   closeModal();updateState(s=>({...s,fieldReadings:[...s.fieldReadings,reading]}));recordLocalActivity('field.create',`Interval ${reading.phase} ${reading.minutes} menit ditambahkan untuk ${reading.zone}`);toast('Interval manual tersimpan dan dapat dievaluasi');
  }catch(err){toast(err.message);}return;
 }
 if(id==='decision-form'){
  const owner=get('dec-owner').trim().slice(0,100),reason=get('dec-reason').trim().slice(0,700),status=get('dec-status'),scenario=get('dec-scenario');
  if(!owner||reason.length<10)return toast('Penanggung jawab dan alasan minimal 10 karakter diperlukan.');
  if(!['draft','review','pilot','closed'].includes(status)||!['A0','A1','A2'].includes(scenario))return toast('Status keputusan tidak valid.');
  const item={id:uid('decision'),at:nowIso(),owner,reason,status,scenario,nextAction:get('dec-next').trim().slice(0,200),source:'internal-team-record',approvedByAuthority:false};
  closeModal();updateState(s=>({...s,decisions:[...s.decisions,item]}));recordLocalActivity('decision.create',`Catatan kajian ${scenario} dibuat (${status})`);toast('Catatan keputusan internal disimpan');return;
 }
 if(id==='project-form'){updateState(s=>({...s,project:{...s.project,name:get('project-name').trim().slice(0,90)||s.project.name,district:get('project-district').slice(0,120),description:get('project-desc').slice(0,500)}}));toast('Pengaturan proyek disimpan')}
});
window.addEventListener('hashchange',()=>{mobileOpen=false;expandedNavGroup=sectionForRoute(currentPage())||expandedNavGroup;render();window.scrollTo(0,0);manageMonitorPolling()});
window.addEventListener('keydown',e=>{
  const typing=document.activeElement?.matches?.('input,textarea,select,[contenteditable=true]');
  const searchShortcut=((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k') || (e.key==='/'&&!typing&&!e.ctrlKey&&!e.metaKey);
  if(searchShortcut){
    e.preventDefault();
    if(window.matchMedia('(max-width: 1020px)').matches && !mobileOpen){mobileOpen=true;render();}
    requestAnimationFrame(()=>document.getElementById('simpul-nav-search')?.focus());
    return;
  }
  if(e.key==='Escape'){
    const opened=document.getElementById('app-modal');
    if(opened)closeModal({animate:true});
    else if(mobileOpen)closeMobileDrawer(document.getElementById('sidebar'),document.querySelector('.mobile-curtain'),()=>{mobileOpen=false;render()});
    else {const field=document.getElementById('simpul-nav-search');if(field?.value){field.value='';filterNavigation(field.closest('.nav-area'),'');field.blur();}}
    return;
  }
  if((e.key==='Enter'||e.key===' ')&&document.activeElement?.dataset?.action==='select-equipment'){
    e.preventDefault();handleAction('select-equipment',document.activeElement);
  }
});
// Keep file demos and existing lab deep links on the original router.
if (!location.hash && location.pathname === '/' && /^https?:$/.test(location.protocol)) {
  location.replace('./assets/jakarta/index.html');
} else {
  subscribe(render);render();manageMonitorPolling();
}
installCustomSelects();
installDomI18n();
// PWA service worker, best-effort. HTTPS or localhost required.
if('serviceWorker' in navigator && location.protocol!=='file:'){
  const hadController=Boolean(navigator.serviceWorker.controller);let reloaded=false;
  // A new deploy installs a new versioned cache; reload once so the new files show without a manual refresh.
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hadController&&!reloaded){reloaded=true;location.reload();}});
  navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>reg.update?.()).catch(()=>{});
}
