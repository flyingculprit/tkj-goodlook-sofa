import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

let products = [];
let selectedProduct = null;
let selectedColor = '#1f4e3d';
let bag = [];

// ==========================================
// 1. PROCEDURAL 3D FURNITURE BUILDERS (THREE.JS)
// ==========================================
function createMaterials(fabricHex) {
  const fabric = new THREE.MeshStandardMaterial({
    color: new THREE.Color(fabricHex),
    roughness: 0.78,
    metalness: 0.04
  });

  const teakWood = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#6b3f23'),
    roughness: 0.42,
    metalness: 0.08
  });

  const darkAccent = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#1d1b1a'),
    roughness: 0.5,
    metalness: 0.25
  });

  const pillowLight = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#f4ede4'),
    roughness: 0.85
  });

  return { fabric, teakWood, darkAccent, pillowLight };
}

function buildSofa3D(fabricHex) {
  const group = new THREE.Group();
  const { fabric, teakWood, darkAccent, pillowLight } = createMaterials(fabricHex);

  // Teak plinth base
  const base = new THREE.Mesh(new RoundedBoxGeometry(2.7, 0.14, 1.02, 4, 0.03), teakWood);
  base.position.y = 0.22;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  // 4 Tapered Teak Legs
  const legGeo = new THREE.CylinderGeometry(0.038, 0.024, 0.18, 16);
  [
    [-1.2, 0.09, 0.4],
    [1.2, 0.09, 0.4],
    [-1.2, 0.09, -0.4],
    [1.2, 0.09, -0.4]
  ].forEach(([x, y, z]) => {
    const leg = new THREE.Mesh(legGeo, darkAccent);
    leg.position.set(x, y, z);
    leg.castShadow = true;
    group.add(leg);
  });

  // 3 Plush Seat Cushions
  const seatGeo = new RoundedBoxGeometry(0.84, 0.22, 0.92, 6, 0.07);
  [-0.86, 0, 0.86].forEach((x) => {
    const cushion = new THREE.Mesh(seatGeo, fabric);
    cushion.position.set(x, 0.39, 0.04);
    cushion.castShadow = true;
    cushion.receiveShadow = true;
    group.add(cushion);
  });

  // Curved Backrest
  const backMain = new THREE.Mesh(new RoundedBoxGeometry(2.68, 0.56, 0.24, 6, 0.08), fabric);
  backMain.position.set(0, 0.68, -0.38);
  backMain.rotation.x = -0.1;
  backMain.castShadow = true;
  group.add(backMain);

  // 3 Back Pillows
  const backPillowGeo = new RoundedBoxGeometry(0.8, 0.44, 0.18, 6, 0.06);
  [-0.84, 0, 0.84].forEach((x) => {
    const bp = new THREE.Mesh(backPillowGeo, fabric);
    bp.position.set(x, 0.68, -0.24);
    bp.rotation.x = -0.12;
    bp.castShadow = true;
    group.add(bp);
  });

  // Sculpted Armrests
  const armGeo = new RoundedBoxGeometry(0.24, 0.48, 0.98, 6, 0.08);
  [-1.32, 1.32].forEach((x) => {
    const arm = new THREE.Mesh(armGeo, fabric);
    arm.position.set(x, 0.52, 0.01);
    arm.castShadow = true;
    group.add(arm);
  });

  // Accent Throw Pillows
  const throwGeo = new RoundedBoxGeometry(0.34, 0.34, 0.12, 5, 0.05);
  const leftThrow = new THREE.Mesh(throwGeo, pillowLight);
  leftThrow.position.set(-1.05, 0.62, -0.05);
  leftThrow.rotation.set(0.1, 0.35, -0.15);
  leftThrow.castShadow = true;
  group.add(leftThrow);

  const rightThrow = new THREE.Mesh(throwGeo, pillowLight);
  rightThrow.position.set(1.05, 0.62, -0.05);
  rightThrow.rotation.set(0.1, -0.35, 0.15);
  rightThrow.castShadow = true;
  group.add(rightThrow);

  return group;
}

