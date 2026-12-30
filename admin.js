const ADMIN_PASS = "ADMIN-2026";
const STORAGE_KEY = "aegis_v3_folders";

const DEFAULT_FOLDERS = [
  {
    id: "op-sombra",
    name: "OPERAÇÃO SOMBRA",
    description: "Suspeitos ligados a invasões de sistemas e vazamento de dados.",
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
        address: "Av. Paulista, 1842 - São Paulo, SP",
        physical: "1,81 m | 79 kg | Olhos castanhos",
        threat: "ALTA",
        photoFront: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80",
        photoSide: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&q=80",
        bio: "Ex-analista de segurança usando VPNs em cascata.",
        records: ["12/01/2026 - Acesso indevido no servidor Alfa."]
      }
    ]
  },
  {
    id: "arquivos-negros",
    name: "ARQUIVOS NEGROS // OMEGA",
    description: "Dossiês ultra-secretos de infiltrados.",
    password: "OMEGA",
    hint: "Palavra final em maiúsculo.",
    coords: "LAT -8.7120 / LNG -35.8290",
    people: []
  }
];

function loadFolders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_FOLDERS));
      return structuredClone(DEFAULT_FOLDERS);
    }
    return JSON.parse(raw);
  } catch {
    return structuredClone(DEFAULT_FOLDERS);
  }
}

function saveFolders(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

let folders = loadFolders();
let stream = null;
let frontDataUrl = document.getElementById("preview-front").src;
let sideDataUrl = document.getElementById("preview-side").src;

// LOGIN
document.getElementById("admin-login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  if (document.getElementById("admin-pass").value.trim() === ADMIN_PASS) {
    document.getElementById("admin-login").classList.add("hidden");
    document.getElementById("admin-app").classList.remove("hidden");
    renderAll();
  } else {
    document.getElementById("admin-login-error").textContent = "Senha inválida.";
  }
});

function renderAll() {
  const select = document.getElementById("person-folder-select");
  const prevVal = select.value;
  select.innerHTML = folders.map((f) => `<option value="${f.id}">${f.name}</option>`).join("");
  if (prevVal && folders.some((f) => f.id === prevVal)) select.value = prevVal;

  const list = document.getElementById("admin-folders-list");
  list.innerHTML = folders.map((f) => `
    <div class="admin-item">
      <div class="admin-item-head">
        <div>
          <strong>${f.name}</strong>
          <div class="mono" style="font-size:11px;color:var(--muted)">
            ${f.password ? `🔒 Senha: ${f.password}` : "🔓 Aberta"} • ${f.people.length} ficha(s)
          </div>
        </div>
        <div class="row-actions">
          <button type="button" class="btn-outline btn-sm" onclick="editFolder('${f.id}')">EDITAR</button>
          <button type="button" class="btn-danger" onclick="deleteFolder('${f.id}')">EXCLUIR</button>
        </div>
      </div>
      ${f.people.map((p, idx) => `
        <div class="admin-person-row">
          <span>${p.id} — ${p.name} (${p.alias})</span>
          <div class="row-actions">
            <button type="button" class="btn-outline btn-sm" onclick="editPerson('${f.id}', ${idx})">EDITAR</button>
            <button type="button" class="btn-danger" onclick="deletePerson('${f.id}', ${idx})">X</button>
          </div>
        </div>
      `).join("")}
    </div>
  `).join("");
}

// PASTAS
document.getElementById("folder-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const editId = document.getElementById("folder-edit-id").value;
  const name = document.getElementById("folder-name").value.trim();
  const description = document.getElementById("folder-desc").value.trim();
  const password = document.getElementById("folder-pass").value.trim() || null;
  const hint = document.getElementById("folder-hint").value.trim();
  const coords = document.getElementById("folder-coords").value.trim() || "LAT -8.7120 / LNG -35.8290";

  if (editId) {
    const f = folders.find((x) => x.id === editId);
    if (f) Object.assign(f, { name, description, password, hint, coords });
  } else {
    folders.push({
      id: "folder-" + Date.now(),
      name,
      description,
      password,
      hint,
      coords,
      people: []
    });
  }
  saveFolders(folders);
  clearFolderForm();
  renderAll();
});

