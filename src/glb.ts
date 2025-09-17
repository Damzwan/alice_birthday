import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader';

/**
 * Load a GLB model, optionally set its transform, and automatically add it to the scene.
 * @param scene - The Three.js scene to add the model to
 * @param url - Path or URL to the .glb file
 * @param options - Optional position, scale, rotation
 * @returns The loaded THREE.Object3D
 */
export async function addGLBToScene(
    scene: THREE.Scene,
    url: string,
    options?: {
        position?: THREE.Vector3 | [number, number, number],
        scale?: THREE.Vector3 | [number, number, number] | number,
        rotation?: THREE.Euler | [number, number, number]
    }
): Promise<THREE.Object3D> {
    const loader = new GLTFLoader();

    const gltf = await new Promise<THREE.Group>((resolve, reject) => {
        loader.load(
            url,
            (gltf) => resolve(gltf.scene),
            undefined,
            (err) => reject(err)
        );
    });

    // Apply transforms
    if (options?.position) {
        if (options.position instanceof THREE.Vector3) {
            gltf.position.copy(options.position);
        } else {
            gltf.position.set(...options.position);
        }
    }

    if (options?.scale !== undefined) {
        if (typeof options.scale === 'number') {
            gltf.scale.setScalar(options.scale);
        } else if (options.scale instanceof THREE.Vector3) {
            gltf.scale.copy(options.scale);
        } else {
            gltf.scale.set(...options.scale);
        }
    }

    if (options?.rotation) {
        if (options.rotation instanceof THREE.Euler) {
            gltf.rotation.copy(options.rotation);
        } else {
            gltf.rotation.set(...options.rotation);
        }
    }

    // Automatically add to the scene
    scene.add(gltf);

    return gltf;
}


interface InteractiveGLBOptions {
    position?: THREE.Vector3 | [number, number, number];
    scale?: THREE.Vector3 | [number, number, number] | number;
    rotation?: THREE.Euler | [number, number, number];
    triggerDistance?: number;
    hintText?: string;
    onInteract?: (object: THREE.Object3D) => void;
}

/**
 * Load a GLB model, make it interactable, and add it to the scene.
 * @param scene Three.js scene
 * @param camera Three.js camera
 * @param url Path/URL to .glb file
 * @param options Config options
 * @returns { update, object, dispose }
 */
export async function createInteractiveGLB(
    scene: THREE.Scene,
    camera: THREE.Camera,
    url: string,
    options: InteractiveGLBOptions = {}
) {
    const {
        position,
        scale,
        rotation,
        triggerDistance = 3,
        hintText = "Press E",
        onInteract = () => {
        }
    } = options;

    const loader = new GLTFLoader();
    const mesh = await new Promise<THREE.Group>((resolve, reject) => {
        loader.load(
            url,
            (gltf) => resolve(gltf.scene),
            undefined,
            (err) => reject(err)
        );
    });

    // Apply transforms
    if (position) {
        if (position instanceof THREE.Vector3) mesh.position.copy(position);
        else mesh.position.set(...position);
    }
    if (scale !== undefined) {
        if (typeof scale === "number") mesh.scale.setScalar(scale);
        else if (scale instanceof THREE.Vector3) mesh.scale.copy(scale);
        else mesh.scale.set(...scale);
    }
    if (rotation) {
        if (rotation instanceof THREE.Euler) mesh.rotation.copy(rotation);
        else mesh.rotation.set(...rotation);
    }

    scene.add(mesh);

    // UI hint
    const hint = document.createElement("div");
    hint.innerText = hintText;
    hint.style.position = "absolute";
    hint.style.color = "white";
    hint.style.background = "rgba(0,0,0,0.6)";
    hint.style.padding = "4px 8px";
    hint.style.borderRadius = "4px";
    hint.style.display = "none";
    document.body.appendChild(hint);

    // Key state
    const keys: Record<string, boolean> = {};
    window.addEventListener("keydown", (e) => {
        keys[e.key.toLowerCase()] = true;
    });
    window.addEventListener("keyup", (e) => {
        keys[e.key.toLowerCase()] = false;
    });

    // Update function
    function update() {
        const distance = camera.position.distanceTo(mesh.position);
        if (distance < triggerDistance) {
            const screenPos = mesh.position.clone().project(camera);
            hint.style.left = `${(screenPos.x + 1) / 2 * window.innerWidth}px`;
            hint.style.top = `${(-screenPos.y + 1) / 2 * window.innerHeight - 20}px`;
            hint.style.display = "block";

            if (keys["e"]) {
                onInteract(mesh);
                keys["e"] = false;
            }
        } else {
            hint.style.display = "none";
        }
    }

    // Cleanup
    function dispose() {
        scene.remove(mesh);
        document.body.removeChild(hint);
    }

    return {update, mesh, dispose};
}

