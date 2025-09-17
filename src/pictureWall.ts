import * as THREE from 'three';

/**
 * Creates a horizontal 3D picture wall with two sections (Damian & Alice).
 * @param scene Three.js scene
 * @param damianImages Array of image URLs for Damian
 * @param aliceImages Array of image URLs for Alice
 * @param options Optional layout settings
 */
export function createPictureWall(
    scene: THREE.Scene,
    damianImages: string[],
    aliceImages: string[],
    options: {
        imageSize?: number,
        spacing?: number,
        sectionSpacing?: number,
        startPosition?: THREE.Vector3
    } = {}
) {
    const {
        imageSize = 1.5,
        spacing = 0.3,
        sectionSpacing = 12, // distance between Damian and Alice sections
        startPosition = new THREE.Vector3(0, 2, -8)
    } = options;

    const loader = new THREE.TextureLoader();
    const group = new THREE.Group();
    group.position.copy(startPosition);
    scene.add(group);

    // --- Helper to create image plane ---
    const createImagePlane = (url: string, x: number, y: number) => {
        const geo = new THREE.PlaneGeometry(imageSize, imageSize);
        const mat = new THREE.MeshBasicMaterial({
            map: loader.load(url),
            transparent: true,
            side: THREE.DoubleSide
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, y, 0);
        return mesh;
    };

    // --- Helper to create text ---
    const createLabel = (text: string, size: number, x: number, y: number) => {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 128;
        const ctx = canvas.getContext('2d')!;
        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${64}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, canvas.width / 2, canvas.height / 2);

        const texture = new THREE.CanvasTexture(canvas);
        const geo = new THREE.PlaneGeometry(size * 3, size);
        const mat = new THREE.MeshBasicMaterial({ map: texture, transparent: true, side: THREE.DoubleSide });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, y, 0);
        return mesh;
    };

    // --- Title ---
    const title = createLabel('Ti ho Trovato!!', imageSize, 0, 4);
    group.add(title);

    // --- Damian Section (left) ---
    const leftX = -sectionSpacing / 2;
    group.add(createLabel('Damian', imageSize * 0.6, leftX, 2.5));
    damianImages.forEach((url, idx) => {
        const x = leftX + (idx % 3) * (imageSize + spacing);
        const y = 1 - Math.floor(idx / 3) * (imageSize + spacing);
        group.add(createImagePlane(url, x, y));
    });

    // --- Alice Section (right) ---
    const rightX = sectionSpacing / 2;
    group.add(createLabel('Alice', imageSize * 0.6, rightX, 2.5));
    aliceImages.forEach((url, idx) => {
        const x = rightX + (idx % 3) * (imageSize + spacing);
        const y = 1 - Math.floor(idx / 3) * (imageSize + spacing);
        group.add(createImagePlane(url, x, y));
    });

    return group;
}
