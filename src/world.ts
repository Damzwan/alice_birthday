import * as THREE from 'three';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {ShaderPass} from 'three/examples/jsm/postprocessing/ShaderPass.js';
import {VignetteShader} from 'three/examples/jsm/shaders/VignetteShader.js';
import {addGLBToScene} from "./glb.ts";
import puppet from "./assets/models/puppet.glb";

// --- Aurora Ribbon Class ---
class AuroraRibbon {
    points: THREE.Points;
    geometry: THREE.BufferGeometry;
    material: THREE.PointsMaterial;
    amplitude: number;
    speed: number;
    pulse: number;

    constructor(length = 40) {
        const positions: number[] = [];
        for (let i = 0; i < length; i++) {
            positions.push(i - length / 2, Math.random() * 2, 0);
        }
        this.geometry = new THREE.BufferGeometry();
        this.geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        this.material = new THREE.PointsMaterial({
            color: new THREE.Color(0.8, 0.3, 1),
            size: 0.25,
            transparent: true,
            opacity: 0.7,
            blending: THREE.AdditiveBlending
        });
        this.points = new THREE.Points(this.geometry, this.material);
        this.amplitude = 1 + Math.random();
        this.speed = 0.5 + Math.random() * 0.5;
        this.pulse = Math.random() * Math.PI * 2;
    }

    update(t: number) {
        const pos = this.geometry.attributes.position.array as Float32Array;
        for (let i = 0; i < pos.length; i += 3) {
            pos[i + 1] = Math.sin(t * this.speed + i * 0.1) * this.amplitude;
        }
        this.geometry.attributes.position.needsUpdate = true;
    }
}

// --- Big Dream Particles ---
class BigDreamParticle {
    mesh: THREE.Mesh;
    velocity: THREE.Vector3;

    constructor() {
        const geometries = [
            new THREE.SphereGeometry(0.6, 8, 8),
            new THREE.BoxGeometry(0.8, 0.8, 0.8),
            new THREE.TetrahedronGeometry(0.7)
        ];
        const geo = geometries[Math.floor(Math.random() * geometries.length)];
        const mat = new THREE.MeshStandardMaterial({
            color: new THREE.Color(Math.random() * 0.4 + 0.6, 0.2 + Math.random() * 0.6, 0.7 + Math.random() * 0.3),
            emissive: new THREE.Color(0.6, 0.3, 1),
            emissiveIntensity: 0.5,
            transparent: true,
            opacity: 0.8
        });
        this.mesh = new THREE.Mesh(geo, mat);
        this.mesh.position.set(
            (Math.random() - 0.5) * 30,
            Math.random() * 15,
            (Math.random() - 0.5) * 30
        );
        this.velocity = new THREE.Vector3(
            (Math.random() - 0.5) * 0.02,
            (Math.random() - 0.5) * 0.01,
            (Math.random() - 0.5) * 0.02
        );
    }

    update() {
        this.mesh.position.add(this.velocity);
        this.mesh.rotation.x += 0.002;
        this.mesh.rotation.y += 0.003;
    }
}

// --- Aurora Ring with gradient shader ---
class AuroraRing {
    mesh: THREE.Mesh;
    speed: number;
    pulse: number;
    floatSpeed: number;
    floatAmplitude: number;
    material: THREE.ShaderMaterial;

