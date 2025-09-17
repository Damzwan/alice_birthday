import * as THREE from 'three';
import {type GameCore, hideLoadingScreen, loadWorld} from "../game.ts";
import d1 from "../assets/avatars/d1.jpg";
import a1 from "../assets/avatars/a1.jpg";
import {addGLBToScene, createInteractiveGLB} from "../glb.ts";
import {createInteractiveImage} from "../interactibleImage.ts";
import {createSimpleHologram} from "../hologramImage.ts";
import {createMainMenuWorld} from "./menu.ts";

// GLBs
import beach from "../assets/sea/beach.glb";
import crab from "../assets/sea/crab.glb";
import pancake from "../assets/sea/pancake.glb";
import statue from "../assets/sea/statue.glb";
import watermelon from "../assets/sea/watermelon.glb";
import rock from "../assets/sea/rock.glb";
import wall from "../assets/sea/wall.glb";
import ladder from "../assets/sea/ladder.glb";

// Images
import b1 from "../assets/sea/b1.jpg";
import b3 from "../assets/sea/b3.jpg";
import b4 from "../assets/sea/b4.jpg";
import b5 from "../assets/sea/b5.jpg";
import b7 from "../assets/sea/b7.jpg";
import b8 from "../assets/sea/b8.jpg";
import b9 from "../assets/sea/b9.jpg";
import b10 from "../assets/sea/b10.jpg";
import b11 from "../assets/sea/b11.jpg";
import b12 from "../assets/sea/b12.jpg";
import b13 from "../assets/sea/b13.jpg";
import b14 from "../assets/sea/b14.jpg";
import b15 from "../assets/sea/b15.jpg";
import b16 from "../assets/sea/b16.jpg";
import b17 from "../assets/sea/b17.jpg";
import b18 from "../assets/sea/b18.jpg";
import b19 from "../assets/sea/b19.jpg";
import b20 from "../assets/sea/b20.jpg";
import b21 from "../assets/sea/b21.jpg";
import b22 from "../assets/sea/b22.jpg";

// Hologram
import pimpa from "../assets/pimp1.webp";
import {playSound, Sound} from "../soundManager.ts";

