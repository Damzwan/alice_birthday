import * as THREE from 'three';
import {type GameCore, hideLoadingScreen, loadWorld} from "../game.ts";
import d1 from "../assets/avatars/d1.jpg";
import aa1 from "../assets/avatars/a1.jpg";
import {createSimpleHologram} from "../hologramImage.ts";
import {createMainMenuWorld} from "./menu.ts";


import pimpa from "../assets/pimp1.webp";
import a1 from "../assets/mainmenu/images/a1.jpg";
import a2 from "../assets/mainmenu/images/a2.jpg";
import a3 from "../assets/mainmenu/images/a3.jpg";
import a4 from "../assets/mainmenu/images/a4.jpg";
import a5 from "../assets/mainmenu/images/a5.jpg";
import a6 from "../assets/mainmenu/images/a6.jpg";
import a7 from "../assets/mainmenu/images/a7.jpg";
import d2 from "../assets/mainmenu/images/d2.jpg";
import d3 from "../assets/mainmenu/images/d3.jpg";
import d4 from "../assets/mainmenu/images/d4.jpg";
import d5 from "../assets/mainmenu/images/d5.jpg";
import d6 from "../assets/mainmenu/images/d6.jpg";
import d7 from "../assets/mainmenu/images/d7.jpg";
import d8 from "../assets/mainmenu/images/d8.jpg";
import d9 from "../assets/mainmenu/images/d9.jpg";
import d10 from "../assets/mainmenu/images/d10.jpg";
import d11 from "../assets/mainmenu/images/d11.jpg";
import d12 from "../assets/mainmenu/images/d12.jpg";
import {createPictureWall} from "../pictureWall.ts";

import pizza1 from "../assets/random/p3.jpg";
import pizza2 from "../assets/random/p4.jpg";
import pizza3 from "../assets/random/p5.jpg";
import pizza4 from "../assets/random/p6.jpg";
import pizza5 from "../assets/random/p7.jpg";
import {createPizzaWall} from "../pizzaWall.ts";

import p1 from "../assets/random/p1.jpg";
import p2 from "../assets/random/p2.jpg";
import p8 from "../assets/random/p8.jpg";
import p9 from "../assets/random/p9.jpg";
import p10 from "../assets/random/p10.jpg";
import p11 from "../assets/random/p11.jpg";
import cat1 from "../assets/random/cat1.jpg";
import cat2 from "../assets/random/cat2.jpg";
import {createPlasticMeltShowcase} from "../plasticMelt.ts";
import {createInteractiveImage} from "../interactibleImage.ts";

import v1 from "../assets/random/v1.mp4";
import v2 from "../assets/random/v2.mp4";
import v3 from "../assets/random/v3.mp4";
import v4 from "../assets/random/v4.mp4";
import v5 from "../assets/random/v5.mp4";

import {createInteractiveVideo} from "../video.ts";
import {playSound, Sound} from "../soundManager.ts";


