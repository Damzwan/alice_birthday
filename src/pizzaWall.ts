import * as THREE from 'three';

/**
 * Creates a horizontal 3D pizza wall with proper rotation.
 * @param scene Three.js scene
 * @param pizzaImages Array of pizza image URLs
 * @param options Optional layout settings
 */
export function createPizzaWall(
    scene: THREE.Scene,
    pizzaImages: string[],
    options: {
        imageSize?: number,
        spacing?: number,
        rotation?: THREE.Euler,
        startPosition?: THREE.Vector3,
        columns?: number
    } = {}
) {
    const {
        imageSize = 1.5,
        spacing = 0.3,
        rotation = new THREE.Euler(0, 0, 0),
        startPosition = new THREE.Vector3(0, 2, -8),
        columns = 3,
    } = options;

    const loader = new THREE.TextureLoader();

    // calculate wall dimensions
    const totalColumns = Math.min(columns, pizzaImages.length);
    const totalRows = Math.ceil(pizzaImages.length / totalColumns);

    const wallWidth = totalColumns * imageSize + (totalColumns - 1) * spacing;
    const wallHeight = totalRows * imageSize + (totalRows - 1) * spacing;

    // --- Pivot at startPosition ---
    const pivot = new THREE.Group();
    pivot.position.copy(startPosition);
    pivot.rotation.copy(rotation);
    scene.add(pivot);

    // --- Wall group centered at origin for correct rotation ---
    const wall = new THREE.Group();
    pivot.add(wall);

    // --- Helper: create image plane ---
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

    // --- Helper: create text ---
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
        const mat = new THREE.MeshBasicMaterial({
            map: texture,
            transparent: true,
            side: THREE.DoubleSide,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, y, 0);
        return mesh;
    };

    // --- Title ---
    const title = createLabel("Alice's favorite pizza's", imageSize, 0, wallHeight / 2 + imageSize);
    wall.add(title);

    // --- Pizza images ---
    const startX = - (totalColumns - 1) * (imageSize + spacing) / 2;
    const startY = wallHeight / 2 - imageSize / 2;

    pizzaImages.forEach((url, idx) => {
        const x = startX + (idx % totalColumns) * (imageSize + spacing);
        const y = startY - Math.floor(idx / totalColumns) * (imageSize + spacing);
        wall.add(createImagePlane(url, x, y));
    });

    return pivot; // return pivot so you can rotate it dynamically later
}
