import * as THREE from 'three';

/**
 * Creates a simple rotating holographic image visible from both sides.
 * @param scene Three.js scene
 * @param camera Three.js camera
 * @param imageUrl URL of the image
 * @param options Optional settings: position, scale, triggerDistance, onTrigger
 * @returns An object with the mesh and an update function
 */
export async function createSimpleHologram(
    scene: THREE.Scene,
    camera: THREE.Camera,
    imageUrl: string,
    options: {
        position?: THREE.Vector3,
        rotation?: THREE.Euler;
        scale?: number,
        triggerDistance?: number,
        onTrigger?: () => void
    } = {}
) {
    const {
        position = new THREE.Vector3(0, 2, -5),
        scale = 2,
        triggerDistance = 3,
        rotation = new THREE.Euler(0, 0, 0),
        onTrigger = () => {
        }
    } = options;

    const texture = await new Promise<THREE.Texture>((resolve, reject) => {
        new THREE.TextureLoader().load(imageUrl, resolve, undefined, reject);
    });

    const geo = new THREE.PlaneGeometry(scale, scale);
    const mat = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity: 0.8,
        depthWrite: false,
        side: THREE.DoubleSide
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(position);
    mesh.rotation.copy(rotation);

    scene.add(mesh);

    const update = () => {
        mesh.rotation.y += 0.002;

        const distance = camera.position.distanceTo(mesh.position);
        if (distance < triggerDistance) onTrigger();
    };

    return {mesh, update};
}