window.editFolder = (id) => {
  const f = folders.find((x) => x.id === id);
  if (!f) return;
  document.getElementById("folder-edit-id").value = f.id;
  document.getElementById("folder-name").value = f.name;
  document.getElementById("folder-desc").value = f.description;
  document.getElementById("folder-pass").value = f.password || "";
  document.getElementById("folder-hint").value = f.hint || "";
  document.getElementById("folder-coords").value = f.coords || "";
};

window.deleteFolder = (id) => {
  if (!confirm("Excluir esta pasta e todas as fichas nela?")) return;
  folders = folders.filter((x) => x.id !== id);
  saveFolders(folders);
  renderAll();
};

function clearFolderForm() {
  document.getElementById("folder-form").reset();
  document.getElementById("folder-edit-id").value = "";
}
document.getElementById("btn-clear-folder").addEventListener("click", clearFolderForm);

// CÂMERA
const videoEl = document.getElementById("camera-video");
const canvasEl = document.getElementById("camera-canvas");
const camPlaceholder = document.getElementById("camera-placeholder");

document.getElementById("btn-cam-start").addEventListener("click", async () => {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
    videoEl.srcObject = stream;
    videoEl.classList.remove("hidden");
    camPlaceholder.classList.add("hidden");
  } catch (err) {
    alert("Não foi possível acessar a câmera. Permita no navegador ou use HTTPS/localhost.");
  }
});

document.getElementById("btn-cam-stop").addEventListener("click", () => {
  if (stream) {
    stream.getTracks().forEach((t) => t.stop());
    stream = null;
  }
  videoEl.classList.add("hidden");
  camPlaceholder.classList.remove("hidden");
});

function snapPhoto(target) {
  if (!stream) return alert("Ligue a câmera primeiro.");
  canvasEl.width = videoEl.videoWidth || 640;
  canvasEl.height = videoEl.videoHeight || 480;
  const ctx = canvasEl.getContext("2d");
  ctx.drawImage(videoEl, 0, 0, canvasEl.width, canvasEl.height);
  const dataUrl = canvasEl.toDataURL("image/jpeg", 0.75);

  if (target === "front") {
    frontDataUrl = dataUrl;
    document.getElementById("preview-front").src = dataUrl;
  } else {
    sideDataUrl = dataUrl;
    document.getElementById("preview-side").src = dataUrl;
  }
}

document.getElementById("btn-snap-front").addEventListener("click", () => snapPhoto("front"));
document.getElementById("btn-snap-side").addEventListener("click", () => snapPhoto("side"));

function bindUpload(inputId, target) {
  document.getElementById(inputId).addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (target === "front") {
        frontDataUrl = reader.result;
        document.getElementById("preview-front").src = reader.result;
      } else {
        sideDataUrl = reader.result;
        document.getElementById("preview-side").src = reader.result;
      }
    };
    reader.readAsDataURL(file);
  });
}
bindUpload("upload-front", "front");
bindUpload("upload-side", "side");

// GERADOR AUTOMÁTICO DE FICHA
const ALIASES = ["FALCON", "VIPER", "CIPHER", "NOCTURNE", "GHOST", "VORTEX", "ATLAS"];
const STREETS = ["Rua das Palmeiras, 410", "Av. Central, 920", "Travessa do Porto, 77", "Estrada Velha, km 12"];
const CITIES = ["Recife - PE", "Caruaru - PE", "São Paulo - SP", "Curitiba - PR"];

document.getElementById("btn-generate-dossier").addEventListener("click", () => {
  const inputName = document.getElementById("quick-name").value.trim() || document.getElementById("p-name").value.trim() || "Alvo Não Identificado";
  const randCode = "AE-" + Math.floor(100 + Math.random() * 899);
  const alias = ALIASES[Math.floor(Math.random() * ALIASES.length)];
  const height = (1.66 + Math.random() * 0.24).toFixed(2).replace(".", ",") + " m";
  const weight = Math.floor(62 + Math.random() * 34) + " kg";
  const address = `${STREETS[Math.floor(Math.random() * STREETS.length)]}, ${CITIES[Math.floor(Math.random() * CITIES.length)]}`;

  document.getElementById("person-edit-index").value = "";
  document.getElementById("p-id").value = randCode;
  document.getElementById("p-alias").value = alias;
  document.getElementById("p-name").value = inputName;
  document.getElementById("p-status").value = "SOB VIGILÂNCIA";
  document.getElementById("p-dob").value = "19/06/1992 (34 anos)";
  document.getElementById("p-nationality").value = "Brasileira";
  document.getElementById("p-address").value = address;
  document.getElementById("p-physical").value = `${height} | ${weight} | Impressão digital pendente`;
  document.getElementById("p-threat").value = "MÉDIA-ALTA";
  document.getElementById("p-bio").value = `Ficha gerada automaticamente via captura A.E.G.I.S. para ${inputName}. Recomenda-se validação cruzada de rotas e contatos.`;
  document.getElementById("p-records").value = `${new Date().toLocaleDateString("pt-BR")} - Registro fotográfico capturado no terminal.\n${new Date().toLocaleDateString("pt-BR")} - Alvo incluído na triagem de campo.`;
});

