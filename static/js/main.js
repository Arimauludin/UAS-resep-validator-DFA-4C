// --- THREE.JS 3D BACKGROUND ---
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('canvas-3d'), antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// Geometri 3D (Torus Knot Interaktif)
const geometry = new THREE.TorusKnotGeometry(10, 3, 100, 16);
const material = new THREE.MeshBasicMaterial({ color: 0x06b6d4, wireframe: true });
const torusKnot = new THREE.Mesh(geometry, material);
scene.add(torusKnot);

camera.position.z = 30;

function animate() {
    requestAnimationFrame(animate);
    torusKnot.rotation.x += 0.003;
    torusKnot.rotation.y += 0.005;
    renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// --- API FETCH & LOGIC ---
async function processDFA() {
    const inputVal = document.getElementById('recipeInput').value;
    if (!inputVal) return;

    try {
        const response = await fetch('/api/validate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code: inputVal })
        });

        const data = await response.json();

        const resultBox = document.getElementById('resultBox');
        const statusBanner = document.getElementById('statusBanner');
        const stateTrace = document.getElementById('stateTrace');

        resultBox.classList.remove('hidden');

        if (data.is_valid) {
            statusBanner.className = "p-4 rounded-xl flex items-center gap-3 font-semibold text-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30";
            statusBanner.innerHTML = `<i class="fa-solid fa-circle-check text-2xl"></i> ${data.message}`;

            document.getElementById('resDept').innerText = data.dept;
            document.getElementById('resDose').innerText = data.dose;
            document.getElementById('resUnit').innerText = data.unit;
            document.getElementById('resDrug').innerText = data.drug;
            document.getElementById('extractedData').classList.remove('hidden');
        } else {
            statusBanner.className = "p-4 rounded-xl flex items-center gap-3 font-semibold text-lg bg-rose-500/20 text-rose-400 border border-rose-500/30";
            statusBanner.innerHTML = `<i class="fa-solid fa-circle-xmark text-2xl"></i> ${data.message}`;
            document.getElementById('extractedData').classList.add('hidden');
        }

        // Render State Trace
        stateTrace.innerHTML = '';
        data.states.forEach((s) => {
            const badge = document.createElement('div');
            let colorAttr = "bg-slate-700 text-slate-300 border-slate-600";
            if (s.status === 'valid') colorAttr = "bg-blue-900/60 text-blue-300 border-blue-500";
            if (s.status === 'accept') colorAttr = "bg-emerald-900/60 text-emerald-300 border-emerald-500";
            if (s.status === 'error') colorAttr = "bg-rose-900/60 text-rose-300 border-rose-500";

            badge.className = `px-3 py-2 rounded-lg border ${colorAttr} text-xs font-mono flex items-center gap-2`;
            badge.innerHTML = `<span class="font-bold">${s.state}</span> <span class="opacity-75">(${s.label})</span>`;
            stateTrace.appendChild(badge);
        });
    } catch (err) {
        console.error("Error Processing Request:", err);
    }
}