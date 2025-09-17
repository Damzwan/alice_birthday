import * as THREE from 'three';
import {type GameCore, hideLoadingScreen, loadWorld} from "../game.ts";
import d1 from "../assets/avatars/d1.jpg";
import {addGLBToScene} from "../glb.ts";
import mountain from "../assets/zurich/mountain.glb";

import {createInteractiveImage} from "../interactibleImage.ts";
import {createInteractiveVideo} from "../video.ts";

// 📸 Import images
import p1 from "../assets/zurich/p1.jpg";
import p2 from "../assets/zurich/p2.jpg";
import p3 from "../assets/zurich/p3.jpg";
import p4 from "../assets/zurich/p4.jpg";
import p5 from "../assets/zurich/p5.jpg";
import p6 from "../assets/zurich/p6.jpg";
import p7 from "../assets/zurich/p7.jpg";
import p8 from "../assets/zurich/p8.jpg";
import p9 from "../assets/zurich/p9.jpg";
import p10 from "../assets/zurich/p10.jpg";
import p11 from "../assets/zurich/p11.jpg";
import p12 from "../assets/zurich/p12.jpg";
import p13 from "../assets/zurich/p13.jpg";
import p14 from "../assets/zurich/p14.jpg";
import p15 from "../assets/zurich/p15.jpg";
import p16 from "../assets/zurich/p16.jpg";
import p17 from "../assets/zurich/p17.jpg";
import p18 from "../assets/zurich/p18.jpg";
import p19 from "../assets/zurich/p19.jpg";
import p20 from "../assets/zurich/p20.jpg";
import p21 from "../assets/zurich/p21.jpg";
import p22 from "../assets/zurich/p22.jpg";
import p23 from "../assets/zurich/p23.jpg";
import p24 from "../assets/zurich/p24.jpg";
import p25 from "../assets/zurich/p25.jpg";
import p26 from "../assets/zurich/p26.jpg";
import p27 from "../assets/zurich/p27.jpg";
import p28 from "../assets/zurich/p28.jpg";
import p29 from "../assets/zurich/p29.jpg";
import p30 from "../assets/zurich/p30.jpg";
import p31 from "../assets/zurich/p31.jpg";
import p32 from "../assets/zurich/p32.jpg";
import p33 from "../assets/zurich/p33.jpg";
import p34 from "../assets/zurich/p34.jpg";
import p35 from "../assets/zurich/p35.jpg";
import p36 from "../assets/zurich/p36.jpg";
import p37 from "../assets/zurich/p37.jpg";
import p38 from "../assets/zurich/p38.jpg";
import p39 from "../assets/zurich/p39.jpg";
import p40 from "../assets/zurich/p40.jpg";
import p41 from "../assets/zurich/p41.jpg";

// 🎥 Import videos
import v1 from "../assets/zurich/v1.mp4";
import v2 from "../assets/zurich/v2.mp4";
import v3 from "../assets/zurich/v3.mp4";
import v4 from "../assets/zurich/v4.mp4";
import v5 from "../assets/zurich/v5.mp4";
import v6 from "../assets/zurich/v6.mp4";
import v7 from "../assets/zurich/v7.mp4";
import v8 from "../assets/zurich/v8.mp4";
import v9 from "../assets/zurich/v9.mp4";
import v10 from "../assets/zurich/v10.mp4";
import v11 from "../assets/zurich/v11.mp4";
import v12 from "../assets/zurich/v12.mp4";
import v13 from "../assets/zurich/v13.mp4";
import {createSimpleHologram} from "../hologramImage.ts";
import pimpa from "../assets/pimp1.webp";
import {createMainMenuWorld} from "./menu.ts";
import {playSound, Sound} from "../soundManager.ts";

// 🔀 Helper: shuffle array
function shuffle<T>(array: T[]): T[] {
    return array
        .map(value => ({value, sort: Math.random()}))
        .sort((a, b) => a.sort - b.sort)
        .map(({value}) => value);
}