export async function createRandom(core: GameCore) {
    const {scene, camera, dialogue} = core;
    const group = new THREE.Group();

    // Interactive containers
    const interactives: { mesh: THREE.Object3D; update: () => void }[] = [];

    camera.rotation.set(0, 0, 0);


    // ---- HOLOGRAM ----
    let triggered = false;
    const {mesh: holoMesh, update: holoUpdate} = await createSimpleHologram(scene, camera, pimpa, {
        position: new THREE.Vector3(0, 2, -18),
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

    // 1️⃣ Ground
    const material = new THREE.MeshStandardMaterial({color: 0xCCCCCC});
    const ground = new THREE.Mesh(
        new THREE.CircleGeometry(15, 32),
        material
    )
    ground.rotation.x = -Math.PI / 2
    group.add(ground);

    // 2️⃣ Picture Wall
    const damianPics = [a1, a2, a3, a4, a5, a6, a7]
    const alicePics = [d1, d2, d3, d4, d5, d6, d7, d8, d9, d10, d11, d12]


    group.add(createPictureWall(scene, damianPics, alicePics, {
        imageSize: 1.1,
        spacing: 0.2,
        startPosition: new THREE.Vector3(0, 4, -14),
        sectionSpacing: 6
    }))

    group.add(createPizzaWall(scene, [pizza1, pizza2, pizza3, pizza4, pizza5], {
        imageSize: 3,
        spacing: 0.2,
        rotation: new THREE.Euler(0, -Math.PI, 0),
        startPosition: new THREE.Vector3(0, 4, 14),
    }))

    group.add(createPlasticMeltShowcase(scene, [p1, p2], {
        imageSize: 3,
        spacing: 0.2,
        rotation: new THREE.Euler(0, -Math.PI / 2, 0),
        startPosition: new THREE.Vector3(14, 2, 0),
    }))

    const imageSources = [
        {
            src: p8,
            position: [-14, 2, -4],
            rotation: new THREE.Euler(0, -Math.PI / 2, 0),
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Non ho proprio idea perché mi hai mandato sta roba... sei così RAANDOMMMMMMM")
        },
        {
            src: p9,
            position: [-14, 2, 0],
            rotation: new THREE.Euler(0, -Math.PI / 2, 0),
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Mi mancano già le birre belghe hehehhe")
        },
        {
            src: p10,
            position: [-14, 2, 4],
            rotation: new THREE.Euler(0, -Math.PI / 2, 0),
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Stavo criticando sta idea durante la call, ma in realtà ero incredibilmente geloso 🍣")
        },
        {
            src: p11,
            position: [-14, 2, 8],
            rotation: new THREE.Euler(0, -Math.PI / 2, 0),
            scale: 3,
            onInteract: async () => await dialogue.show(d1, "Il tuo braccio sembrava completamente fottuto qui, molto attraente...")
        },
        {
            src: cat1,
            position: [0, 4, 0],
            rotation: new THREE.Euler(Math.PI / 2, 0, 0),
            scale: 3,
            onInteract: async () => await dialogue.show(aa1, "Allora anche questo potrebbe essere una descrizione piuttosto accurata di come ti senti ora")
        },
        {
            src: cat2,
            position: [4, 4, 0],
            rotation: new THREE.Euler(Math.PI / 2, 0, 0),
            scale: 3,
            onInteract: async () => await dialogue.show(aa1, "la tua faccia turbata allo 0% quando provo a disturbarti / picchiarti")
        },
    ];


    const imageInteractives = await Promise.all(
        imageSources.map(cfg => createInteractiveImage(scene, camera, cfg.src, {
            position: new THREE.Vector3(...cfg.position),
            rotation: cfg.rotation,
            scale: cfg.scale,
            onInteract: cfg.onInteract
        }))
    );
    interactives.push(...imageInteractives);

    const videoSources = [
        {
            src: v1, position: [-12, 2, -12], onInteract: async () => {
                await dialogue.show(d1, "Mi è piaciuto un botto quando me l’hai mandato!!")
                await dialogue.show(d1, "Non per 2 secondi, 10 secondi né 20")
                await dialogue.show(d1, "2 MINUTI, sei pazza Alice")
            }
        },
        {
            src: v2,
            position: [12, 2, 12],
            onInteract: async () => await dialogue.show(d1, "Sto ancora aspettando che saltiamo insieme...")
        },
        {
            src: v3,
            position: [12, 2, -12],
            onInteract: async () => await dialogue.show(d1, "Non ho proprio idea del perché me l’hai mandato...!")
        },
        {
            src: v4,
            position: [12, 2, -6],
            onInteract: async () => await dialogue.show(d1, "SI CAZZO FRATELLO MILANO CENTRALE!")
        },
        {
            src: v5,
            position: [-11, 2, 11],
            onInteract: async () => await dialogue.show(d1, "10/10, mi piace un sacco questo")
        },
    ];


    const videoInteractives = await Promise.all(
        videoSources.map(v => {
            const res = createInteractiveVideo(scene, camera, v.src, {
                position: new THREE.Vector3(...v.position),
                onInteract: v.onInteract
            })
            res.mesh.lookAt(new THREE.Vector3(0, 2, 0));
            return res
        })
    );
    interactives.push(...videoInteractives);

    // Add all interactive meshes to the group
    interactives.forEach(obj => group.add(obj.mesh));

    // ---- SHOW DIALOGUE AFTER EVERYTHING LOADED ----
    setTimeout(async () => {
        hideLoadingScreen();
        playSound("afro")
        await dialogue.show(d1, "HERE YOU FIND RANDOM STUFF. SO RANDOM HAHAHAH");
    }, 5000)


    return {
        group,
        update: () => {
            interactives.forEach(obj => obj.update());
            holoUpdate();
        }
    };
}


