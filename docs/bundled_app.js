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
 <div class="intro-top"><span class="intro-crest-wrap"><span class="intro-mark"><img src="./assets/simpul-logo.jpg" alt="" width="28" height="28"></span>${english?'SIMPUL TOUR / PROTOTYPE WALKTHROUGH':'KENALI SIMPUL / TUR PROTOTYPE'}</span><button type="button" class="intro-skip" data-action="intro-skip">${english?'Skip intro':'Lewati intro'} ↓</button></div>
 <div class="intro-grid"><div class="intro-copy" aria-live="polite" aria-atomic="true"><div class="intro-count" id="intro-count">01 / 04 / ${stages[0].label.toUpperCase()}</div><h2 id="intro-title">${stages[0].title}</h2><p id="intro-description">${stages[0].text}</p><button class="intro-link" id="intro-destination" data-route="${stages[0].route}">${stages[0].cta} ↗</button></div>
 <div class="intro-scene" aria-hidden="true"><div class="intro-station">MRT<span>FATMAWATI</span></div><div class="intro-road"><i class="intro-vehicle v1"></i><i class="intro-vehicle v2"></i><i class="intro-vehicle v3"></i></div><div class="intro-walk"><i></i><i></i><i></i></div><div class="intro-scan"></div><div class="intro-scene-label">ILUSTRASI ALUR / BUKAN DATA LIVE</div><div class="intro-node n1">01</div><div class="intro-node n2">02</div><div class="intro-node n3">03</div><div class="intro-node n4">04</div></div></div>
 <div class="intro-chapters" role="group" aria-label="${english?'Introduction stages':'Tahap pengenalan'}">${stages.map((stage,index)=>`<button type="button" data-action="intro-stage" data-index="${index}" aria-pressed="${index===0}"><span>0${index+1}</span>${stage.label}</button>`).join('')}</div>
 <div class="intro-bottom"><div class="intro-controls"><button type="button" data-action="intro-prev" aria-label="${english?'Previous stage':'Tahap sebelumnya'}">←</button><button type="button" class="intro-play-button" data-action="intro-play" aria-pressed="false">${english?'Play tour':'Putar tour'}</button><button type="button" data-action="intro-next" aria-label="${english?'Next stage':'Tahap berikutnya'}">→</button><button type="button" data-action="intro-replay">${english?'Replay':'Ulangi'}</button></div><small>${english?'Guided feature tour / under 3 min / pausable':'Tour fitur / kurang dari 3 menit / bisa dijeda'}</small></div>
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
   <div class="mc-eyebrow"><span class="mc-live-dot"></span> <a href="./assets/jakarta/index.html" style="color:inherit">SIMPUL JAKARTA ↗</a> · LAB FATMAWATI</div>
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
 <p class="intel-hint">Instalasi opsional: <code>pip install -r server/requirements-openosint.txt</code> dan set <code>SIMPUL_PUBLIC_OSINT_ENABLED=1</code> pada backend lokal.</p></section></div>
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
${note('<strong>Mode penggunaan:</strong> file HTML mandiri tetap berfungsi offline tanpa koneksi API. Agar API aktif, jalankan FastAPI dan akses aplikasi dari http://localhost:8888. Pengujian status tidak berarti layanan eksternal telah dipanggil.')}
<section class="api-hero"><div><span class="api-eyebrow">SIMPUL / INTEGRATION LAYER</span><h2>Connected Mobility Workspace</h2><p>REST API modular - ${items.length} integrasi - Kredensial hanya di backend</p><div class="api-hero-links">${button(`${icon('map')} Jelajahi data kota`,'goto-context')}</div></div><div class="api-hero-pulse"><div class="api-circle">${icon('plug-zap',43)}</div><span>${online?'BACKEND TERHUBUNG':'KONEKSI BELUM DIUJI'}</span></div></section>
<div class="cards three" style="margin-bottom:19px"><article class="card api-number"><small>BACKEND</small><strong>${!d?'Belum dicek':online?'Tersambung':'Tidak tersedia'}</strong><span>${online?'FastAPI merespons /api/status':'Jalankan server lalu periksa koneksi'}</span></article><article class="card api-number"><small>SUMO ENGINE</small><strong>${online?(d.status?.engineAvailable?'Siap':'Belum tersedia'):'-'}</strong><span>Simulasi hanya berjalan jika binary terdeteksi</span></article><article class="card api-number"><small>KONFIGURASI SI</small><strong>${online?(d.services?.iforte?.enabled?'iForteAI':d.services?.gemini?.enabled?'Gemini':'Belum diatur'):'-'}</strong><span>Kunci tidak pernah dikirim ke browser</span></article></div>
<div class="api-grid">${items.map(([id,ico,title,desc,target])=>{const v=d?.services?.[id],enabled=id==='simulation'?(d?.status?.engineAvailable===true):(v?.enabled===true);const label=!online?'BELUM DIPERIKSA':enabled?'TERKONFIGURASI':'PERLU SETUP';return `<article class="card api-integration"><div class="api-integr-head"><div class="api-tile">${icon(ico,23)}</div>${tag(label,!online||!enabled?'gold':'')}</div><h3>${title}</h3><p>${desc}</p><div class="api-integr-footer"><small>${safe(v?.note||'Integrasi dengan validasi status dan pembatasan.')}</small><button class="api-open" data-action="goto-${id==='geo'||id==='nearby'||id==='weather'||id==='traffic'?'context':id==='storage'?'integrations':['gemini','iforte'].includes(id)?'insights':id==='simulation'?'simulation':id==='openosint'?'publicintel':['grafana','influxdb'].includes(id)?'monitor':'contextplus'}">${safe(target)} ${icon('arrow-up-right',14)}</button></div></article>`}).join('')}</div>
<div class="section-h"><h2>Alur request API</h2></div><section class="card"><div class="flow-diagram api-flow"><div class="flow-node"><strong>Browser / HP</strong><small>HTTPS / localhost</small></div>${icon('arrow-right',16)}<div class="flow-node"><strong>FastAPI</strong><small>Validasi & pembatasan</small></div>${icon('arrow-right',16)}<div class="flow-node"><strong>Provider / DB</strong><small>OSM, ORS, cuaca, Gemini, SQLite</small></div>${icon('arrow-right',16)}<div class="flow-node"><strong>Dashboard</strong><small>Sumber & status data</small></div></div><p class="helper" style="margin-top:15px">Tidak ada API key di frontend. Panggilan ke penyedia eksternal hanya dilakukan setelah tindakan pengguna. Respons gagal akan ditampilkan sebagai error, bukan diganti angka rekaan.</p></section>
<div class="section-h"><h2>Cara mengaktifkan</h2></div><div class="two-cols"><section class="card"><h3 class="mini-heading">Langkah 1 / Jalankan backend</h3><pre class="api-code">python -m pip install -r server/requirements.txt\npython server/app.py</pre><p class="helper">Buka <strong>http://localhost:8888</strong> dari komputer host dan klik Periksa koneksi. Browser di HP harus dapat menjangkau server secara aman.</p></section><section class="card"><h3 class="mini-heading">Langkah 2 / Kunci API opsional</h3><pre class="api-code">GEMINI_API_KEY=isi_di_environment_server\nORS_API_KEY=isi_di_environment_server\nTOMTOM_API_KEY=isi_di_environment_server</pre><p class="helper">Kunci AI disetel di server (bukan di formulir browser). Untuk publik/komersial, tambahkan autentikasi, kuota, keamanan, dan persetujuan penggunaan data.</p></section></div>`;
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
/** Credits are grounded in the submitted SIMPUL proposal. Only the supplied LinkedIn profile is linked. */


