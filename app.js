const MASTER_PASSWORD = "2026";
const STORAGE_KEY = "aegis_v3_folders";

const DEFAULT_FOLDERS = [
  {
    id: "op-sombra",
    name: "OPERAÇÃO SOMBRA",
    description: "Suspeitos ligados a invasões de sistemas, criptoativos e vazamento corporativo.",
    password: null,
    hint: "",
    coords: "LAT -23.5614 / LNG -46.6559",
    people: [
      {
        id: "AG-409",
        name: "Victor Almeida",
        alias: "KRONOS",
        status: "PROCURADO",
        clearance: "NÍVEL 4 // SIGILOSO",
        dob: "14/03/1989 (37 anos)",
        nationality: "Brasileira",
        address: "Av. Paulista, 1842 - Apto 904, São Paulo - SP",
        physical: "1,81 m | 79 kg | Olhos castanhos",
        threat: "ALTA (Cibernética)",
        photoFront: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80",
        photoSide: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&q=80",
        bio: "Ex-analista de segurança. Usa VPNs em cascata, nós em Reykjavik e identidades descartáveis.",
        records: [
          "12/01/2026 - Acesso indevido no servidor Alfa.",
          "19/08/2026 - Pacote criptografado interceptado em rota proxy."
        ]
      },
      {
        id: "AG-512",
        name: "Helena Duarte",
        alias: "ESPECTRO",
        status: "EM MONITORAMENTO",
        clearance: "NÍVEL 3 // RESTRITO",
        dob: "22/09/1993 (33 anos)",
        nationality: "Portuguesa",
        address: "Rua do Carmo, 118 - Porto, Portugal",
        physical: "1,68 m | 61 kg | Olhos verdes",
        threat: "MÉDIA",
        photoFront: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&q=80",
        photoSide: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&q=80",
        bio: "Especialista em engenharia social, clonar crachás e emissão de documentos falsos.",
        records: [
          "02/02/2026 - Encontro registrado com alvo sem identificação em Lisboa.",
          "15/06/2026 - Passaporte secundário sinalizado na fronteira."
        ]
      },
      {
        id: "AG-604",
        name: "Rafael Nogueira",
        alias: "PROXY",
        status: "FORAGIDO",
        clearance: "NÍVEL 3 // RESTRITO",
        dob: "03/12/1996 (30 anos)",
        nationality: "Brasileira",
        address: "Rua da Aurora, 540 - Recife, PE (Último Wi-Fi)",
        physical: "1,75 m | 74 kg | Tatuagem geométrica no pescoço",
        threat: "MÉDIA-ALTA",
        photoFront: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500&q=80",
        photoSide: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=500&q=80",
        bio: "Operador de maletas de rádio e antenas improvisadas. Evita câmeras faciais com bonés e óculos IR.",
        records: [
          "27/07/2026 - Torre de celular registrou troca de SIM card.",
          "11/11/2026 - Veículo alugado abandonado próximo ao litoral."
        ]
      }
    ]
  },
  {
    id: "arquivos-negros",
    name: "ARQUIVOS NEGROS // OMEGA",
    description: "Dossiês ultra-secretos de agentes duplos, desertores e infiltrados.",
    password: "OMEGA",
    hint: "Dica: palavra final do título em maiúsculo.",
    coords: "LAT -8.7120 / LNG -35.8290",
    people: [
      {
        id: "OM-007",
        name: "Marcos Tavares",
        alias: "FANTASMA",
        status: "DESAPARECIDO",
        clearance: "NÍVEL 5 // ULTRA-SECRETO",
        dob: "07/11/1984 (42 anos)",
        nationality: "Brasileira",
        address: "Última antena: Curitiba - PR",
        physical: "1,85 m | 86 kg | Cicatriz no antebraço esquerdo",
        threat: "CRÍTICA",
        photoFront: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&q=80",
        photoSide: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&q=80",
        bio: "Ex-operador de campo. Desapareceu com um HD criptografado contendo nomes de informantes.",
        records: [
          "10/10/2024 - Último check-in confirmado no terminal 03.",
          "21/03/2026 - Sinal de rádio de curta distância detectado."
        ]
      },
      {
        id: "OM-019",
        name: "Sofia Vasconcelos",
        alias: "VESPRA",
        status: "DUPLO AGENTE",
        clearance: "NÍVEL 5 // ULTRA-SECRETO",
        dob: "19/05/1987 (39 anos)",
        nationality: "Brasileira / Italiana",
        address: "Via Roma, 88 - Milão, Itália",
        physical: "1,71 m | 59 kg | Fluente em 4 idiomas",
        threat: "CRÍTICA",
        photoFront: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&q=80",
        photoSide: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&q=80",
        bio: "Adida cultural de fachada. Suspeita de vazar rotas logísticas para concorrentes estatais.",
        records: [
          "05/04/2026 - Envelope morto recuperado em caixa postal.",
          "30/09/2026 - Contraprova de voz confirmou ligação com AG-409."
        ]
      },
      {
        id: "OM-033",
        name: "Daniela Ferraz",
        alias: "ORÁCULO",
        status: "EM MONITORAMENTO",
        clearance: "NÍVEL 4 // SIGILOSO",
        dob: "29/01/1991 (35 anos)",
        nationality: "Brasileira",
        address: "SQN 308, Bloco C - Brasília, DF",
        physical: "1,66 m | 57 kg | Marca de nascença no pulso direito",
        threat: "ALTA",
        photoFront: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&q=80",
        photoSide: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&q=80",
        bio: "Analista de satélites desligada após divergência em relatórios de fronteira.",
        records: [
          "18/06/2026 - Download fora do horário em estação meteorológica."
        ]
      }
    ]
  },
  {
    id: "projeto-helios",
    name: "PROJETO HELIOS",
    description: "Cientistas, engenheiros e intermediários ligados ao protótipo energético.",
    password: "7749",
    hint: "Dica: senha numérica de 4 dígitos (7749).",
    coords: "LAT -22.9068 / LNG -43.1729",
    people: [
      {
        id: "HL-102",
        name: "Dr. Ricardo Mendes",
        alias: "PROMETEU",
        status: "SOB CUSTÓDIA",
        clearance: "NÍVEL 4 // SIGILOSO",
        dob: "30/04/1972 (54 anos)",
        nationality: "Brasileira",
        address: "Instalação Segura B-12 (Localização omitida)",
        physical: "1,74 m | 72 kg | Usa óculos de grau",
        threat: "BAIXA",
        photoFront: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&q=80",
        photoSide: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&q=80",
        bio: "Engenheiro-chefe dos testes do reator compacto Helios. Em acordo de delação.",
        records: [
          "08/07/2026 - Entregou chaves físicas do cofre de telemetria.",
          "01/09/2026 - Depoimento selado em arquivo offline."
        ]
      },
      {
        id: "HL-215",
        name: "Camila Rocha",
        alias: "CENTELHA",
        status: "PROCURADA",
        clearance: "NÍVEL 4 // SIGILOSO",
        dob: "11/08/1995 (31 anos)",
        nationality: "Brasileira",
        address: "Av. Atlântica, 2900 - Rio de Janeiro, RJ",
        physical: "1,70 m | 63 kg | Especialista em baterias de estado sólido",
        threat: "ALTA",
        photoFront: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&q=80",
        photoSide: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&q=80",
        bio: "Deixou o laboratório 48h antes da auditoria. Levou diagramas de contenção térmica.",
        records: [
          "14/10/2026 - Cartão corporativo bloqueado em Frankfurt."
        ]
      }
    ]
  },
  {
    id: "sindicato-atlantico",
    name: "SINDICATO ATLÂNTICO",
    description: "Contravenção marítima, cargas não declaradas e rotas de fachada.",
    password: "PORTO",
    hint: "Dica: terminal marítimo em maiúsculo.",
    coords: "LAT -23.9608 / LNG -46.3336",
    people: [
      {
        id: "SA-801",
        name: "Arthur Cavalcanti",
        alias: "BARÃO",
        status: "EM MONITORAMENTO",
        clearance: "NÍVEL 3 // RESTRITO",
        dob: "02/02/1978 (48 anos)",
        nationality: "Brasileira",
        address: "Cais do Valongo, 45 - Santos, SP",
        physical: "1,83 m | 94 kg | Cabelos grisalhos",
        threat: "ALTA",
        photoFront: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&q=80",
        photoSide: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&q=80",
        bio: "Proprietário de três rebocadores e despachante aduaneiro. Usa contêineres fantasmas.",
        records: [
          "09/03/2026 - Transponder AIS desligado por 6 horas."
        ]
      },
      {
        id: "SA-844",
        name: "Bruno Monteiro",
        alias: "ANCORA",
        status: "FORAGIDO",
        clearance: "NÍVEL 2 // INTERNO",
        dob: "16/10/1990 (36 anos)",
        nationality: "Brasileira",
        address: "Porto de Suape - Cabo de Santo Agostinho, PE",
        physical: "1,79 m | 82 kg | Cicatriz na sobrancelha esquerda",
        threat: "MÉDIA",
        photoFront: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&q=80",
        photoSide: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80",
        bio: "Coordenador de docas noturnas e transporte terrestre sem nota.",
        records: [
          "22/11/2026 - Fuga após inspeção alfandegária surpresa."
        ]
      }
    ]
  },
  {
    id: "celula-verde",
    name: "CÉLULA VERDE // INTERNO",
    description: "Informantes, ativos de apoio e contatos de campo em operação ativa.",
    password: null,
    hint: "",
    coords: "LAT -19.9167 / LNG -43.9345",
    people: [
      {
        id: "CV-301",
        name: "Lucas Andrade",
        alias: "CAMPINA",
        status: "ATIVO (COBERTURA)",
        clearance: "NÍVEL 3 // RESTRITO",
        dob: "25/07/1994 (32 anos)",
        nationality: "Brasileira",
        address: "Savassi - Belo Horizonte, MG",
        physical: "1,77 m | 76 kg | Mecânico/logística de fachada",
        threat: "BAIXA",
        photoFront: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&q=80",
        photoSide: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&q=80",
        bio: "Ponto de apoio para troca de veículos e entrega de encomendas seladas.",
        records: [
          "03/12/2026 - Relatório mensal entregue sem anomalias."
        ]
      },
      {
        id: "CV-318",
        name: "Marina Azevedo",
        alias: "IRIS",
        status: "ATIVO (COBERTURA)",
        clearance: "NÍVEL 4 // SIGILOSO",
        dob: "09/01/1992 (34 anos)",
        nationality: "Brasileira",
        address: "Boa Viagem - Recife, PE",
        physical: "1,69 m | 60 kg | Especialista em OSINT",
        threat: "BAIXA",
        photoFront: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&q=80",
        photoSide: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&q=80",
        bio: "Mapeia movimentações públicas, câmeras urbanas e metadados de imagens.",
        records: [
          "18/12/2026 - Cruzamento de placas concluído."
        ]
      }
    ]
  }
];

