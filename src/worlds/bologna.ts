import * as THREE from 'three';
import {type GameCore, hideLoadingScreen, loadWorld} from "../game.ts";
import d1 from "../assets/avatars/d1.jpg";
import {createInteractiveImage} from "../interactibleImage.ts";
import {createInteractiveGLB} from "../glb.ts";
import {createInteractiveVideo} from "../video.ts";
import {createSimpleHologram} from "../hologramImage.ts";
import {createMainMenuWorld} from "./menu.ts";

// GLBs
import unicorn from "../assets/bologna/unicorn.glb";
import salad from "../assets/bologna/salad.glb";
import bed from "../assets/bologna/bed.glb";

// Images
import b1 from "../assets/bologna/b1.jpg";
import b2 from "../assets/bologna/b2.jpg";
import b4 from "../assets/bologna/b4.jpg";
import b5 from "../assets/bologna/b5.jpg";
import b6 from "../assets/bologna/b6.jpg";
import b7 from "../assets/bologna/b7.jpg";
import b8 from "../assets/bologna/b8.jpg";
import b9 from "../assets/bologna/b9.jpg";
import b10 from "../assets/bologna/b10.jpg";
import b11 from "../assets/bologna/b11.jpg";
import b12 from "../assets/bologna/b12.jpg";
import b13 from "../assets/bologna/b13.jpg";

// Videos
import bv1 from "../assets/bologna/bv2.mp4";
import bv2 from "../assets/bologna/bv3.mp4";
import bv3 from "../assets/bologna/bv4.mp4";
import bv4 from "../assets/bologna/bv5.mp4";
import bv5 from "../assets/bologna/bv6.mp4";
import bv6 from "../assets/bologna/bv7.mp4";
import bv7 from "../assets/bologna/bv7.mp4";

// Hologram
import pimpa from "../assets/pimp1.webp";
import {playSound, Sound} from "../soundManager.ts";

