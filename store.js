// CMARS Data Store — localStorage-backed, Firebase-ready

const KEYS = {
  projects: 'cmars_projects',
  components: 'cmars_components',
  deployments: 'cmars_deployments',
  collabDeploys: 'cmars_collab_deployments',
  auditLogs: 'cmars_audit_logs',
};

function load(key) {
  try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch { return null; }
}
function save(key, val) { localStorage.setItem(key, JSON.stringify(val)); }
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2,6); }

// Seed default data if first run
function seedIfEmpty() {
  if (load(KEYS.projects)) return;

  const projects = [
    { id: 'ts100', name: 'TS100', icon: null },
    { id: 'a6k', name: 'A6K', icon: null },
    { id: 'tiral300', name: 'TIRAL300', icon: null },
  ];
  save(KEYS.projects, projects);

  const components = [
    // TS100 — Sensors
    { id: uid(), projectId:'ts100', category:'Sensors', name:'Conductivity Sensor', manufacturer:'Sea-Bird Scientific', vendor:'Oceans Instruments Pvt. Ltd.', modelNumber:'SBE-4', serialNumber:'SBE4-0041', assetId:'NIOT-S-0041', totalInventory:2, internalDeployment:1, collaborativeDeployment:0, location:'Lab A — Rack 2', status:'Partially Deployed', assignedVehicle:'TS100', purchaseDate:'2022-03-10', warrantyExpiry:'2025-03-10', calibrationDate:'2024-01-15', calibrationExpiry:'2025-01-15', calibrationPdf:null, datasheetPdf:null, manualPdf:null, remarks:'Needs recal Q2 2025', createdAt:new Date().toISOString(), updatedAt:new Date().toISOString(), updatedBy:'Admin' },
    { id: uid(), projectId:'ts100', category:'Sensors', name:'Dissolved Oxygen Sensor', manufacturer:'Aanderaa Data Instruments', vendor:'Aanderaa India', modelNumber:'Optode 4835', serialNumber:'OPT-4835-221', assetId:'NIOT-S-0042', totalInventory:1, internalDeployment:1, collaborativeDeployment:0, location:'TS100 Vehicle Bay', status:'Deployed', assignedVehicle:'TS100', purchaseDate:'2023-06-01', warrantyExpiry:'2026-06-01', calibrationDate:'2024-06-01', calibrationExpiry:'2025-06-01', calibrationPdf:null, datasheetPdf:null, manualPdf:null, remarks:'', createdAt:new Date().toISOString(), updatedAt:new Date().toISOString(), updatedBy:'Admin' },
    // TS100 — Measurement
    { id: uid(), projectId:'ts100', category:'Measurement', name:'Acoustic Doppler Velocimeter', manufacturer:'Nortek', vendor:'Nortek India Representative', modelNumber:'Vectrino II', serialNumber:'VEC-II-0987', assetId:'NIOT-M-0101', totalInventory:1, internalDeployment:0, collaborativeDeployment:0, location:'Lab B — Shelf 4', status:'In Lab', assignedVehicle:'TS100', purchaseDate:'2021-11-20', warrantyExpiry:'2024-11-20', calibrationDate:'2023-11-01', calibrationExpiry:'2024-11-01', calibrationPdf:null, datasheetPdf:null, manualPdf:null, remarks:'DVL companion unit', createdAt:new Date().toISOString(), updatedAt:new Date().toISOString(), updatedBy:'Admin' },

    // A6K — Measurement
    { id: uid(), projectId:'a6k', category:'Measurement', name:'Doppler Velocity Log (DVL)', manufacturer:'Teledyne RD Instruments', vendor:'Teledyne Marine India', modelNumber:'Explorer DVL 600kHz', serialNumber:'DVL-600-A6K-01', assetId:'NIOT-M-0055', totalInventory:2, internalDeployment:2, collaborativeDeployment:0, location:'A6K Vehicle Bay', status:'Deployed', assignedVehicle:'A6K', purchaseDate:'2020-08-15', warrantyExpiry:'2023-08-15', calibrationDate:'2024-02-10', calibrationExpiry:'2025-02-10', calibrationPdf:null, datasheetPdf:null, manualPdf:null, remarks:'Bottom-track verified at 75m range. Ping rate 1Hz.', createdAt:new Date().toISOString(), updatedAt:new Date().toISOString(), updatedBy:'Admin' },
    { id: uid(), projectId:'a6k', category:'Measurement', name:'Underwater Altimeter', manufacturer:'LinkQuest', vendor:'LinkQuest Inc. (USA)', modelNumber:'UWM1000H', serialNumber:'ALT-UWM-0012', assetId:'NIOT-M-0056', totalInventory:3, internalDeployment:2, collaborativeDeployment:0, location:'Lab A', status:'Partially Deployed', assignedVehicle:'A6K', purchaseDate:'2021-05-20', warrantyExpiry:'2024-05-20', calibrationDate:'2024-03-01', calibrationExpiry:'2025-03-01', calibrationPdf:null, datasheetPdf:null, manualPdf:null, remarks:'UART RS232 interface. Range 0.5m–100m. 1cm resolution.', createdAt:new Date().toISOString(), updatedAt:new Date().toISOString(), updatedBy:'Admin' },
    { id: uid(), projectId:'a6k', category:'Communication', name:'Acoustic Modem', manufacturer:'EvoLogics', vendor:'EvoLogics GmbH (Germany)', modelNumber:'S2CR 7/17 USBL', serialNumber:'EVOL-S2CR-0088', assetId:'NIOT-C-0031', totalInventory:2, internalDeployment:2, collaborativeDeployment:0, location:'A6K Bay', status:'Deployed', assignedVehicle:'A6K', purchaseDate:'2022-01-10', warrantyExpiry:'2025-01-10', calibrationDate:'2024-01-10', calibrationExpiry:'2025-01-10', calibrationPdf:null, datasheetPdf:null, manualPdf:null, remarks:'OFDM modulation. Up to 31.2kbps. USBL positioning accuracy ±0.3°.', createdAt:new Date().toISOString(), updatedAt:new Date().toISOString(), updatedBy:'Admin' },

    // TIRAL300 — Power
    { id: uid(), projectId:'tiral300', category:'Power', name:'Li-Ion Battery Pack (300V)', manufacturer:'EnerTech Marine', vendor:'Marine Power Systems Ltd.', modelNumber:'LIB-300V-80Ah', serialNumber:'LIB-300-T300-01', assetId:'NIOT-P-0021', totalInventory:4, internalDeployment:2, collaborativeDeployment:0, location:'Charging Bay — Rack 1', status:'Partially Deployed', assignedVehicle:'TIRAL300', purchaseDate:'2023-02-05', warrantyExpiry:'2026-02-05', calibrationDate:'2024-02-05', calibrationExpiry:'2025-02-05', calibrationPdf:null, datasheetPdf:null, manualPdf:null, remarks:'300V nominal. 80Ah. BMS integrated. Cycle count: 142.', createdAt:new Date().toISOString(), updatedAt:new Date().toISOString(), updatedBy:'Admin' },
    { id: uid(), projectId:'tiral300', category:'Power', name:'DC-DC Converter (48V–5V)', manufacturer:'Vicor Corporation', vendor:'Vicor India', modelNumber:'DCM 48V–5V 50W', serialNumber:'VCR-DCM-0234', assetId:'NIOT-P-0022', totalInventory:6, internalDeployment:2, collaborativeDeployment:0, location:'Lab A — Power Shelf', status:'Partially Deployed', assignedVehicle:'TIRAL300', purchaseDate:'2022-09-12', warrantyExpiry:'2025-09-12', calibrationDate:'2023-09-12', calibrationExpiry:'2024-09-12', calibrationPdf:null, datasheetPdf:null, manualPdf:null, remarks:'Efficiency 92%. Input 36–75V.', createdAt:new Date().toISOString(), updatedAt:new Date().toISOString(), updatedBy:'Admin' },
    { id: uid(), projectId:'tiral300', category:'Sensors', name:'Pressure-Temperature Sensor', manufacturer:'Kistler', vendor:'Kistler India', modelNumber:'4260A', serialNumber:'KST-4260-0055', assetId:'NIOT-S-0061', totalInventory:3, internalDeployment:2, collaborativeDeployment:0, location:'Lab B', status:'Partially Deployed', assignedVehicle:'TIRAL300', purchaseDate:'2021-07-14', warrantyExpiry:'2024-07-14', calibrationDate:'2024-01-14', calibrationExpiry:'2025-01-14', calibrationPdf:null, datasheetPdf:null, manualPdf:null, remarks:'0–600 bar range. ±0.1% accuracy.', createdAt:new Date().toISOString(), updatedAt:new Date().toISOString(), updatedBy:'Admin' },
    { id: uid(), projectId:'tiral300', category:'Navigation', name:'Inertial Navigation System', manufacturer:'iXblue', vendor:'iXblue SAS (France)', modelNumber:'Phins Compact Series', serialNumber:'INS-PCS-T300-01', assetId:'NIOT-N-0011', totalInventory:1, internalDeployment:0, collaborativeDeployment:0, location:'Lab B — Cabinet 3', status:'In Lab', assignedVehicle:'TIRAL300', purchaseDate:'2023-09-01', warrantyExpiry:'2026-09-01', calibrationDate:'2024-09-01', calibrationExpiry:'2025-09-01', calibrationPdf:null, datasheetPdf:null, manualPdf:null, remarks:'FOG-based. Heading <0.01°RMS. DVL-aided mode supported.', createdAt:new Date().toISOString(), updatedAt:new Date().toISOString(), updatedBy:'Admin' },
  ];
  save(KEYS.components, components);

  const deployments = [
    { id: uid(), componentId: null, componentName:'Underwater Altimeter', project:'A6K', vehicle:'A6K', qtyDeployed:2, deploymentDate:'2024-03-10', engineer:'Dr. R. Venkatesan', status:'Active' },
    { id: uid(), componentId: null, componentName:'DVL 600kHz', project:'A6K', vehicle:'A6K', qtyDeployed:2, deploymentDate:'2024-02-15', engineer:'S. Krishnamurthy', status:'Active' },
  ];
  save(KEYS.deployments, deployments);

  const collab = [
    { id: uid(), orgName:'XERA Marine Solutions', componentName:'Acoustic Modem', qtyIssued:1, issueDate:'2024-04-01', expectedReturn:'2024-07-01', poc:'Arvind Mehta', status:'Active', project:'Shallow Survey Op' },
    { id: uid(), orgName:'IIT Madras — Ocean Engineering', componentName:'Pressure-Temperature Sensor', qtyIssued:2, issueDate:'2024-03-15', expectedReturn:'2024-06-15', poc:'Prof. Sanjay Patra', status:'Active', project:'Monsoon Study 2024' },
  ];
  save(KEYS.collabDeploys, collab);
}

seedIfEmpty();

// Expose helpers globally
window.CMARS = {
  uid,
  getProjects: () => load(KEYS.projects) || [],
  saveProjects: v => save(KEYS.projects, v),
  getComponents: () => load(KEYS.components) || [],
  saveComponents: v => save(KEYS.components, v),
  getDeployments: () => load(KEYS.deployments) || [],
  saveDeployments: v => save(KEYS.deployments, v),
  getCollab: () => load(KEYS.collabDeploys) || [],
  saveCollab: v => save(KEYS.collabDeploys, v),
  getAudit: () => load(KEYS.auditLogs) || [],
  addAudit(action, target, user='Admin') {
    const logs = this.getAudit();
    logs.unshift({ id: uid(), action, target, user, ts: new Date().toISOString() });
    save(KEYS.auditLogs, logs.slice(0, 200));
  },
  toast(msg, type='success') {
    let t = document.getElementById('cmars-toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'cmars-toast';
      t.className = 'toast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.className = `toast toast-${type} show`;
    clearTimeout(t._tid);
    t._tid = setTimeout(() => t.classList.remove('show'), 3000);
  }
};