function loadFolders() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved) && saved.length) return saved;
  } catch (_) {}
  return DEFAULT_FOLDERS;
}

const FOLDERS = loadFolders();
const unlockedFolders = new Set();
const failedAttempts = new Map();
const auditLogs = [];

let pendingFolder = null;
let currentPerson = null;
let currentFolderCoords = "LAT 0.0000 / LNG 0.0000";
let soundEnabled = true;

function beep(freq = 640, duration = 0.06) {
  if (!soundEnabled) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = freq;
    gain.gain.value = 0.03;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (_) {}
}

function logAudit(msg) {
  const hora = new Date().toLocaleTimeString("pt-BR");
  auditLogs.unshift(`[${hora}] ${msg}`);
  const btn = document.getElementById("btn-audit");
  if (btn) btn.textContent = `LOG (${auditLogs.length})`;
}

// ELEMENTOS
const loginScreen = document.getElementById("login-screen");
const loginForm = document.getElementById("login-form");
const accessCodeInput = document.getElementById("access-code");
const loginError = document.getElementById("login-error");
const app = document.getElementById("app");
const foldersView = document.getElementById("folders-view");
const filesView = document.getElementById("files-view");
const searchView = document.getElementById("search-view");
const foldersGrid = document.getElementById("folders-grid");
const peopleGrid = document.getElementById("people-grid");
const searchGrid = document.getElementById("search-grid");
const crumbCurrent = document.getElementById("crumb-current");

