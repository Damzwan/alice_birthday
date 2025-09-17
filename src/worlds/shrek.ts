import * as THREE from 'three'
import {type GameCore, hideLoadingScreen, loadWorld} from "../game.ts";
import d1 from "../assets/avatars/d1.jpg"
import {addGLBToScene, createInteractiveGLB} from "../glb.ts";
import {createInteractiveImage} from "../interactibleImage.ts";
import {createInteractiveVideo} from "../video.ts";
import {createSimpleHologram} from "../hologramImage.ts";
import {createMainMenuWorld} from "./menu.ts";

import shrek from "../assets/shrek/shrek.glb";
import grass from "../assets/shrek/grass.glb";
import tent from "../assets/shrek/tent.glb";
import pimpa from "../assets/pimp1.webp";

import sv1 from "../assets/shrek/sv1.mp4";
import sv2 from "../assets/shrek/sv2.mp4";
import sv3 from "../assets/shrek/sv3.mp4";
import sv4 from "../assets/shrek/sv4.mp4";

import s2 from "../assets/shrek/s2.jpg";
import s3 from "../assets/shrek/s3.jpg";
import s4 from "../assets/shrek/s4.jpg";
import s5 from "../assets/shrek/s5.jpg";
import s6 from "../assets/shrek/s6.jpg";
import s7 from "../assets/shrek/s7.jpg";
import s8 from "../assets/shrek/s8.jpg";
import s9 from "../assets/shrek/s9.jpg";
import s10 from "../assets/shrek/s10.jpg";
import s11 from "../assets/shrek/s11.jpg";
import s12 from "../assets/shrek/s12.jpg";
import s13 from "../assets/shrek/s13.jpg";
import s14 from "../assets/shrek/s14.jpg";
import s15 from "../assets/shrek/s15.jpg";
import s16 from "../assets/shrek/s16.jpg";
import s17 from "../assets/shrek/s17.jpg";
import s18 from "../assets/shrek/s18.jpg";
import s19 from "../assets/shrek/s19.jpg";
import s22 from "../assets/shrek/s22.jpg";
import {playSound, Sound} from "../soundManager.ts";