export async function createBologna(core: GameCore) {
    const {scene, camera, dialogue} = core;
    const group = new THREE.Group();
    camera.rotation.set(0, -Math.PI / 2, 0);

    // Museum path
    const path = createMuseumPath();
    group.add(path);

    // Interactive containers
    const interactives: { mesh: THREE.Object3D; update: () => void }[] = [];

    // ---- IMAGE SOURCES ----
    const imageSources = [
        {
            src: b1, position: [6, 2, -5], scale: 3,
            onInteract: async () => {
                await dialogue.show(d1, "Mi ricordo quando piangevi per Pimpa, non me lo sarei mai aspettato dalla principessa della strada...");
                await dialogue.show(d1, "Mi piaceva un botto anche il tuo outfit qui :)");
            }
        },
        {
            src: b2,
            position: [3, 2, 5],
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Il miglior evento di BOLOGNA, l’ho già detto a tutti nel mio giro stretto. Quasi famoso quanto i tuoi barbecue!")
        },
        {
            src: b4,
            position: [7, 2, 5],
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Per una volta ci siamo fatti un selfie decente (evento raro)")
        },
        {
            src: b5,
            position: [11, 2, 5],
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Sei carina carina carina")
        },
        {
            src: b6,
            position: [19, 2, 5],
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Questa è stata la mia cena al ritorno, BUENO BUENO")
        },
        {
            src: b7,
            position: [23, 2, 5],
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Qui ti stavo aspettando, mentre eri in ritardo...")
        },
        {
            src: b8,
            position: [27, 2, 5],
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Il primo piatto che ti ho cucinato, preparati a mangiarne altri...")
        },
        {src: b9, position: [32, 2, 5], scale: 3, onInteract: async () => await dialogue.show(d1, "Ti ho beccata!")},
        {
            src: b10, position: [36, 2, 5], scale: 3, onInteract: async () => {
                await dialogue.show(d1, "Quella è stata una serata davvero divertente. Probabilmente ho dimenticato metà delle verità che mi hai detto quella sera");
                await dialogue.show(d1, "E pure le mie 🐠");
            }
        },
        {
            src: b11, position: [40, 2, 5], scale: 3, onInteract: async () => {
                await dialogue.show(d1, "Questa non è Bologna, ma ero stra felice che sei saltata sul bancone");
                await dialogue.show(d1, "Dovremmo arrampicarci su più COSE");
            }
        },
        {
            src: b12,
            position: [44, 2, 3],
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Se solo ci fosse il duono a Bologna...")
        },
        {
            src: b13, position: [48, 2, 4], scale: 3, onInteract: async () => {
                await dialogue.show(d1, "Ero davvero contento di partecipare alla tua difesa e che sia riuscito a distrarti in un momento così importante della tua vita");
                await dialogue.show(d1, "ERA TOPPP");
            }
        },
    ];


    const imageInteractives = await Promise.all(
        imageSources.map(cfg => createInteractiveImage(scene, camera, cfg.src, {
            position: new THREE.Vector3(...cfg.position),
            scale: cfg.scale,
            onInteract: cfg.onInteract
        }))
    );
    interactives.push(...imageInteractives);

// ---- VIDEO SOURCES ----
    const videoSources = [
        {
            src: bv1,
            position: [2, 2, -5],
            onInteract: async () => await dialogue.show(d1, "Molestare gli umani non ti basta, devi pure rompere i coglioni ai ricci o a qualsiasi cosa viva...!")
        },
        {
            src: bv2,
            position: [11, 2, -5],
            onInteract: async () => await dialogue.show(d1, "Qui ti stavi stressando su dove portarmi... Sto ancora aspettando il tour :))")
        },
        {
            src: bv3,
            position: [17, 2, -5],
            onInteract: async () => await dialogue.show(d1, "A Bologna succedono mille cose fighe, altro che la Zurigo addormentata :c")
        },
        {src: bv4, position: [23, 2, -5], onInteract: async () => await dialogue.show(d1, "MA PERCHEEEEE 🤣🤣🤣🤣🤣!")},
        {
            src: bv5,
            position: [29, 2, -5],
            onInteract: async () => await dialogue.show(d1, "Sto ancora aspettando di farti ballare qui...")
        },
        {
            src: bv6,
            position: [35, 2, -5],
            onInteract: async () => await dialogue.show(d1, "Hai visto la mia capacità polmonare? In realtà è tra le migliori al mondo!")
        },
        {
            src: bv7,
            position: [41, 2, -5],
            onInteract: async () => await dialogue.show(d1, "Sul serio! Livello Guinness World Record!")
        },
    ];


    const videoInteractives = await Promise.all(
        videoSources.map(v => createInteractiveVideo(scene, camera, v.src, {
            position: new THREE.Vector3(...v.position),
            onInteract: v.onInteract
        }))
    );
    interactives.push(...videoInteractives);

    // ---- GLB OBJECTS ----
    const glbConfigs = [
        {
            asset: unicorn,
            position: [15, 0, 7],
            rotation: [0, -Math.PI / 2, 0],
            scale: 0.25,
            triggerDistance: 5,
            onInteract: async () => await dialogue.show(d1, "Unicorn!")
        },
        {
            asset: salad,
            position: [10, 0, 0],
            rotation: [0, -Math.PI / 2, 0],
            scale: 0.03,
            triggerDistance: 4,
            onInteract: async () => await dialogue.show(d1, "Salad!")
        },
        {
            asset: bed,
            position: [30, 0, 0],
            rotation: [0, -Math.PI / 2, 0],
            scale: 0.005,
            triggerDistance: 4,
            onInteract: async () => await dialogue.show(d1, "Bed!")
        },
        {
            asset: bed,
            position: [30, 0, 1.6],
            rotation: [0, -Math.PI / 2, 0],
            scale: 0.005,
            triggerDistance: 4,
            onInteract: async () => await dialogue.show(d1, "Bed 2!")
        },
    ];

    const glbInteractives = await Promise.all(
        glbConfigs.map(cfg => createInteractiveGLB(scene, camera, cfg.asset, {
            position: cfg.position,
            rotation: cfg.rotation,
            scale: cfg.scale,
            triggerDistance: cfg.triggerDistance,
            onInteract: cfg.onInteract
        }))
    );
    interactives.push(...glbInteractives);

    // ---- HOLOGRAM ----
    let triggered = false;
    const {mesh: holoMesh, update: holoUpdate} = await createSimpleHologram(scene, camera, pimpa, {
        position: new THREE.Vector3(52, 2, 0),
        scale: 2,
        triggerDistance: 2,
        onTrigger: () => {
            if (!triggered) {
                triggered = true;
                loadWorld(createMainMenuWorld);
            }
        }
    });
    group.add(holoMesh);

    // Add all interactive meshes to the group
    interactives.forEach(obj => group.add(obj.mesh));

    // ---- SHOW DIALOGUE AFTER EVERYTHING LOADED ----
    setTimeout(async () => {
        hideLoadingScreen();
        playSound("caruso")
        await dialogue.show(d1, "PORTICI e CAFFÈ, questo è Bologna per me...");
        await dialogue.show(d1, "Spero che anche tu ti senta a casa con questa insalata e unicorno...");
        await dialogue.show(d1, "Non avrei mai pensato di venire così in fretta a trovarti");
        await dialogue.show(d1, "Sapevo che sarebbe successo un giorno...");
        await dialogue.show(d1, "Ma è stata la miglior decisione che ho preso quest’anno 🎃");
    }, 5000)


    return {
        group,
        update: () => {
            interactives.forEach(obj => obj.update());
            holoUpdate();
        }
    };
}

// ---- Museum Path Helper ----
function createMuseumPath(width = 10): THREE.Mesh {
    const centerPoints: THREE.Vector2[] = [
        new THREE.Vector2(0, 0),
        new THREE.Vector2(6, 2),
        new THREE.Vector2(12, -3),
        new THREE.Vector2(18, -1),
        new THREE.Vector2(24, 4),
        new THREE.Vector2(30, 0),
        new THREE.Vector2(36, -2),
        new THREE.Vector2(52, -1),
    ];

    const leftSide: THREE.Vector2[] = [];
    const rightSide: THREE.Vector2[] = [];

    for (let i = 0; i < centerPoints.length; i++) {
        const p = centerPoints[i];
        const next = centerPoints[i + 1] || centerPoints[i];
        const dir = new THREE.Vector2(next.x - p.x, next.y - p.y).normalize();
        const perp = new THREE.Vector2(-dir.y, dir.x);
        leftSide.push(new THREE.Vector2(p.x + perp.x * width / 2, p.y + perp.y * width / 2));
        rightSide.push(new THREE.Vector2(p.x - perp.x * width / 2, p.y - perp.y * width / 2));
    }

    const shape = new THREE.Shape([...leftSide, ...rightSide.reverse()]);
    const geometry = new THREE.ExtrudeGeometry(shape, {depth: 0.1, bevelEnabled: false});
    const material = new THREE.MeshStandardMaterial({color: 0xCCCCCC});
    const pathMesh = new THREE.Mesh(geometry, material);
    pathMesh.rotation.x = -Math.PI / 2;
    pathMesh.position.y = 0.01;
    return pathMesh;
}