// SALVAR PESSOA
document.getElementById("person-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const folderId = document.getElementById("person-folder-select").value;
  const folder = folders.find((f) => f.id === folderId);
  if (!folder) return;

  const editIdxRaw = document.getElementById("person-edit-index").value;
  const person = {
    id: document.getElementById("p-id").value.trim(),
    alias: document.getElementById("p-alias").value.trim(),
    name: document.getElementById("p-name").value.trim(),
    status: document.getElementById("p-status").value.trim(),
    clearance: "NÍVEL 4 // SIGILOSO",
    dob: document.getElementById("p-dob").value.trim() || "Não informado",
    nationality: document.getElementById("p-nationality").value.trim() || "Brasileira",
    address: document.getElementById("p-address").value.trim() || "Localização omitida",
    physical: document.getElementById("p-physical").value.trim() || "-",
    threat: document.getElementById("p-threat").value.trim() || "MÉDIA",
    photoFront: frontDataUrl,
    photoSide: sideDataUrl,
    bio: document.getElementById("p-bio").value.trim() || "Sem observações.",
    records: document.getElementById("p-records").value.split("\n").map((s) => s.trim()).filter(Boolean)
  };

  if (editIdxRaw !== "") {
    folder.people[Number(editIdxRaw)] = person;
  } else {
    folder.people.push(person);
  }

  saveFolders(folders);
  alert("Ficha salva no banco local!");
  renderAll();
});

window.editPerson = (folderId, idx) => {
  const f = folders.find((x) => x.id === folderId);
  const p = f?.people[idx];
  if (!p) return;

  document.getElementById("person-folder-select").value = folderId;
  document.getElementById("person-edit-index").value = String(idx);
  document.getElementById("p-id").value = p.id;
  document.getElementById("p-alias").value = p.alias;
  document.getElementById("p-name").value = p.name;
  document.getElementById("p-status").value = p.status;
  document.getElementById("p-dob").value = p.dob;
  document.getElementById("p-nationality").value = p.nationality;
  document.getElementById("p-address").value = p.address;
  document.getElementById("p-physical").value = p.physical;
  document.getElementById("p-threat").value = p.threat;
  document.getElementById("p-bio").value = p.bio;
  document.getElementById("p-records").value = (p.records || []).join("\n");

  frontDataUrl = p.photoFront;
  sideDataUrl = p.photoSide;
  document.getElementById("preview-front").src = frontDataUrl;
  document.getElementById("preview-side").src = sideDataUrl;
};

window.deletePerson = (folderId, idx) => {
  const f = folders.find((x) => x.id === folderId);
  if (!f || !confirm("Excluir esta ficha?")) return;
  f.people.splice(idx, 1);
  saveFolders(folders);
  renderAll();
};

document.getElementById("btn-clear-person").addEventListener("click", () => {
  document.getElementById("person-form").reset();
  document.getElementById("person-edit-index").value = "";
});

// EXPORTAR / IMPORTAR / RESET
document.getElementById("btn-export-json").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(folders, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "aegis-dossies.json";
  a.click();
});

document.getElementById("import-json-input").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (!Array.isArray(parsed)) throw new Error();
      folders = parsed;
      saveFolders(folders);
      renderAll();
      alert("JSON importado com sucesso.");
    } catch {
      alert("Arquivo JSON inválido.");
    }
  };
  reader.readAsText(file);
});

document.getElementById("btn-reset-data").addEventListener("click", () => {
  if (!confirm("Restaurar pastas e fichas iniciais?")) return;
  folders = structuredClone(DEFAULT_FOLDERS);
  saveFolders(folders);
  renderAll();
});