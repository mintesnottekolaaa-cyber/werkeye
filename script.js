// ======================================
//  ❤️ 3D FIKER EXPERIENCE
// ======================================

const container = document.getElementById("canvas-container");
const loadingScreen = document.getElementById("loading-screen");
const startButton = document.getElementById("start-btn");
const panel = document.getElementById("content-panel");
const panelContent = document.getElementById("panel-content");
const closeButton = document.getElementById("close-panel");
const audioPlayer = document.getElementById("audio-player");

const photoFiles = [
"photo1.jpg",
"photo2.jpg",
"photo3.jpg",
"photo4.jpg",
"photo5.jpg",
"photo6.jpg"
];

const songsData = [
{ title: "Song 1", file: "Song1.mp3" },
{ title: "Song 2", file: "Song2.mp3" },
{ title: "Song 3", file: "Song3.mp3" },
{ title: "Song 4", file: "Song4.mp3" },
{ title: "Song 5", file: "Song5.mp3" }
];

const friendshipPoem = 
`አንቺ ስትመጪ በህዳር 23
በእመቤቴ ክብረ በዓል ወራት
አለም ውብ ስጦታ አገኘች በዚ ድቅ በሆነ ዕለት
werk የሚለው ስም በደስታ ተጠራ
የህይወት ገፅታ በውበት ተተካ
እንደ ኮከብ ፈክተሽ በሰማይ ብትበሪ
ልዩ ሆነሽ መጣሽ በልብ ውስጥ ምትኖሪ
ዘመናት ቢቆጠር ዓመታት ቢያልፉ
ሁሌም ውብ እኮነሽ ፈገግታን ምትዘሪ
አንቺ ስትመጪ አንቺ ስትመጪ
ቀኑ አመቱ ወራቱ ይለያል
ጭንቀቱም በደስታ ይተካል ዝምታው ትርጉሙን ያገኛል
ልብም ሳይተነፍስ ብዙ ይናገራል
አንቺ ስትመጪ ደረቁ ለምልሞ አበባው ይፈካል
ተስፋም እንደገና በዓለም ላይ ይስፋፋል
ንፋሱም በሽኩሽክታ ስምሽን ይጠራል
እኔም yene እያልኩኝ ስጠራሽ ውስጤ በደስታ ይሞላል
ህዳር 23 ተራ ቀን አደለም
አንቺን የህይወት አጋሬን ፈጣሪም አስቦ አሱቦ ጥበብን ጨምሮ የፈጠረሽ ቀን ነው
werk የተባለች አበባ የፈካችበት ቀን ነቆይማ ልንገርሽ አንድ እውነት አውቃለው
አንቺን በዚ ምድር ሚስተካከልሽ የለም
ቃላት ማይገልፃቸው በረቂቅ ጥበቡ ፈጣሪ ፈጥሮሻል
አንቺ ስትመጪ የሚበራ ብርሃን በልብ ውስጥ የሚቀር አምላክ ለኔ ሰቷል
werke ሆይ አሜን በይ
ዓመታት ሲያልፉ የህዳርም ወራት ደጋግመው ሲመጡ ደስታን በደስታ ላይ ጤና እና በረከት ጨምሮ ጨማምሮ 
የሚመጣው ህይወት ከአምናው ተሻሽሎ 
ህይወትሽን በስኬት አምላኬ ቀይሮት
ያሰብሽው ተሳክቶ ያለምሽው እውን ሆኖ
ጌታም በረከቱን ከላይ በላይ ጨምሮ እድሜሽን ያርዝመው
መድኃኔዓለም የማቱ ሳላን ዕድሜ ይስጥሽ
ለማመስገን ያብቃሽ`
// ======================================
// THREE.JS SCENE
// ======================================

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x080817);
scene.fog = new THREE.FogExp2(0x080817, 0.035);

const camera = new THREE.PerspectiveCamera(
55,
window.innerWidth / window.innerHeight,
0.1,
100
);

camera.position.set(0, 1.5, 8);

