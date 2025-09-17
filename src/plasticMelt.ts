import * as THREE from 'three';

/**
 * Creates a mini 3D showcase for two images with a title.
 * @param scene Three.js scene
 * @param imageUrls Array of 2 image URLs
 * @param options Optional layout settings
 */
export function createPlasticMeltShowcase(
    scene: THREE.Scene,
    imageUrls: [string, string],
    options: {
        imageSize?: number,
        spacing?: number,
        title?: string,
        startPosition?: THREE.Vector3,
        rotation?: THREE.Euler
    } = {}
) {
    const {
        imageSize = 2,
        spacing = 1,
        title = "How we melted a plastic box",
        startPosition = new THREE.Vector3(0, 2, -8),
        rotation = new THREE.Euler(0, 0, 0),
    } = options;

    const loader = new THREE.TextureLoader();

    // Pivot for rotation
    const pivot = new THREE.Group();
    pivot.position.copy(startPosition);
    pivot.rotation.copy(rotation);
    scene.add(pivot);

    // Group for content centered at origin
    const group = new THREE.Group();
    pivot.add(group);

    // --- Helper to create image plane ---
    const createImagePlane = (url: string, x: number, y: number) => {
        const geo = new THREE.PlaneGeometry(imageSize, imageSize);
        const mat = new THREE.MeshBasicMaterial({
            map: loader.load(url),
            transparent: true,
            side: THREE.DoubleSide,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, y, 0);
        return mesh;
    };

    // --- Helper to create text label ---
    const createLabel = (text: string, size: number, x: number, y: number) => {
        const canvas = document.createElement('canvas');
        canvas.width = 1000;
        canvas.height = 128;
        const ctx = canvas.getContext('2d')!;
        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${64}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, canvas.width / 2, canvas.height / 2);

        const texture = new THREE.CanvasTexture(canvas);
        const geo = new THREE.PlaneGeometry(size * 3, size);
        const mat = new THREE.MeshBasicMaterial({map: texture, transparent: true, side: THREE.DoubleSide});
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, y, 0);
        return mesh;
    };

    // --- Title ---
    const titleMesh = createLabel(title, imageSize * 0.5, 0, imageSize + spacing);
    group.add(titleMesh);

    // --- Images ---
    const startX = -(imageSize + spacing) / 2;
    imageUrls.forEach((url, idx) => {
        const x = startX + idx * (imageSize + spacing);
        const y = 0;
        group.add(createImagePlane(url, x, y));
    });

    return pivot; // return pivot in case you want to rotate or animate it
}