export async function createSea(core: GameCore) {
    const {scene, camera, dialogue} = core;
    const group = new THREE.Group();

    camera.rotation.set(0, Math.PI / 2, 0);


    // Load static GLBs
    const staticGLBs = [
        addGLBToScene(scene, beach, {position: [0, 0, 0], scale: 60}),
        addGLBToScene(scene, rock, {position: [-45, -5, 0], scale: 10}),
        addGLBToScene(scene, rock, {position: [-45, -5, 5], scale: 10}),
        addGLBToScene(scene, rock, {position: [-45, -5, 10], scale: 10}),
        addGLBToScene(scene, rock, {position: [-45, -5, -5], scale: 10}),
        addGLBToScene(scene, rock, {position: [-45, -5, -10], scale: 10}),
    ];
    const loadedGLBs = await Promise.all(staticGLBs);
    loadedGLBs.forEach(glb => group.add(glb));

    // Interactive GLBs
    const interactiveGLBsConfig = [
        {
            asset: crab, position: [-25, -5, -15], scale: 40,
            onInteract: async () => await dialogue.show(d1, "Questa è una mucca giusto? O era una lumaca? Non si capisce un cazzo...")
        },
        {
            asset: pancake, position: [-10, -5, 5], scale: 40,
            onInteract: async () => {
                await dialogue.show(d1, "Così mi immaginavo che venissero i miei pancakes...")
                await dialogue.show(d1, "Scherzo dai, questi sono cazzo di pancakes americani!")
            }
        },
        {
            asset: watermelon, position: [10, 0, -15], scale: 20,
            onInteract: async () => await dialogue.show(d1, "Un giorno ti scriverò una poesia sui cocomeri...")
        },
        {
            asset: statue, position: [-30, 0, 15], scale: 20,
            onInteract: async () => {
                await dialogue.show(d1, "Pio resterà sempre nelle nostre anime...")
                await dialogue.show(d1, "Non t’agitare Alice dei Maneskin...")
            }
        },
        {
            asset: wall, position: [25, -2, 0], rotation: [0, Math.PI / 2, 0], scale: 5,
            onInteract: async () => {
                await dialogue.show(a1, "È un’IDEA DEL CAZZO")
                await dialogue.show(d1, "Non lo era")
            }
        },
        {
            asset: ladder, position: [24.2, -2, 0], rotation: [0, Math.PI / 2, 0], scale: 0.01,
            onInteract: async () => await dialogue.show(d1, "Arrampicarsi era molto più divertente che usare la scala...")
        },
    ];

    const interactiveGLBs = await Promise.all(interactiveGLBsConfig.map(cfg =>
        createInteractiveGLB(scene, camera, cfg.asset, {
            position: cfg.position,
            rotation: cfg.rotation,
            scale: cfg.scale,
            triggerDistance: 10,
            onInteract: cfg.onInteract
        })
    ));

    // Interactive images
    const imageSources = [
        {
            src: b1,
            position: [1, 3, 8],
            scale: 2,
            onInteract: () => dialogue.show(d1, "Sono riuscito a farti una foto... 📸🤓")
        },
        {
            src: b3,
            position: [-2, 3, 8],
            scale: 2,
            onInteract: () => dialogue.show(d1, "Grazie per avermi fatto scoprire questa canzone classica locale, resterà sempre nel mio cuore")
        },
        {
            src: b4,
            position: [-5, 3, 8],
            scale: 2,
            onInteract: () => dialogue.show(d1, "L’unico cibo che possiamo permetterci")
        },
        {
            src: b5,
            position: [1, 0.5, 7],
            scale: 2,
            onInteract: () => dialogue.show(d1, "Un giorno mi prenderò il tempo di scrollare il tuo mitico profilo Facebook. Eri così figa e artistica una volta. Che cazzo ti è successo?")
        },
        {
            src: b7,
            position: [-2, 0.5, 7],
            scale: 2,
            onInteract: () => dialogue.show(d1, "Così difficile beccare la tua faccia :c")
        },
        {src: b8, position: [-5, 0.5, 7], scale: 2, onInteract: () => dialogue.show(d1, "Una muca?!?!")},
        {
            src: b9, position: [-8, 0.5, 7], scale: 2, onInteract: async () => {
                await dialogue.show(d1, "Mi è piaciuto un botto questo momento. Faceva un po’ freddo")
                await dialogue.show(d1, "È stato anche il momento in cui abbiamo parlato di CAAAAAANNNIIII WEST")
            }
        },
        {
            src: b10,
            position: [-8, 3, 8],
            scale: 2,
            onInteract: () => dialogue.show(d1, "Un posto perfetto per fare la verticale...")
        },
        {
            src: b11,
            position: [0, 10, 0],
            rotation: [Math.PI / 2, 0, -Math.PI / 2],
            scale: 4,
            onInteract: () => dialogue.show(d1, "L’Emiglia Romana è meravigliosa!")
        },
        {
            src: b12,
            position: [0, 10, 5],
            rotation: [Math.PI / 2, 0, -Math.PI / 2],
            scale: 4,
            onInteract: () => dialogue.show(d1, "Qui hai smesso di parlarmi per fare mille foto da Instagram")
        },
        {
            src: b13,
            position: [0, 10, -5],
            rotation: [Math.PI / 2, 0, -Math.PI / 2],
            scale: 4,
            onInteract: async () => {
                await dialogue.show(d1, "Questo momento resterà con me per un po’...")
                dialogue.show(d1, "probabilmente 3 secondi visto che sono un pesce d'oro")
            }
        },
        {
            src: b14,
            position: [-30, 2, 6],
            rotation: [0, Math.PI, 0],
            scale: 10,
            onInteract: () => dialogue.show(d1, "NON T’AGITARE ALICE")
        },
        {
            src: b15,
            position: [-1, 1, -22],
            scale: 5,
            onInteract: async () => {
                await dialogue.show(d1, "Non solo sono artistico, sono pure forte...")
                await dialogue.show(d1, "Vuoi sapere il mio segreto?")
                await dialogue.show(d1, "Polvere magica (svizzera ovviamente)?")
            }
        },
        {
            src: b16,
            position: [-7, 1, -22],
            scale: 5,
            onInteract: () => dialogue.show(d1, "Qui ci siamo distrutti con mille cactus ma ne è valsa la pena...")
        },
        {
            src: b20,
            position: [-13, 1, -22],
            scale: 5,
            onInteract: () => dialogue.show(d1, "I linguariani magari non saranno simpatici ma il panorama era WOWOWOWO")
        },
        {
            src: b21,
            position: [-20, 1, -22],
            scale: 5,
            onInteract: () => dialogue.show(d1, "SEI BELLISSIMA ma anche troppo misteriosa")
        },
        {
            src: b22,
            position: [-20, 1, -22],
            scale: 5,
            onInteract: () => dialogue.show(d1, "CAFFÈ CAFFÈ CAFFÈ CAFFÈ CAFFÈ CAFFÈ")
        },
        {
            src: b17,
            position: [24, 2, -18],
            rotation: [0, Math.PI / 2, 0],
            scale: 5,
            onInteract: () => dialogue.show(d1, "Scalare quel muro ne è valsa la pena vero? 🪜🪜🪜")
        },
        {
            src: b18,
            position: [24, 2, -12],
            rotation: [0, Math.PI / 2, 0],
            scale: 5,
            onInteract: () => dialogue.show(d1, "Peccato che dovevamo andarcene, sarei rimasto qui tutto il giorno. Anche se non avevamo niente con noi, nemmeno l’acqua")
        },
        {
            src: b19,
            position: [24, 2, -6],
            rotation: [0, Math.PI / 2, 0],
            scale: 5,
            onInteract: () => dialogue.show(d1, "Mi piace un sacco lavorare con te :)")
        },
    ];


    const interactiveImages = await Promise.all(imageSources.map(cfg =>
        createInteractiveImage(scene, camera, cfg.src, {
            position: new THREE.Vector3(...cfg.position),
            rotation: cfg.rotation ? new THREE.Euler(...cfg.rotation) : undefined,
            scale: cfg.scale ?? 2,
            onInteract: cfg.onInteract
        })
    ));

    // Hologram
    let triggered = false;
    const {mesh: holoMesh, update: holoUpdate} = await createSimpleHologram(scene, camera, pimpa, {
        position: new THREE.Vector3(-55, 0, 0),
        scale: 15,
        triggerDistance: 10,
        onTrigger: () => {
            if (!triggered) {
                triggered = true;
                loadWorld(createMainMenuWorld);
            }
        }
    });
    group.add(holoMesh);

    // Add all interactive objects
    [...interactiveGLBs, ...interactiveImages].forEach(obj => group.add(obj.mesh));

    setTimeout(async () => {
        hideLoadingScreen();
        playSound("stronger")
        await dialogue.show(d1, "Mi sono davvero goduto queste due mini vacanze con te....");
        await dialogue.show(d1, "Stavo passando uno dei momenti più difficili della mia vita...");
        await dialogue.show(d1, "Avevo paura che non ti sarei piaciuto quando non riesco a fare il figo, quello super intellettuale");
        await dialogue.show(d1, "Ma entrambe le volte dopo mi sono sentito da dio, grazie di cuore per questo");
    }, 5000)


    return {
        group,
        update: () => {
            [...interactiveGLBs, ...interactiveImages].forEach(obj => obj.update());
            holoUpdate();
        },
        speedMultiplier: 2.0,
    };
}