const renderer = new THREE.WebGLRenderer({
antialias: true,
alpha: false
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.appendChild(renderer.domElement);

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.enablePan = false;
controls.minDistance = 4;
controls.maxDistance = 13;
controls.maxPolarAngle = Math.PI * 0.8;

// Lights
scene.add(new THREE.AmbientLight(0xffffff, 1.2));

const pinkLight = new THREE.PointLight(0xff55b5, 3, 20);
pinkLight.position.set(-4, 4, 5);
scene.add(pinkLight);

const blueLight = new THREE.PointLight(0x5577ff, 3, 20);
blueLight.position.set(4, 2, -5);
scene.add(blueLight);

// Main rotating group
const world = new THREE.Group();
scene.add(world);

// Central glowing sphere
const coreGeometry = new THREE.IcosahedronGeometry(1.15, 2);
const coreMaterial = new THREE.MeshStandardMaterial({
color: 0x9b4dff,
emissive: 0x451080,
metalness: 0.65,
roughness: 0.25,
flatShading: true
});

const core = new THREE.Mesh(coreGeometry, coreMaterial);
world.add(core);

// Outer rings
const rings = [];

for (let i = 0; i < 3; i++) {
const ring = new THREE.Mesh(
new THREE.TorusGeometry(1.65 + i * 0.25, 0.018, 12, 120),
new THREE.MeshBasicMaterial({
color: [0xff6fae, 0x55eaff, 0xb68aff][i]
})
);

ring.rotation.x = Math.PI / 2 + i * 0.4;
ring.rotation.y = i * 0.6;
world.add(ring);
rings.push(ring);
}

// Floating stars
const starCount = 1000;
const starPositions = new Float32Array(starCount * 3);

for (let i = 0; i < starCount; i++) {
starPositions[i * 3] = (Math.random() - 0.5) * 30;
starPositions[i * 3 + 1] = (Math.random() - 0.5) * 20;
starPositions[i * 3 + 2] = (Math.random() - 0.5) * 25;
}

const starGeometry = new THREE.BufferGeometry();
starGeometry.setAttribute(
"position",
new THREE.BufferAttribute(starPositions, 3)
);

const starMaterial = new THREE.PointsMaterial({
color: 0xffffff,
size: 0.035,
transparent: true,
opacity: 0.8
});

const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);

// ======================================
// 3D PHOTO ORBIT
// ======================================

const photoGroup = new THREE.Group();
world.add(photoGroup);

const textureLoader = new THREE.TextureLoader();
const photoMeshes = [];

photoFiles.forEach((file, index) => {
const angle = (index / photoFiles.length) * Math.PI * 2;
const radius = 3.1;

const geometry = new THREE.PlaneGeometry(1.05, 1.35);

const material = new THREE.MeshBasicMaterial({
color: 0xffffff,
side: THREE.DoubleSide
});

const photo = new THREE.Mesh(geometry, material);

photo.position.set(
Math.cos(angle) * radius,
Math.sin(angle * 2) * 0.35,
Math.sin(angle) * radius
);

photo.lookAt(0, 0, 0);

textureLoader.load(
file,
function(texture) {
texture.colorSpace = THREE.SRGBColorSpace;
material.map = texture;
material.needsUpdate = true;
},
undefined,
function() {
console.warn("Photo not found:", file);
}
);

photo.userData.file = file;
photo.userData.index = index;

photoGroup.add(photo);
photoMeshes.push(photo);
});

// ======================================
// FLOATING HEART PARTICLES
// ======================================

const hearts = [];

function createHeart() {
const shape = new THREE.Shape();

shape.moveTo(0, 0.25);
shape.bezierCurveTo(0, 0.25, -0.5, 0.8, -0.9, 0.25);
shape.bezierCurveTo(-1.3, -0.25, -0.5, -0.75, 0, -1);
shape.bezierCurveTo(0.5, -0.75, 1.3, -0.25, 0.9, 0.25);
shape.bezierCurveTo(0.5, 0.8, 0, 0.25, 0, 0.25);

const geometry = new THREE.ShapeGeometry(shape);

const material = new THREE.MeshBasicMaterial({
color: 0xff5fae,
side: THREE.DoubleSide,
transparent: true,
opacity: 0.7
});

const heart = new THREE.Mesh(geometry, material);

heart.scale.setScalar(0.09 + Math.random() * 0.08);

heart.position.set(
(Math.random() - 0.5) * 12,
(Math.random() - 0.5) * 8,
(Math.random() - 0.5) * 8
);

heart.userData.speed = 0.003 + Math.random() * 0.008;

scene.add(heart);
hearts.push(heart);
}

for (let i = 0; i < 35; i++) {
createHeart();
}

// ======================================
// PANEL CONTENT
// ======================================

function openPanel(type) {
panel.classList.add("show");
panelContent.innerHTML = "";

if (type === "message") {
const title = document.createElement("h2");
title.textContent = "💌 misteyew";

const poem = document.createElement("div");
poem.className = "poem";
poem.textContent = friendshipPoem;

const end = document.createElement("div");
end.className = "poem-end";
end.textContent = "le werke ❤️";

panelContent.append(title, poem, end);
}

if (type === "memories") {
const title = document.createElement("h2");
title.textContent = "📸 ውብ ትዝታዎቻችን";

const grid = document.createElement("div");
grid.className = "photo-grid";

photoFiles.forEach(file => {
const img = document.createElement("img");
img.src = file;
img.alt = "የfiker ትዝታ";
img.addEventListener("click", () => showPhoto(file));
grid.appendChild(img);
});

panelContent.append(title, grid);
}

if (type === "music") {
const title = document.createElement("h2");
title.textContent = "🎵 Our Songs";

const description = document.createElement("p");
description.textContent = "የምንወዳቸው 5 ዘፈኖች";

panelContent.append(title, description);

songsData.forEach(song => {
const button = document.createElement("button");
button.className = "track-button";
button.textContent = "▶ " + song.title;

button.addEventListener("click", () => {
audioPlayer.src = song.file;
audioPlayer.play().catch(error => {
console.warn("Audio could not play:", error);
});
});

panelContent.appendChild(button);
});
}
}

// ======================================
// PHOTO VIEWER
// ======================================

function showPhoto(file) {
const oldViewer = document.getElementById("photo-viewer");

if (oldViewer) {
oldViewer.remove();
}

const viewer = document.createElement("div");
viewer.id = "photo-viewer";

const image = document.createElement("img");
image.src = file;
image.alt = "የfikr ፎቶ";

viewer.appendChild(image);
document.body.appendChild(viewer);

viewer.addEventListener("click", () => {
viewer.remove();
});
}

// ======================================
// BUTTON EVENTS
// ======================================

startButton.addEventListener("click", () => {
loadingScreen.style.opacity = "0";

setTimeout(() => {
loadingScreen.style.display = "none";
}, 1000);
});

document.querySelectorAll("nav button").forEach(button => {
button.addEventListener("click", () => {
openPanel(button.dataset.panel);
});
});

closeButton.addEventListener("click", () => {
panel.classList.remove("show");
});
// ======================================
// ANIMATION
// ======================================

const clock = new THREE.Clock();

function animate() {
requestAnimationFrame(animate);

const time = clock.getElapsedTime();

world.rotation.y = time * 0.12;

core.rotation.x = time * 0.25;
core.rotation.y = time * 0.35;

const pulse = 1 + Math.sin(time * 2) * 0.035;
core.scale.setScalar(pulse);

rings.forEach((ring, index) => {
ring.rotation.z += 0.0015 * (index + 1);
});

photoGroup.rotation.y = -time * 0.08;

photoMeshes.forEach((photo, index) => {
photo.position.y += Math.sin(time * 1.5 + index) * 0.0015;
});


stars.rotation.y = time * 0.006;

hearts.forEach(heart => {
heart.position.y += heart.userData.speed;

heart.rotation.z += 0.003;

if (heart.position.y > 5) {
heart.position.y = -5;
}
});

controls.update();
renderer.render(scene, camera);
}

animate();

// ======================================
// RESPONSIVE RESIZE
// ======================================

window.addEventListener("resize", () => {
camera.aspect = window.innerWidth / window.innerHeight;
camera.updateProjectionMatrix();

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

console.log("3D Friendship Website Loaded Successfully ❤️");