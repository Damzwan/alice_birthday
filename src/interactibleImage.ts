import * as THREE from 'three';

interface InteractiveImageOptions {
    position?: THREE.Vector3;
    scale?: number;
    rotation?: THREE.Euler;
    triggerDistance?: number;
    onInteract?: () => void | Promise<void>;
}

/**
 * Fully async version: resolves when mesh & texture are ready
 */
export async function createInteractiveImage(
    scene: THREE.Scene,
    camera: THREE.Camera,
    textureUrl: string,
    options: InteractiveImageOptions = {}
) {
    const {
        position = new THREE.Vector3(0, 1, -5),
        scale = 2,
        rotation = new THREE.Euler(0, 0, 0),
        triggerDistance = 3,
        onInteract = () => {
        }
    } = options;

    // load texture asynchronously
    const texture = await new Promise<THREE.Texture>((resolve, reject) => {
        new THREE.TextureLoader().load(textureUrl, resolve, undefined, reject);
    });

    // create mesh
    const geometry = new THREE.PlaneGeometry(scale, scale);
    const material = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.copy(position);
    mesh.rotation.copy(rotation);
    scene.add(mesh);

    // interaction hint
    const hint = document.createElement('div');
    hint.innerText = 'Press E';
    Object.assign(hint.style, {
        position: 'absolute',
        color: 'white',
        background: 'rgba(0,0,0,0.6)',
        padding: '4px 8px',
        borderRadius: '4px',
        display: 'none',
    });
    document.body.appendChild(hint);

    // global key state (can be shared among all interactives)
    const keys: Record<string, boolean> = {};
    window.addEventListener('keydown', (e) => {
        keys[e.key.toLowerCase()] = true;
    });
    window.addEventListener('keyup', (e) => {
        keys[e.key.toLowerCase()] = false;
    });

    // update function
    function update() {
        if (!mesh.parent) return;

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
            }
        } else {
            hint.style.display = 'none';
        }
    }

    function dispose() {
        scene.remove(mesh);
        geometry.dispose();
        material.dispose();
        document.body.removeChild(hint);
    }

    return {mesh, update, dispose};
}