// LOGIN
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (accessCodeInput.value.trim() === MASTER_PASSWORD) {
    beep(880, 0.12);
    loginError.textContent = "";
    loginScreen.classList.add("hidden");
    app.classList.remove("hidden");
    logAudit("Operador autenticado no terminal.");
    renderFolders();
  } else {
    beep(210, 0.2);
    loginError.textContent = "ACESSO NEGADO.";
    accessCodeInput.value = "";
  }
});

document.getElementById("btn-logout").addEventListener("click", () => {
  logAudit("Sessão encerrada.");
  app.classList.add("hidden");
  loginScreen.classList.remove("hidden");
  accessCodeInput.value = "";
});

document.getElementById("btn-sound").addEventListener("click", (e) => {
  soundEnabled = !soundEnabled;
  e.target.textContent = `SOM: ${soundEnabled ? "ON" : "OFF"}`;
});

document.getElementById("btn-home").addEventListener("click", showFolders);

function showFolders() {
  filesView.classList.add("hidden");
  searchView.classList.add("hidden");
  foldersView.classList.remove("hidden");
  crumbCurrent.textContent = "";
  document.getElementById("global-search").value = "";
  renderFolders();
}

function renderFolders() {
  foldersGrid.innerHTML = "";
  FOLDERS.forEach((folder) => {
    const locked = Boolean(folder.password) && !unlockedFolders.has(folder.id);
    const card = document.createElement("div");
    card.className = "folder-card";
    card.innerHTML = `
      <div class="folder-top">
        <span class="folder-icon">${locked ? "🔒" : "📁"}</span>
        <span class="lock-tag ${locked ? "locked" : "open"}">${locked ? "COM SENHA" : "ABERTA"}</span>
      </div>
      <h3>${folder.name}</h3>
      <p>${folder.description}</p>
      <div class="folder-meta">${folder.people.length} dossiê(s)</div>
    `;
    card.addEventListener("click", () => handleFolderClick(folder));
    foldersGrid.appendChild(card);
  });
}