function buildRecliner3D(fabricHex) {
  const group = new THREE.Group();
  const { fabric, darkAccent } = createMaterials(fabricHex);

  // Swivel Ring Base
  const swivel = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.5, 0.06, 32), darkAccent);
  swivel.position.y = 0.03;
  swivel.receiveShadow = true;
  group.add(swivel);

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.22, 20), darkAccent);
  stem.position.y = 0.15;
  group.add(stem);

  // Deep Recliner Seat
  const seat = new THREE.Mesh(new RoundedBoxGeometry(0.92, 0.24, 0.94, 6, 0.08), fabric);
  seat.position.set(0, 0.36, 0.05);
  seat.rotation.x = -0.06;
  seat.castShadow = true;
  group.add(seat);

  // High Ergonomic Backrest + Headrest
  const back = new THREE.Mesh(new RoundedBoxGeometry(0.88, 0.86, 0.24, 6, 0.09), fabric);
  back.position.set(0, 0.84, -0.36);
  back.rotation.x = -0.22;
  back.castShadow = true;
  group.add(back);

  const headrest = new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.26, 0.18, 6, 0.07), fabric);
  headrest.position.set(0, 1.18, -0.36);
  headrest.rotation.x = -0.14;
  headrest.castShadow = true;
  group.add(headrest);

  // Padded Armrests
  const armGeo = new RoundedBoxGeometry(0.22, 0.44, 0.9, 6, 0.08);
  [-0.52, 0.52].forEach((x) => {
    const arm = new THREE.Mesh(armGeo, fabric);
    arm.position.set(x, 0.54, 0.02);
    arm.castShadow = true;
    group.add(arm);
  });

  // Extended Footrest
  const footrest = new THREE.Mesh(new RoundedBoxGeometry(0.76, 0.14, 0.42, 5, 0.05), fabric);
  footrest.position.set(0, 0.26, 0.64);
  footrest.rotation.x = 0.35;
  footrest.castShadow = true;
  group.add(footrest);

  return group;
}

function buildBed3D(fabricHex) {
  const group = new THREE.Group();
  const { fabric, teakWood, pillowLight } = createMaterials(fabricHex);

  // King Teak Frame
  const frame = new THREE.Mesh(new RoundedBoxGeometry(2.15, 0.28, 2.35, 4, 0.03), teakWood);
  frame.position.y = 0.24;
  frame.castShadow = true;
  frame.receiveShadow = true;
  group.add(frame);

  // 4 Teak Corner Legs
  const legGeo = new RoundedBoxGeometry(0.1, 0.16, 0.1, 3, 0.02);
  [
    [-0.98, 0.08, 1.08],
    [0.98, 0.08, 1.08],
    [-0.98, 0.08, -1.08],
    [0.98, 0.08, -1.08]
  ].forEach(([x, y, z]) => {
    const leg = new THREE.Mesh(legGeo, teakWood);
    leg.position.set(x, y, z);
    group.add(leg);
  });

  // Tall Teak & Upholstered Headboard
  const headboardFrame = new THREE.Mesh(new RoundedBoxGeometry(2.22, 1.15, 0.12, 4, 0.03), teakWood);
  headboardFrame.position.set(0, 0.68, -1.14);
  headboardFrame.castShadow = true;
  group.add(headboardFrame);

  const headboardPad = new THREE.Mesh(new RoundedBoxGeometry(1.96, 0.78, 0.1, 5, 0.04), fabric);
  headboardPad.position.set(0, 0.74, -1.06);
  headboardPad.castShadow = true;
  group.add(headboardPad);

  // Orthopedic Mattress
  const mattress = new THREE.Mesh(new RoundedBoxGeometry(1.98, 0.26, 2.18, 6, 0.06), pillowLight);
  mattress.position.set(0, 0.48, 0.02);
  mattress.castShadow = true;
  mattress.receiveShadow = true;
  group.add(mattress);

  // Runner Blanket in Selected Fabric
  const runner = new THREE.Mesh(new RoundedBoxGeometry(2.02, 0.28, 0.78, 6, 0.06), fabric);
  runner.position.set(0, 0.485, 0.62);
  runner.castShadow = true;
  group.add(runner);

  // Two Sleeping Pillows
  const pillowGeo = new RoundedBoxGeometry(0.76, 0.15, 0.46, 6, 0.06);
  [-0.5, 0.5].forEach((x) => {
    const p = new THREE.Mesh(pillowGeo, pillowLight);
    p.position.set(x, 0.66, -0.74);
    p.rotation.x = 0.16;
    p.castShadow = true;
    group.add(p);
  });

  return group;
}

