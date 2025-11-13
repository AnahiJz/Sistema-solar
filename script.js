const scene = new THREE.Scene();
const cameraDistance = 5;

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(cameraDistance, 1, 0); 

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x000000); 
document.body.appendChild(renderer.domElement);

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;

const planetGeometry = new THREE.SphereGeometry(1, 32, 32); 
const planetMaterial = new THREE.MeshPhongMaterial({ 
    color: 0xffffff,
    emissive: 0xffffff,
    emissiveIntensity: 1.5
}); 
const planet = new THREE.Mesh(planetGeometry, planetMaterial);
scene.add(planet);

const haloGeometry = new THREE.SphereGeometry(1.2, 32, 32);
const haloMaterial = new THREE.MeshPhongMaterial({
    color: 0xff6600,
    emissive: 0xff0000,
    emissiveIntensity: 0.5,
    transparent: true,
    opacity: 0.3,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending
});

const halo = new THREE.Mesh(haloGeometry, haloMaterial);
planet.add(halo);

const ringGeometry = new THREE.RingGeometry(1.2, 1.8, 64);
const ringMaterial = new THREE.MeshStandardMaterial({
    color: 0xcccccc,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.7,
    roughness: 0.9,
    metalness: 0.1
});
const rings = new THREE.Mesh(ringGeometry, ringMaterial);
rings.rotation.x = Math.PI / 2;
planet.add(rings);

const moonOrbitContainer = new THREE.Object3D();
planet.add(moonOrbitContainer);

const moon1Geometry = new THREE.SphereGeometry(0.1, 16, 16);
const moon1Material = new THREE.MeshLambertMaterial({ color: 0x505050 });
const moon1 = new THREE.Mesh(moon1Geometry, moon1Material);
moon1.position.set(2.5, 0, 0);
moonOrbitContainer.add(moon1);

const moon2 = new THREE.Mesh(moon1Geometry, new THREE.MeshLambertMaterial({ color: 0x808080 }));
moon2.position.set(0, 0, -3.5);
moonOrbitContainer.add(moon2);

const asteroidBeltContainer = new THREE.Object3D();
planet.add(asteroidBeltContainer);

const numAsteroids = 200;
const minRadius = 4;
const maxRadius = 5.5;
const beltHeight = 0.8;
const asteroidMaterial = new THREE.MeshLambertMaterial({ color: 0xff0000 });

for (let i = 0; i < numAsteroids; i++) {
    const size = Math.random() * 0.05 + 0.01;
    const asteroidGeometry = new THREE.SphereGeometry(size, 8, 8);
    const asteroid = new THREE.Mesh(asteroidGeometry, asteroidMaterial);
    
    const radius = Math.random() * (maxRadius - minRadius) + minRadius;
    const angle = Math.random() * Math.PI * 2;
    
    asteroid.position.x = radius * Math.cos(angle);
    asteroid.position.z = radius * Math.sin(angle);
    
    asteroid.position.y = (Math.random() - 0.5) * beltHeight;
    
    asteroidBeltContainer.add(asteroid);
}

const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 5, 5);
scene.add(directionalLight);

const numStars = 10000;
const starGeometry = new THREE.BufferGeometry();
const starPositions = [];

const starDistance = 500;
for (let i = 0; i < numStars; i++) {
    const x = (Math.random() - 0.5) * starDistance;
    const y = (Math.random() - 0.5) * starDistance;
    const z = (Math.random() - 0.5) * starDistance;
    starPositions.push(x, y, z);
}

starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));

const starMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.5,
    sizeAttenuation: true
});

const starField = new THREE.Points(starGeometry, starMaterial);
scene.add(starField);

let time = 0;

function animate(t) {
    requestAnimationFrame(animate); 

    planet.rotation.y += 0.005;
    moonOrbitContainer.rotation.y += 0.01;
    moon1.rotation.y += 0.05;
    asteroidBeltContainer.rotation.y += 0.003; 
    starField.rotation.y += 0.0001; 
    
    time += 0.01;
    const moon2OrbitRadius = 3.5;
    moon2.position.x = Math.cos(time * 0.8) * moon2OrbitRadius; 
    moon2.position.z = Math.sin(time * 0.8) * moon2OrbitRadius; 
    
    controls.update();

    renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

animate(0);