// ✅ Create Zurich world
export async function createZurich(core: GameCore) {
    const {scene, camera, dialogue} = core;
    const group = new THREE.Group();
    const tornadoGroup = new THREE.Group();

    camera.rotation.set(0, Math.PI / 2, 0);

    // All assets with unique triggers
    const assets: { type: "image" | "video"; src: string; trigger: () => Promise<void> }[] = [
        {
            type: "image",
            src: p1,
            trigger: async () => await dialogue.show(d1, "È stato così soddisfacente arrivare a questo punto. Era praticamente l’unica volta che portavo con me la macchina fotografica")
        },
        {
            type: "image",
            src: p2,
            trigger: async () => await dialogue.show(d1, "Stavi per arrivare a Zurigo e volevo proprio farti provare questa roba")
        },
        {
            type: "image",
            src: p3,
            trigger: async () => await dialogue.show(d1, "Geniale idea svizzera mettere le caramelle dentro un calippo.")
        },
        {
            type: "image",
            src: p4,
            trigger: async () => await dialogue.show(d1, "Il tuo tatuaggio era davvero stupendo, forse dovrebbe diventare permanente.")
        },
        {
            type: "image",
            src: p5,
            trigger: async () => await dialogue.show(d1, "Te l’avevo detto che conoscevo un posto...")
        },
        {
            type: "image",
            src: p6,
            trigger: async () => await dialogue.show(d1, "Avrei voluto che restassi più tempo numero 7... È stato meraviglioso averti sottomessa.")
        },
        {
            type: "image",
            src: p7,
            trigger: async () => await dialogue.show(d1, "Questo festival del cinema è stato speciale per me. Divertente anche come una signora ti odiasse per il fumo")
        },
        {type: "image", src: p8, trigger: async () => await dialogue.show(d1, "Ancora mancante...")},
        {
            type: "image",
            src: p9,
            trigger: async () => await dialogue.show(d1, "In qualche modo ho vinto questo. Così ARTISTICO che sono")
        },
        {
            type: "image",
            src: p10,
            trigger: async () => await dialogue.show(d1, "Il tuo è brutto, che sarebbe dovuto essere?")
        },
        {type: "image", src: p11, trigger: async () => await dialogue.show(d1, "Hai disegnato un topo... un TOPO")},
        {
            type: "image",
            src: p12,
            trigger: async () => await dialogue.show(d1, "Avevi una cotta per Luca... Non mentirmi")
        },
        {
            type: "image",
            src: p13,
            trigger: async () => await dialogue.show(d1, "Smetterai di fumare solo quando sarai morta eh")
        },
        {type: "image", src: p14, trigger: async () => await dialogue.show(d1, "Ho vinto questo duello, miglior foto")},
        {
            type: "image",
            src: p15,
            trigger: async () => await dialogue.show(d1, "In qualche modo questo è diventato il nostro posto fisso quei giorni...")
        },
        {type: "image", src: p16, trigger: async () => await dialogue.show(d1, "Eri incredibilmente gelosa")},
        {
            type: "image",
            src: p17,
            trigger: async () => await dialogue.show(d1, "Ho fatto le mie ricerche per impressionarti. Possiedo davvero quel cinema estivo")
        },
        {
            type: "image",
            src: p18,
            trigger: async () => await dialogue.show(d1, "Ho fatto le mie ricerche per impressionarti. Possiedo davvero quel cinema estivo")
        },
        {type: "image", src: p19, trigger: async () => await dialogue.show(d1, "Qui hai cercato di copiarmi...")},
        {
            type: "image",
            src: p20,
            trigger: async () => await dialogue.show(d1, "Sono davvero felice che mi hai dato il permesso di fare un selfie")
        },
        {type: "image", src: p21, trigger: async () => await dialogue.show(d1, "FELICE FELICE FELICE")},
        {
            type: "image",
            src: p22,
            trigger: async () => await dialogue.show(d1, "Hahah ti ho fregata qui, sono così furbo... TEEEHEE")
        },
        {type: "image", src: p23, trigger: async () => await dialogue.show(d1, "Ti ho perso qui per un’ora")},
        {type: "image", src: p24, trigger: async () => await dialogue.show(d1, "Ti ho perso qui per un’ora")},
        {
            type: "image",
            src: p25,
            trigger: async () => await dialogue.show(d1, "La pedicure gratis è stata la parte migliore. Non era mica freddo, giusto?")
        },
        {
            type: "image",
            src: p26,
            trigger: async () => await dialogue.show(d1, "Sai... Mi piaceva davvero questo outfit")
        },
        {
            type: "image",
            src: p27,
            trigger: async () => await dialogue.show(d1, "Quando ancora pensavamo che questa camminata fosse divertente...")
        },
        {type: "image", src: p28, trigger: async () => await dialogue.show(d1, "Finta simulazione svizzera...")},
        {type: "image", src: p29, trigger: async () => await dialogue.show(d1, "Finta simulazione svizzera...")},
        {
            type: "image",
            src: p30,
            trigger: async () => await dialogue.show(d1, "Volevo davvero cenare qui ma qualcuno MI HA FERMATO!")
        },
        {type: "image", src: p31, trigger: async () => await dialogue.show(d1, "Wow questa composizione è FANTASTICA")},
        {
            type: "image",
            src: p32,
            trigger: async () => await dialogue.show(d1, "La cosa più divertente che puoi trovare lassù...")
        },
        {
            type: "image",
            src: p33,
            trigger: async () => await dialogue.show(d1, "Hanno davvero esagerato con la simulazione... Sembra finta")
        },
        {
            type: "image",
            src: p34,
            trigger: async () => await dialogue.show(d1, "Andavi così veloce all’ultimo momento. Impressionante!!")
        },
        {
            type: "image",
            src: p35,
            trigger: async () => await dialogue.show(d1, "In quel momento non mi importava tanto di fare una foto, ma sono davvero felice di averlo fatto.")
        },
        {type: "image", src: p36, trigger: async () => await dialogue.show(d1, "Come diavolo non avevano freddo?!?!")},
        {type: "image", src: p37, trigger: async () => await dialogue.show(d1, "Si vede... qualcosa... immagino?")},
        {type: "image", src: p38, trigger: async () => await dialogue.show(d1, "È sorto il fantasma della montagna")},
        {
            type: "image",
            src: p39,
            trigger: async () => await dialogue.show(d1, "Un nuovo giorno, sicuramente non può andare peggio di ieri, giusto?")
        },
        {type: "image", src: p40, trigger: async () => await dialogue.show(d1, "CARINA CARINA CARINA")},
        {type: "image", src: p41, trigger: async () => await dialogue.show(d1, "Qui sei tutta Instagrammer")},

        {
            type: "video",
            src: v1,
            trigger: async () => await dialogue.show(d1, "Mi mancherà giocare con i tuoi capelli così...")
        },
        {type: "video", src: v2, trigger: async () => await dialogue.show(d1, "Grazie per la tua gentilezza")},
        {
            type: "video",
            src: v3,
            trigger: async () => await dialogue.show(d1, "BOOM BOOM PARTY PARTY, dovremmo farlo più spesso...")
        },
        {type: "video", src: v4, trigger: async () => await dialogue.show(d1, "PARTY PARTY")},
        {
            type: "video", src: v5, trigger: async () => {
                await dialogue.show(d1, "Eri un po’ pazza qui ehhh.")
                await dialogue.show(d1, "Dopo eri così fredda, tremante, silenziosa...")
                await dialogue.show(d1, "Finalmente silenziosa...")
            }
        },
        {
            type: "video",
            src: v6,
            trigger: async () => await dialogue.show(d1, "Cercavi di catturarli ma hai fallito...")
        },
        {type: "video", src: v7, trigger: async () => await dialogue.show(d1, "Eravamo così ingenui a quei tempi...")},
        {
            type: "video",
            src: v8,
            trigger: async () => await dialogue.show(d1, "Dai ragazza, vai! Sembravi un po’ infastidita qui, come se fossi in ritardo per un incontro con delle mucche")
        },
        {
            type: "video",
            src: v9,
            trigger: async () => await dialogue.show(d1, "Vedi, scivolare giù è così DIVERTENTE GIUSTO? 🤣🔫")
        },
        {type: "video", src: v10, trigger: async () => await dialogue.show(d1, "Simulazione svizzera al massimo")},
        {
            type: "video", src: v11, trigger: async () => {
                await dialogue.show(d1, "Dopo essere arrivata hai iniziato a essere abbastanza triste, pensando all’Irlanda")
                await dialogue.show(d1, "Non me lo aspettavo e non sapevo davvero cosa fare in quel momento")
                await dialogue.show(d1, "Ma grazie per aver condiviso questo con me")
                await dialogue.show(d1, "Anche le principesse della strada piangono ogni tanto...")
                await dialogue.show(d1, "Titolo del mio prossimo libro :))")
            }
        },
        {
            type: "video", src: v12, trigger: async () => {
                await dialogue.show(d1, "Mi è piaciuto davvero parlare con te qui al mattino")
                await dialogue.show(d1, "Il tempo è volato così veloce")
                await dialogue.show(d1, "Cosa ci avrebbe dovuto far correre...")
                await dialogue.show(d1, "Ma non lo ha fatto...................")
            }
        },
        {
            type: "video",
            src: v13,
            trigger: async () => await dialogue.show(d1, "SI CAZZO FRATELLO L'HAI FATTO BENE. SEI UN CAZZO DI TIGRE FRATELLO LUCA")
        },
    ];


    const shuffledAssets = shuffle(assets);
    const interactives: any[] = [];

    // Tornado layout parameters
    const radius = 35;
    const height = 50;
    const turns = 6;
    const rotationSpeed = 0.0001;
    const totalItems = shuffledAssets.length;

    for (let idx = 0; idx < shuffledAssets.length; idx++) {
        const asset = shuffledAssets[idx];
        const progress = idx / totalItems;
        const angle = progress * turns * Math.PI * 2;
        const y = progress * height;
        const r = radius * (1 - 0.5 * progress);

        let x = Math.cos(angle) * r + (Math.random() - 0.5) * 5;
        let z = Math.sin(angle) * r + (Math.random() - 0.5) * 5;

        const position = new THREE.Vector3(x, y, z);

        let obj;
        if (asset.type === "image") {
            obj = await createInteractiveImage(scene, camera, asset.src, {
                position,
                scale: 6,
                triggerDistance: 4,
                onInteract: asset.trigger
            });
        } else {
            obj = await createInteractiveVideo(scene, camera, asset.src, {
                position,
                scale: 2,
                triggerDistance: 4,
                onInteract: asset.trigger
            });
        }

        obj.mesh.lookAt(new THREE.Vector3(0, y, 0));
        interactives.push(obj);
        tornadoGroup.add(obj.mesh);
    }

    group.add(tornadoGroup);
    let triggered = false;
    const {mesh: holoMesh, update: holoUpdate} = await createSimpleHologram(scene, camera, pimpa, {
        position: new THREE.Vector3(0, 50, 0),
        rotation: new THREE.Euler(Math.PI / 2, 0, 0),
        scale: 10,
        triggerDistance: 10,
        onTrigger: () => {
            if (!triggered) {
                triggered = true;
                loadWorld(createMainMenuWorld);
            }
        }
    });
    group.add(holoMesh);


    const items = await Promise.all([
        addGLBToScene(scene, mountain, {position: [0, -10, 0], scale: 10})
    ]);
    items.forEach(iv => group.add(iv));

    let elapsed = 0;
    setTimeout(async () => {
        hideLoadingScreen();
        playSound("zurich")
        await dialogue.show(d1, "Benvenuta a Zurigo!");
        await dialogue.show(d1, "In pratica non c’è praticamente nessuna foto di Zurigo");
        await dialogue.show(d1, "Forse ti devo ancora anche un tour della città...");
    }, 5000);


    function update(delta: number) {
        elapsed += delta;
        tornadoGroup.rotation.y += rotationSpeed;
        interactives.forEach(i => i.update());
        holoUpdate()
    }

    return {
        group,
        update,
        speedMultiplier: 2.0,
        allowFlying: true
    };
}