function buildWoodCushionSet3D(fabricHex) {
  const group = new THREE.Group();
  const { fabric, teakWood } = createMaterials(fabricHex);

  // Exposed Carved Karur Teak Frame
  const seatDeck = new THREE.Mesh(new RoundedBoxGeometry(2.55, 0.1, 0.94, 4, 0.02), teakWood);
  seatDeck.position.y = 0.26;
  seatDeck.castShadow = true;
  group.add(seatDeck);

  // Teak Back Rail & Vertical Slats
  const topRail = new THREE.Mesh(new RoundedBoxGeometry(2.62, 0.1, 0.1, 4, 0.02), teakWood);
  topRail.position.set(0, 0.92, -0.42);
  topRail.castShadow = true;
  group.add(topRail);

  for (let x = -1.15; x <= 1.15; x += 0.23) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.66, 0.04), teakWood);
    slat.position.set(x, 0.58, -0.42);
    slat.castShadow = true;
    group.add(slat);
  }

  // Teak Armrests & Legs
  [-1.26, 1.26].forEach((x) => {
    const armTop = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.08, 0.98, 4, 0.02), teakWood);
    armTop.position.set(x, 0.62, 0);
    armTop.castShadow = true;
    group.add(armTop);

    [0.42, -0.42].forEach((z) => {
      const post = new THREE.Mesh(new RoundedBoxGeometry(0.09, 0.62, 0.09, 3, 0.02), teakWood);
      post.position.set(x, 0.31, z);
      post.castShadow = true;
      group.add(post);
    });
  });

  // Removable High-Density Seat & Back Cushions
  const seatCushionGeo = new RoundedBoxGeometry(0.78, 0.18, 0.84, 6, 0.05);
  const backCushionGeo = new RoundedBoxGeometry(0.78, 0.46, 0.16, 6, 0.05);

  [-0.81, 0, 0.81].forEach((x) => {
    const sc = new THREE.Mesh(seatCushionGeo, fabric);
    sc.position.set(x, 0.39, 0.02);
    sc.castShadow = true;
    group.add(sc);

    const bc = new THREE.Mesh(backCushionGeo, fabric);
    bc.position.set(x, 0.68, -0.28);
    bc.rotation.x = -0.1;
    bc.castShadow = true;
    group.add(bc);
  });

  return group;
}

function createModelById(id, colorHex) {
  switch (id) {
    case 'terra':
      return buildRecliner3D(colorHex);
    case 'mira':
      return buildBed3D(colorHex);
    case 'vale':
      return buildWoodCushionSet3D(colorHex);
    case 'oslo':
    default:
      return buildSofa3D(colorHex);
  }
}