    constructor(radius = 6) {
        const geo = new THREE.TorusGeometry(radius, 0.15, 16, 100);
        this.material = new THREE.ShaderMaterial({
            vertexShader: `
                varying float vUv;
                void main() {
                    vUv = uv.x;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
                }
            `,
            fragmentShader: `
                varying float vUv;
                uniform float time;
                void main() {
                    vec3 color1 = vec3(0.8,0.5,1.0);
                    vec3 color2 = vec3(0.6,0.3,0.9);
                    vec3 color3 = vec3(1.0,0.6,0.8);
                    float shift = sin(time + vUv*10.0)*0.5 + 0.5;
                    vec3 color = mix(color1,color2,shift);
                    color = mix(color,color3,1.0 - shift);
                    gl_FragColor = vec4(color,0.7);
                }
            `,
            uniforms: {time: {value: 0}},
            transparent: true,
            blending: THREE.AdditiveBlending
        });

        this.mesh = new THREE.Mesh(geo, this.material);
        this.mesh.position.set(
            (Math.random() - 0.5) * 10,
            15 + Math.random() * 5,
            (Math.random() - 0.5) * 10
        );
        this.mesh.rotation.x = Math.PI / 2;
        this.speed = 0.2 + Math.random() * 0.2;
        this.pulse = Math.random() * Math.PI * 2;
        this.floatSpeed = 0.3 + Math.random() * 0.3;
        this.floatAmplitude = 0.5 + Math.random() * 0.5;
    }

    update(t: number) {
        this.mesh.rotation.z += this.speed * 0.01;
        this.mesh.rotation.x = Math.PI / 2 + Math.sin(t * this.floatSpeed + this.pulse) * 0.1;
        this.mesh.rotation.y = Math.sin(t * this.floatSpeed * 0.5 + this.pulse) * 0.1;
        this.mesh.position.y += Math.sin(t * this.floatSpeed + this.pulse) * 0.01;
        this.material.uniforms.time.value = t;
    }
}

// --- Twinkling Stars ---
class TwinklingStars {
    points: THREE.Points;
    geometry: THREE.BufferGeometry;
    material: THREE.PointsMaterial;

    constructor(starCount = 600) {
        const positions: number[] = [];
        const colors: number[] = [];
        for (let i = 0; i < starCount; i++) {
            positions.push((Math.random() - 0.5) * 100, Math.random() * 50 + 10, (Math.random() - 0.5) * 100);
            const brightness = 0.8 + Math.random() * 0.2;
            colors.push(brightness, brightness, brightness);
        }
        this.geometry = new THREE.BufferGeometry();
        this.geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        this.geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
        this.material = new THREE.PointsMaterial({
            vertexColors: true,
            size: 0.1,
            transparent: true,
            opacity: 0.7,
            depthWrite: false,
            blending: THREE.AdditiveBlending
        });
        this.points = new THREE.Points(this.geometry, this.material);
    }

    update(t: number) {
        const colors = this.geometry.attributes.color.array as Float32Array;
        for (let i = 0; i < colors.length; i += 3) {
            const base = colors[i];
            const twinkle = 0.5 + Math.abs(Math.sin(t * 2 + i)) * 0.5;
            colors[i] = colors[i + 1] = colors[i + 2] = base * twinkle;
        }
        this.geometry.attributes.color.needsUpdate = true;
    }
}