function handleFolderClick(folder) {
  beep(520, 0.05);
  if (folder.password && !unlockedFolders.has(folder.id)) {
    pendingFolder = folder;
    document.getElementById("modal-folder-name").textContent = `Desbloquear: ${folder.name}`;
    document.getElementById("modal-folder-hint").textContent = folder.hint || "Digite a senha.";
    document.getElementById("folder-password-input").value = "";
    document.getElementById("folder-error").textContent = "";
    document.getElementById("password-modal").classList.remove("hidden");
    document.getElementById("folder-password-input").focus();
  } else {
    openFolder(folder);
  }
}

document.getElementById("folder-password-form").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!pendingFolder) return;
  const id = pendingFolder.id;
  const submitBtn = e.target.querySelector("button[type='submit']");
  const errorEl = document.getElementById("folder-error");
  const inputEl = document.getElementById("folder-password-input");

  if (inputEl.value.trim() === pendingFolder.password) {
    beep(920, 0.12);
    failedAttempts.delete(id);
    unlockedFolders.add(id);
    logAudit(`Pasta desbloqueada: ${pendingFolder.name}`);
    document.getElementById("password-modal").classList.add("hidden");
    openFolder(pendingFolder);
    pendingFolder = null;
  } else {
    beep(190, 0.22);
    const count = (failedAttempts.get(id) || 0) + 1;
    failedAttempts.set(id, count);
    logAudit(`FALHA de senha em ${pendingFolder.name} (tentativa ${count})`);
    if (count >= 3) {
      submitBtn.disabled = true;
      errorEl.textContent = "Bloqueado por 10s após 3 falhas.";
      setTimeout(() => {
        failedAttempts.set(id, 0);
        submitBtn.disabled = false;
        errorEl.textContent = "";
      }, 10000);
    } else {
      errorEl.textContent = `Senha incorreta (${count}/3).`;
    }
    inputEl.value = "";
  }
});

document.getElementById("btn-cancel-modal").addEventListener("click", () => {
  document.getElementById("password-modal").classList.add("hidden");
  pendingFolder = null;
});

function openFolder(folder) {
  currentFolderCoords = folder.coords || "LAT 0.0000 / LNG 0.0000";
  foldersView.classList.add("hidden");
  searchView.classList.add("hidden");
  filesView.classList.remove("hidden");
  document.getElementById("active-folder-title").textContent = folder.name;
  document.getElementById("active-folder-desc").textContent = folder.description;
  crumbCurrent.textContent = `/ ${folder.name}`;
  renderPeopleGrid(peopleGrid, folder.people, folder);
}

function renderPeopleGrid(container, list, folderRef = null) {
  container.innerHTML = "";
  if (!list.length) {
    container.innerHTML = `<p class="hint-text">Nenhum registro encontrado.</p>`;
    return;
  }
  list.forEach((p) => {
    const card = document.createElement("div");
    card.className = "person-card";
    card.innerHTML = `
      <img src="${p.photoFront}" alt="${p.name}" />
      <div class="person-card-body">
        <div class="code">${p.id} // ${p.alias}</div>
        <h3>${p.name}</h3>
        <p>Status: ${p.status}</p>
      </div>
    `;
    card.addEventListener("click", () => openDossier(p, folderRef));
    container.appendChild(card);
  });
}