// ==========================================
// 2. REUSABLE 3D STAGE ENGINE
// ==========================================
function init3DStage(canvasEl, { cameraPos = [2.6, 1.55, 3.1], autoRotateSpeed = 1.2 } = {}) {
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    36,
    canvasEl.clientWidth / Math.max(canvasEl.clientHeight, 1),
    0.1,
    100
  );
  camera.position.set(...cameraPos);

  const renderer = new THREE.WebGLRenderer({
    canvas: canvasEl,
    antialias: true,
    alpha: true
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvasEl.clientWidth, canvasEl.clientHeight, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  // Studio 3-Point Lighting
  const hemiLight = new THREE.HemisphereLight(0xfffaf2, 0x3b322b, 1.1);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
  keyLight.position.set(4, 6, 4);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xffd9b3, 0.8);
  rimLight.position.set(-4, 3, -4);
  scene.add(rimLight);

  // Soft Ground Contact Shadow Plane
  const floorGeo = new THREE.PlaneGeometry(10, 10);
  const floorMat = new THREE.ShadowMaterial({ opacity: 0.22 });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // OrbitControls for 360° Drag & Zoom
  const controls = new OrbitControls(camera, canvasEl);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 2.0;
  controls.maxDistance = 6.0;
  controls.maxPolarAngle = Math.PI / 2 - 0.04;
  controls.target.set(0, 0.5, 0);
  controls.autoRotate = true;
  controls.autoRotateSpeed = autoRotateSpeed;

  let currentModel = null;

  function setModel(id, colorHex) {
    if (currentModel) {
      scene.remove(currentModel);
    }
    currentModel = createModelById(id, colorHex);
    scene.add(currentModel);
  }

  function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    const w = canvasEl.clientWidth;
    const h = canvasEl.clientHeight;
    if (w && h) {
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
  });

  return { setModel };
}

// Initialize Both 3D Viewports
const heroStage = init3DStage(document.getElementById('hero3dCanvas'), {
  cameraPos: [2.7, 1.45, 3.2],
  autoRotateSpeed: 1.1
});
heroStage.setModel('oslo', '#1f4e3d');

const collectionStage = init3DStage(document.getElementById('collection3dCanvas'), {
  cameraPos: [2.6, 1.55, 3.1],
  autoRotateSpeed: 1.4
});
collectionStage.setModel('oslo', selectedColor);

// ==========================================
// 3. PRODUCT DATA & UI INTERACTIONS
// ==========================================
const productCardsEl = document.getElementById('productCards');
const featuredTitleEl = document.getElementById('featuredTitle');
const featuredSpecsEl = document.getElementById('featuredSpecs');
const featuredPriceEl = document.getElementById('featuredPrice');
const addFeaturedBtn = document.getElementById('addFeaturedToBag');

async function loadProducts() {
  try {
    const res = await fetch('/api/products');
    products = await res.json();
    if (products.length > 0) {
      selectProduct(products[0]);
      renderCards();
    }
  } catch (err) {
    console.error('Failed to load products:', err);
  }
}

function renderCards() {
  productCardsEl.innerHTML = products
    .map(
      (item) => `
      <div class="p-card ${selectedProduct && selectedProduct.id === item.id ? 'active' : ''}" data-id="${item.id}">
        <div>
          <div class="p-card-top">
            <h4>${item.name}</h4>
            <span class="p-num">${item.number}</span>
          </div>
          <p class="p-card-desc">${item.shortDesc}</p>
        </div>
        <img src="${item.image}" alt="${item.name}" />
        <div class="p-card-arrow">›</div>
      </div>
    `
    )
    .join('');

  document.querySelectorAll('.p-card').forEach((card) => {
    card.addEventListener('click', () => {
      const found = products.find((p) => p.id === card.dataset.id);
      if (found) {
        selectProduct(found);
        renderCards();
      }
    });
  });
}

function selectProduct(product) {
  selectedProduct = product;
  featuredTitleEl.textContent = product.name;
  featuredSpecsEl.textContent = product.specs;
  featuredPriceEl.textContent = product.formattedPrice;

  // Swap both 3D stages to the selected furniture model
  collectionStage.setModel(product.id, selectedColor);
  heroStage.setModel(product.id, selectedColor);
}

// Color Swatches update the 3D upholstery in real time
document.querySelectorAll('.swatch').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.swatch').forEach((s) => s.classList.remove('active'));
    btn.classList.add('active');
    selectedColor = btn.dataset.color;
    if (selectedProduct) {
      collectionStage.setModel(selectedProduct.id, selectedColor);
      heroStage.setModel(selectedProduct.id, selectedColor);
    }
  });
});