export async function createShrek(core: GameCore) {
    const {scene, camera, dialogue} = core;
    const group = new THREE.Group();
    const interactives: any[] = [];

    camera.rotation.set(0, -Math.PI / 2, 0);

    // Museum path
    group.add(createMuseumPath());
    scene.add(group);


    // GLBs
    const [shrekGLB, tent1, tent2] = await Promise.all([
        createInteractiveGLB(scene, camera, shrek, {
            scale: 0.25,
            position: [6, 0, 0],
            rotation: [0, -Math.PI / 2, 0],
            onInteract: async () => await dialogue.show(d1, "Ti ho trovato!!!")
        }),
        createInteractiveGLB(scene, camera, tent, {
            scale: 5,
            position: [15, 0, 0],
            rotation: [0, -Math.PI / 2, 0],
            onInteract: async () => await dialogue.show(d1, "All’inizio in realtà hai aiutato con la tenda...")
        }),
        createInteractiveGLB(scene, camera, tent, {
            scale: 5,
            position: [30, 0, 0],
            rotation: [0, -Math.PI / 2, 0],
            onInteract: async () => await dialogue.show(d1, "Poi ti sei fatta pigra...")
        }),
    ]);

    interactives.push(shrekGLB, tent1, tent2);

    // Grass
    const grassPositions = [5, 15, 25, 35];
    for (const x of grassPositions) {
        const g = await addGLBToScene(scene, grass, {position: [x, 0, 0]});
        group.add(g);
    }

    // Images
    const imageSources = [
        {
            src: s2, position: [1, 2, -5], scale: 3, onInteract: async () => {
                await dialogue.show(d1, "Che gentiluomo che sei...")
                await dialogue.show(d1, "Aiutare una principessa come me con il mio zaino pesante")
                await dialogue.show(d1, "Comunque...")
                await dialogue.show(d1, "Mi ricordo che mi hai colpito con il mio stesso zaino")
            }
        },
        {
            src: s3,
            position: [5, 2, -5],
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Volevo davvero mangiare qualcosa qui...")
        },
        {
            src: s4, position: [1, 2, 5], scale: 3, onInteract: async () => {
                await dialogue.show(d1, "Ferrara era meravigliosa, vero?!")
                await dialogue.show(d1, "Ah comunque abbiamo solo dormito in una piazza a caso")
            }
        },
        {
            src: s5,
            position: [5, 2, 5],
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Mi ho trovato... Il tuo schiavo...")
        },
        {
            src: s6,
            position: [5, 2, -2],
            scale: 2,
            rotation: new THREE.Euler(0, Math.PI / 2, 0),
            onInteract: async () => {
                await dialogue.show(d1, "Mi è piaciuto davvero questo momento")
                await dialogue.show(d1, "Come abbiamo parlato dei ricordi del passato... poi un po' di sonno")
                await dialogue.show(d1, "All’inizio non ero a mio agio ma mi hai fatto dormire su di te...")
            }
        },
        {
            src: s7,
            position: [5, 2, 2],
            scale: 2,
            rotation: new THREE.Euler(0, Math.PI / 2, 0),
            onInteract: async () => await dialogue.show(d1, "Mi ricordo che dovevo ordinare tutto e portarlo. Tutto qui...")
        },
        {
            src: s8,
            position: [9, 2, -5],
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Mi chiedo quante persone hanno visto i nostri bei disegni. Ovviamente il mio è migliore")
        },
        {
            src: s9,
            position: [9, 2, 5],
            scale: 2,
            onInteract: async () => await dialogue.show(d1, "Sembravi un po’ infastidita cercando di capire il sistema degli autobus di Padova haha")
        },
        {
            src: s10,
            position: [13, 2, 2],
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Sono contento che non te ne sei dimenticata...")
        },
        {
            src: s11,
            position: [17, 2, 2],
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Quando eri ancora desiderosa di aiutarmi...")
        },
        {
            src: s12,
            position: [13, 2, -2],
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Mi sembrava così carino che aiutassi senza lamentarti anche se tutti i zanzare ti stavano massacrando")
        },
        {
            src: s13,
            position: [17, 2, -2],
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Voglio davvero tornarci....")
        },
        {
            src: s14,
            position: [23, 2, -4],
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Monumento ufficiale di Padova... Non abbiamo visto altri monumenti...")
        },
        {
            src: s15,
            position: [23, 2, 4],
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Penso che magari mi hanno messo in blacklist per aver ordinato così tanto...")
        },
        {
            src: s16,
            position: [27, 2, 2],
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Dovevi fare una foto di questo...")
        },
        {src: s17, position: [31, 2, 2], scale: 3, onInteract: async () => await dialogue.show(d1, "E l’hai fatta...")},
        {
            src: s18,
            position: [27, 2, -2],
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Mi piace davvero che a momenti random, quando siamo in posti belli, ti fermi, lasci tutto e ti metti a guardare davanti a te")
        },
        {
            src: s19,
            position: [31, 2, -2],
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Sembri voler ammazzare qualcuno (speriamo non me).")
        },
        {
            src: s22,
            position: [37, 2, -2],
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Mi piace davvero che a momenti random, quando siamo in posti belli, ti fermi, lasci tutto e ti metti a guardare davanti a te")
        },
    ];


    const images = await Promise.all(imageSources.map(cfg => createInteractiveImage(scene, camera, cfg.src, {
        position: new THREE.Vector3(...cfg.position),
        scale: cfg.scale,
        rotation: cfg.rotation,
        onInteract: cfg.onInteract
    })));

    images.forEach(img => {
        group.add(img.mesh);
        interactives.push(img);
    });

    // Videos
    const videoSources = [
        {
            src: sv1,
            position: [10, 2, 0],
            rotation: new THREE.Euler(0, Math.PI / 2, 0),
            text: "A un certo punto abbiamo iniziato a baciarci, ma ho visto una guardia dietro di noi incredibilmente delusa che non stavamo guardando SHREK il musical..."
        },
        {
            src: sv2,
            position: [20, 2, 0],
            rotation: new THREE.Euler(0, Math.PI / 2, 0),
            text: "Geniale, grazie Padova per quello che fai"
        },
        {
            src: sv3,
            position: [37, 2, 4],
            text: "Grazie al fantastico sistema Trenitalia, abbiamo avuto un po’ di emozioni durante la giornata"
        },
        {
            src: sv4,
            position: [43, 2, 4],
            text: "Tu dicevi: MA PERCHEEEEEEE. Come sempre :D"
        },
    ];


    const videos = await Promise.all(videoSources.map(cfg =>
        createInteractiveVideo(scene, camera, cfg.src, {
            position: new THREE.Vector3(...cfg.position),
            rotation: cfg.rotation,
            onInteract: async () => await dialogue.show(d1, cfg.text)
        })
    ));


    videos.forEach(v => {
        group.add(v.mesh);
        interactives.push(v);
    });

    interactives.forEach(v => group.add(v.mesh));

    // Hologram to return to main menu
    let triggered = false;
    const {mesh: hologramMesh, update: hologramUpdate} = await createSimpleHologram(scene, camera, pimpa, {
        position: new THREE.Vector3(45, 2, 0),
        scale: 2,
        triggerDistance: 2,
        onTrigger: () => {
            if (!triggered) {
                triggered = true;
                loadWorld(createMainMenuWorld);
            }
        }
    });
    group.add(hologramMesh);

    setTimeout(async () => {
        hideLoadingScreen();
        playSound("shrek")
        await dialogue.show(d1, "Questa vacanza è stata incredibilmente random 🤪...");
        await dialogue.show(d1, "È stato un po’ rischioso visto che avevo pianificato solo metà, non avevamo nemmeno un alloggio");
        await dialogue.show(d1, "Sono felice che tu abbia partecipato, è stato incredibilmente divertente");
    }, 5000)


    return {
        group,
        update: () => {
            interactives.forEach(i => i.update());
            hologramUpdate();
        }
    }
}

// 1️⃣ Museum path
function createMuseumPath(width = 10): THREE.Mesh {
    const centerPoints: THREE.Vector2[] = [
        new THREE.Vector2(0, 0),
        new THREE.Vector2(6, 2),
        new THREE.Vector2(12, -3),
        new THREE.Vector2(18, -1),
        new THREE.Vector2(24, 4),
        new THREE.Vector2(30, 0),
        new THREE.Vector2(36, -2),
        new THREE.Vector2(52, -1)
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
    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = 0.01;
    return mesh;
}
