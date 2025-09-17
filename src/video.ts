import * as THREE from "three";

interface InteractiveVideoOptions {
    position?: THREE.Vector3;
    rotation?: THREE.Euler;
    width?: number;
    scale?: number;
    height?: number;
    triggerDistance?: number;
    loop?: boolean;
    autoplay?: boolean;
    muted?: boolean;
    onInteract?: () => void;
}

/**
 * Creates an interactable video object in Three.js
 * @param scene Three.js scene
 * @param camera Three.js camera
 * @param videoUrl Video file URL
 * @param options Config options
 * @returns {update, mesh, dispose}
 */
export function createInteractiveVideo(
    scene: THREE.Scene,
    camera: THREE.Camera,
    videoUrl: string,
    options: InteractiveVideoOptions = {}
) {
    const {
        position = new THREE.Vector3(0, 1, -5),
        rotation = new THREE.Euler(0, 0, 0),
        width = 4,
        height = 2.25,
        scale = 1,
        triggerDistance = 3,
        loop = true,
        autoplay = true,
        muted = true,
        onInteract = () => {
        }
    } = options;

    // Create hidden video element
    const video = document.createElement("video");
    video.src = videoUrl;
    video.crossOrigin = "anonymous";
    video.loop = loop;
    video.autoplay = autoplay;
    video.muted = muted;
    video.playsInline = true;
    video.style.display = "none";
    document.body.appendChild(video);

    video.play().catch(() => {
        console.warn("Autoplay blocked — video will start after user interaction.");
    });

    // Create texture and mesh
    const texture = new THREE.VideoTexture(video);
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.format = THREE.RGBAFormat;

    const material = new THREE.MeshBasicMaterial({map: texture, side: THREE.DoubleSide});
    const geometry = new THREE.PlaneGeometry(width, height);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.copy(position);
    mesh.rotation.copy(rotation);
    mesh.scale.set(scale, scale, scale);

    scene.add(mesh);

    // UI hint
    const hint = document.createElement('div');
    hint.innerText = 'Press E';
    hint.style.position = 'absolute';
    hint.style.color = 'white';
    hint.style.background = 'rgba(0,0,0,0.6)';
    hint.style.padding = '4px 8px';
    hint.style.borderRadius = '4px';
    hint.style.display = 'none';
    document.body.appendChild(hint);

    // Interaction key handling
    const keys: Record<string, boolean> = {};
    window.addEventListener('keydown', (e) => {
        keys[e.key.toLowerCase()] = true;
    });
    window.addEventListener('keyup', (e) => {
        keys[e.key.toLowerCase()] = false;
    });

    // Update function
    function update() {
        const worldPos = new THREE.Vector3();
        mesh.getWorldPosition(worldPos);

        const distance = camera.position.distanceTo(worldPos);
        if (distance < triggerDistance) {
            const screenPos = worldPos.clone().project(camera);
            hint.style.left = `${(screenPos.x + 1) / 2 * window.innerWidth}px`;
            hint.style.top = `${(-screenPos.y + 1) / 2 * window.innerHeight - 20}px`;
            hint.style.display = 'block';

            if (keys['e']) {
                onInteract();
                keys['e'] = false;
                video.play();
            }
        } else {
            hint.style.display = 'none';
        }
    }


    // Dispose function
    function dispose() {
        scene.remove(mesh);
        mesh.geometry.dispose();
        if (Array.isArray(mesh.material)) {
            mesh.material.forEach(m => m.dispose());
        } else {
            mesh.material?.dispose();
        }
        texture.dispose();
        video.pause();
        document.body.removeChild(video);
        document.body.removeChild(hint);
    }

    return {update, mesh, dispose};
}