// Flanking Hero cards load their 3D model on click
document.querySelectorAll('.hero-flank').forEach((flank) => {
  flank.addEventListener('click', () => {
    const idx = Number(flank.dataset.selectIndex);
    if (products[idx]) {
      selectProduct(products[idx]);
      renderCards();
    }
  });
});

// ==========================================
// 4. INQUIRY BAG, WHATSAPP & FORMS
// ==========================================
const bagDrawer = document.getElementById('bagDrawer');
const openBagBtn = document.getElementById('openBagBtn');
const closeBagBtn = document.getElementById('closeBagBtn');
const bagItemsList = document.getElementById('bagItemsList');
const bagCountEl = document.getElementById('bagCount');
const bagTotalEl = document.getElementById('bagTotal');

openBagBtn.addEventListener('click', () => bagDrawer.classList.add('open'));
closeBagBtn.addEventListener('click', () => bagDrawer.classList.remove('open'));

addFeaturedBtn.addEventListener('click', () => {
  if (!selectedProduct) return;
  bag.push({ ...selectedProduct, color: selectedColor });
  updateBagUI();
  bagDrawer.classList.add('open');
});

function updateBagUI() {
  bagCountEl.textContent = bag.length;
  if (bag.length === 0) {
    bagItemsList.innerHTML =
      '<p class="empty-bag">Your inquiry bag is empty. Add a sofa, bed, or recliner to request a custom quote.</p>';
    bagTotalEl.textContent = '₹0';
    return;
  }

  let total = 0;
  bagItemsList.innerHTML = bag
    .map((item, index) => {
      total += item.price;
      return `
        <div class="bag-item">
          <div>
            <strong>${item.name}</strong>
            <div style="font-size:12px;color:#666;">${item.formattedPrice} · Custom 3D Shade</div>
          </div>
          <button data-remove="${index}" class="remove-bag-btn" style="background:none;border:none;color:#b93b25;cursor:pointer;font-weight:700;">Remove</button>
        </div>
      `;
    })
    .join('');

  document.querySelectorAll('.remove-bag-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      bag.splice(Number(btn.dataset.remove), 1);
      updateBagUI();
    });
  });

  bagTotalEl.textContent = '₹' + total.toLocaleString('en-IN');
}

document.getElementById('whatsappCheckoutBtn').addEventListener('click', () => {
  const itemNames = bag.length
    ? bag.map((i) => `${i.name} (${i.formattedPrice})`).join(', ')
    : 'Custom 3D Sofa / Bed Inquiry';
  const text = encodeURIComponent(
    `Hello TKJ Good Look Sofa, I configured this in your 3D showroom: ${itemNames}. Please share customization & delivery details.`
  );
  window.open(`https://wa.me/919677311961?text=${text}`, '_blank');
});

const contactModal = document.getElementById('contactModal');
document.getElementById('openContactModal').addEventListener('click', () => contactModal.classList.add('open'));
document.getElementById('closeContactModal').addEventListener('click', () => contactModal.classList.remove('open'));

document.getElementById('contactForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const statusEl = document.getElementById('contactStatus');
  const payload = {
    name: document.getElementById('clientName').value,
    phone: document.getElementById('clientPhone').value,
    message: document.getElementById('clientMessage').value,
    items: bag.map((b) => b.name)
  };

  const res = await fetch('/api/inquire', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (data.success) {
    statusEl.textContent = data.message;
    e.target.reset();
  }
});

document.getElementById('newsletterForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('newsletterEmail').value;
  const statusEl = document.getElementById('newsletterStatus');

  const res = await fetch('/api/newsletter', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  });
  const data = await res.json();
  statusEl.textContent = data.message || data.error;
  if (data.success) e.target.reset();
});

loadProducts();