const SIMPUL_TEAM=Object.freeze([
 {name:'William Anthony',role:'Ketua Tim',area:'Arsitektur sistem dan integrasi',link:'https://www.linkedin.com/in/wlmoi/'},
 {name:'Gregorius Yoga Robianto',role:'Full-Stack Engineer',area:'Aplikasi dan pipeline data'},
 {name:'Bennaya Jonathan R. P. Siagian',role:'User Research',area:'Riset pengguna dan pitching'},
 {name:'Brian Albar Hadian',role:'Verification',area:'Verifikasi dan kualitas sistem'},
 {name:'Karol Yangqian Poetracahya',role:'Traffic Simulation',area:'Sistem informasi dan simulasi lalu lintas'}
]);
function renderCreators(){return `${pageHead('ISEEDESIGNITB / THE TEAM','About the Creators','Tim mahasiswa Institut Teknologi Bandung yang mengembangkan konsep dan prototipe SIMPUL berdasarkan proposal SI Bridges Indonesia 2026.')}
<section class="creators-intro"><div><span class="creators-kicker">BEHIND SIMPUL</span><h2>Designed for better decisions around urban transit.</h2><p>Fokus tim adalah evaluasi penjemputan MRT Fatmawati melalui observasi, analisis, simulasi, dan keputusan yang transparan. Keterangan peran diambil dari proposal tim, bukan klaim riwayat profesional pribadi.</p></div><div class="creators-monogram"><img src="data:image/png;base64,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" alt="Institut Teknologi Bandung" width="160" height="160" style="max-width:100%;height:auto;object-fit:contain" /></div></section>
<div class="section-h"><h2>Tim pengembang</h2><small>5 mahasiswa ITB</small></div>
<section class="creators-grid">${SIMPUL_TEAM.map((person,index)=>`<article class="creator-card"><span class="creator-index">${String(index+1).padStart(2,'0')}</span><div class="creator-initials" aria-hidden="true">${safe(person.name.split(' ').slice(0,2).map(x=>x[0]).join(''))}</div><h3>${safe(person.name)}</h3><span class="creator-role">${safe(person.role)}</span><p>${safe(person.area)}</p>${person.link?`<a class="creator-social" href="${person.link}" target="_blank" rel="noopener noreferrer" aria-label="Buka LinkedIn William Anthony">${icon('linkedin',16)} LinkedIn ${icon('arrow-up-right',14)}</a>`:'<span class="creator-no-link">Profil publik tidak dicantumkan</span>'}</article>`).join('')}</section>
<section class="creators-outro"><div><span class="creators-kicker">PROJECT ORIGIN</span><h3>SI Bridges Indonesia 2026</h3><p>Inisiatif riset transportasi, satu masalah pada satu lokasi. Profil tim dan tanggung jawab mengacu pada proposal SIMPUL. Hasil simulasi yang belum dikalibrasi tidak ditampilkan sebagai bukti dampak nyata.</p></div><button class="btn primary" data-route="overview" type="button">${icon('arrow-left',16)} Kembali ke solusi</button></section>`}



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
["# baseline; # follow-up A#. Sumber: data interval CCTV AI.","# baseline; # follow-up A#. Source: CCTV AI interval data."]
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

function i18nText(node,lang){
  const parent=node.parentElement;if(!parent||parent.closest(I18N_SKIP))return;
  const value=node.nodeValue;
  const record=i18nWritten.get(node);
  if(record&&record.value===value&&record.lang===lang)return;
  const next=translatePhrase(value,lang);
  if(next!==value){node.nodeValue=next;i18nWritten.set(node,{value:next,lang});}
}
function i18nElement(el,lang){
  if(el.closest(I18N_SKIP))return;
  for(const name of I18N_ATTRS){
    const value=el.getAttribute(name);if(!value)continue;
    const key=`${name}\u0000${value}`;const done=i18nWritten.get(el);
    if(done?.[key]===lang)continue;
    const next=translatePhrase(value,lang);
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
      if(hs.dirty||live||(!free&&hs.story.started)){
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
 panel.querySelector('#intro-count').textContent=`0${introIndex+1} / 04 / ${stage.label.toUpperCase()}`;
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