// BUSCA GLOBAL
document.getElementById("global-search").addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  if (!q) {
    showFolders();
    return;
  }

  const matches = [];
  FOLDERS.forEach((f) => {
    f.people.forEach((p) => {
      const hay = `${p.id} ${p.name} ${p.alias} ${p.status} ${f.name}`.toLowerCase();
      if (hay.includes(q)) matches.push({ person: p, folder: f });
    });
  });

  foldersView.classList.add("hidden");
  filesView.classList.add("hidden");
  searchView.classList.remove("hidden");
  crumbCurrent.textContent = `/ BUSCA: "${q}"`;
  document.getElementById("search-count").textContent = `${matches.length} correspondência(s)`;

  searchGrid.innerHTML = "";
  matches.forEach(({ person, folder }) => {
    const card = document.createElement("div");
    card.className = "person-card";
    const locked = Boolean(folder.password) && !unlockedFolders.has(folder.id);
    card.innerHTML = `
      <img src="${person.photoFront}" alt="${person.name}" />
      <div class="person-card-body">
        <div class="code">${locked ? "🔒 PROTEGIDO" : person.id} // ${person.alias}</div>
        <h3>${person.name}</h3>
        <p>Pasta: ${folder.name}</p>
      </div>
    `;
    card.addEventListener("click", () => {
      if (locked) {
        handleFolderClick(folder);
      } else {
        openDossier(person, folder);
      }
    });
    searchGrid.appendChild(card);
  });
});

// DOSSIÊ
function openDossier(p, folderRef = null) {
  beep(740, 0.08);
  currentPerson = p;
  logAudit(`Dossiê aberto: ${p.id} - ${p.name}`);

  document.querySelector(".dossier-box").classList.remove("redacted");
  document.getElementById("btn-redact").textContent = "TARJAR DADOS: OFF";

  document.getElementById("dos-clearance").textContent = p.clearance;
  document.getElementById("dos-name").textContent = p.name;
  document.getElementById("dos-code").textContent = `ID: #${p.id}`;
  document.getElementById("dos-status").textContent = p.status;
  document.getElementById("dos-photo-front").src = p.photoFront;
  document.getElementById("dos-photo-side").src = p.photoSide;
  document.getElementById("dos-alias").textContent = p.alias;
  document.getElementById("dos-dob").textContent = p.dob;
  document.getElementById("dos-nationality").textContent = p.nationality;
  document.getElementById("dos-address").textContent = p.address;
  document.getElementById("dos-physical").textContent = p.physical;
  document.getElementById("dos-threat").textContent = p.threat;
  document.getElementById("dos-bio").textContent = p.bio;

  document.getElementById("dos-coords").textContent = (folderRef && folderRef.coords) || currentFolderCoords;
  document.getElementById("dos-ping-status").textContent = "Sinal em espera";

  const ul = document.getElementById("dos-records");
  ul.innerHTML = "";
  (p.records || []).forEach((r) => {
    const li = document.createElement("li");
    li.textContent = r;
    ul.appendChild(li);
  });

  document.getElementById("dossier-modal").classList.remove("hidden");
}

document.getElementById("btn-redact").addEventListener("click", (e) => {
  const box = document.querySelector(".dossier-box");
  const isRedacted = box.classList.toggle("redacted");
  e.target.textContent = `TARJAR DADOS: ${isRedacted ? "ON" : "OFF"}`;
});

document.getElementById("btn-ping").addEventListener("click", () => {
  if (!currentPerson) return;
  beep(1040, 0.08);
  const lat = (-23 + (Math.random() * 10 - 5)).toFixed(4);
  const lng = (-46 + (Math.random() * 10 - 5)).toFixed(4);
  const coordStr = `LAT ${lat} / LNG ${lng}`;
  document.getElementById("dos-coords").textContent = coordStr;
  document.getElementById("dos-ping-status").textContent = "Ping capturado via satélite";

  const li = document.createElement("li");
  li.textContent = `${new Date().toLocaleTimeString("pt-BR")} - Ping GPS simulado: ${coordStr}`;
  document.getElementById("dos-records").prepend(li);
  logAudit(`Ping GPS simulado para ${currentPerson.id} (${coordStr})`);
});

document.getElementById("btn-print").addEventListener("click", () => window.print());
document.getElementById("btn-close-dossier").addEventListener("click", () => {
  document.getElementById("dossier-modal").classList.add("hidden");
});

// LOG MODAL
document.getElementById("btn-audit").addEventListener("click", () => {
  const ul = document.getElementById("audit-list");
  ul.innerHTML = auditLogs.length
    ? auditLogs.map((item) => `<li>${item}</li>`).join("")
    : `<li>Sem eventos registrados.</li>`;
  document.getElementById("audit-modal").classList.remove("hidden");
});

document.getElementById("btn-clear-audit").addEventListener("click", () => {
  auditLogs.length = 0;
  document.getElementById("btn-audit").textContent = "LOG (0)";
  document.getElementById("audit-list").innerHTML = `<li>Sem eventos registrados.</li>`;
});

document.getElementById("btn-close-audit").addEventListener("click", () => {
  document.getElementById("audit-modal").classList.add("hidden");
});