// --- Main setup function ---
export function setupDreamyWorld(scene: THREE.Scene, camera: THREE.PerspectiveCamera, renderer: THREE.WebGLRenderer) {
    // Sky & fog
    scene.fog = new THREE.FogExp2(0x330066, 0.008);
    scene.background = new THREE.Color(0x330066);

    const skyGeo = new THREE.SphereGeometry(100, 32, 32);
    const skyMat = new THREE.ShaderMaterial({
        vertexShader: `
            varying vec3 vPosition;
            void main() { vPosition = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }
        `,
        fragmentShader: `
            varying vec3 vPosition;
            void main() {
                float h = normalize(vPosition).y*0.5+0.5;
                vec3 topColor = vec3(0.6,0.3,0.9);
                vec3 bottomColor = vec3(0.4,0.1,0.6);
                gl_FragColor = vec4(mix(bottomColor,topColor,h),1.0);
            }
        `,
        side: THREE.BackSide
    });
    scene.add(new THREE.Mesh(skyGeo, skyMat));

    // Lights
    scene.add(new THREE.AmbientLight(0xff88ff, 0.8));
    scene.add(new THREE.HemisphereLight(0xff99ff, 0x6600cc, 0.5));
    const point1 = new THREE.PointLight(0xff88ff, 0.7, 50);
    point1.position.set(5, 5, 5);
    scene.add(point1);
    const point2 = new THREE.PointLight(0x9966ff, 0.7, 50);
    point2.position.set(-5, 3, -5);
    scene.add(point2);

    // Stardust particles
    const particleCount = 500;
    const positions: number[] = [];
    const colors: number[] = [];
    const sizes: number[] = [];
    for (let i = 0; i < particleCount; i++) {
        positions.push((Math.random() - 0.5) * 50, Math.random() * 20, (Math.random() - 0.5) * 50);
        const color = new THREE.Color(0.7 + Math.random() * 0.3, 0.4 + Math.random() * 0.3, 0.8 + Math.random() * 0.2);
        colors.push(color.r, color.g, color.b);
        sizes.push(0.08 + Math.random() * 0.12);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    particleGeo.setAttribute('size', new THREE.Float32BufferAttribute(sizes, 1));
    const particleMat = new THREE.PointsMaterial({
        vertexColors: true,
        size: 0.12,
        transparent: true,
        opacity: 0.9,
        depthWrite: false
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Big dream particles
    const bigParticles: BigDreamParticle[] = [];
    for (let i = 0; i < 15; i++) {
        const p = new BigDreamParticle();
        bigParticles.push(p);
        scene.add(p.mesh);
    }

    // Aurora ribbons
    const auroras: AuroraRibbon[] = [];
    for (let i = 0; i < 3; i++) {
        const a = new AuroraRibbon();
        a.points.position.set((Math.random() - 0.5) * 40, 10 + Math.random() * 5, (Math.random() - 0.5) * 40);
        a.points.rotation.y = Math.random() * Math.PI;
        auroras.push(a);
        scene.add(a.points);
    }

    // Aurora rings
    const auroraRings: AuroraRing[] = [];
    for (let i = 0; i < 2; i++) {
        const r = new AuroraRing(6 + Math.random() * 4);
        auroraRings.push(r);
        scene.add(r.mesh);
    }

    // Twinkling stars
    const stars = new TwinklingStars(600);
    scene.add(stars.points);

    // Post-processing
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.7, 0.3, 1.0));
    const vignette = new ShaderPass(VignetteShader);
    vignette.uniforms['offset'].value = 0.3;
    vignette.uniforms['darkness'].value = 0.35;
    composer.addPass(vignette);

    // Animate
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        // Stardust particles
        const pos = particleGeo.attributes.position.array as Float32Array;
        const sizeAttr = particleGeo.attributes.size as THREE.BufferAttribute;
        for (let i = 0; i < pos.length; i += 3) {
            pos[i] += Math.sin(t * 0.3 + i) * 0.002;
            pos[i + 1] += Math.cos(t * 0.5 + i * 0.5) * 0.0015;
            pos[i + 2] += Math.sin(t * 0.2 + i) * 0.002;
            sizeAttr.array[i / 3] = 0.08 + Math.abs(Math.sin(t + i)) * 0.12;
            if (pos[i + 1] > 20) pos[i + 1] = 0;
        }
        particleGeo.attributes.position.needsUpdate = true;
        sizeAttr.needsUpdate = true;

        // Big dream particles
        bigParticles.forEach(p => p.update());

        // Aurora ribbons
        auroras.forEach(a => a.update(t));

        // Aurora rings
        auroraRings.forEach(r => r.update(t));

        // Twinkling stars
        stars.update(t);

        composer.render();
    }

    animate();

    return composer;
}

export function addStatues(scene: THREE.Scene) {
    addGLBToScene(scene, puppet, {scale: 8, position: [80, -5, 0], rotation: [0, Math.PI, 0]});
    addGLBToScene(scene, puppet, {scale: 8, position: [-80, -5, 0], rotation: [0, 0, 0]});
    addGLBToScene(scene, puppet, {scale: 8, position: [0, -5, 80], rotation: [0, Math.PI/2, 0]});
    addGLBToScene(scene, puppet, {scale: 8, position: [0, -5, -80], rotation: [0, -Math.PI/2, 0]});

}