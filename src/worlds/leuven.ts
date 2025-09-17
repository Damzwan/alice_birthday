import * as THREE from 'three'
import {type GameCore, hideLoadingScreen, loadWorld} from "../game.ts"
import d1 from "../assets/avatars/d1.jpg"

// Images
import l1 from "../assets/leuven/l1.jpg"
import l2 from "../assets/leuven/l2.jpg"
import l3 from "../assets/leuven/l3.jpg"
import l4 from "../assets/leuven/l4.jpg"
import l5 from "../assets/leuven/l5.jpg"
import l6 from "../assets/leuven/l6.jpg"
import l7 from "../assets/leuven/l7.jpg"
import l8 from "../assets/leuven/l8.jpg"
import l9 from "../assets/leuven/l9.jpg"
import l10 from "../assets/leuven/l10.jpg"
import l11 from "../assets/leuven/l11.jpg"
import l12 from "../assets/leuven/l12.jpg"
import l13 from "../assets/leuven/l13.jpg"
import l14 from "../assets/leuven/l14.jpg"
import l15 from "../assets/leuven/l15.jpg"
import l18 from "../assets/leuven/l18.jpg"
import l19 from "../assets/leuven/l19.jpg"
import l20 from "../assets/leuven/l20.jpg"
import l21 from "../assets/leuven/l21.jpg"
import l22 from "../assets/leuven/l22.jpg"
import l23 from "../assets/leuven/l23.jpg"
import al1 from "../assets/leuven/al1.jpg"
import al2 from "../assets/leuven/al2.jpg"
import toon from "../assets/leuven/paaptoon.jpg"
import kotmadam from "../assets/leuven/kotmadam.jpg"
import oude from "../assets/leuven/oudemarkt.jpg"
import vaart from "../assets/leuven/vaart.jpg"
import parkleuven from "../assets/leuven/parkleuven.jpg"
import begijn from "../assets/leuven/begijn.jpg"

// Hologram
import pimpa from "../assets/pimp1.webp"

// GLB
import puppet from "../assets/models/puppet.glb"

// Videos
import lv1 from "../assets/leuven/lv2.mp4"
import lv2 from "../assets/leuven/lv1.mp4"
import lv3 from "../assets/leuven/lv3.mp4"
import lv4 from "../assets/leuven/lv4.mp4"
import lv5 from "../assets/leuven/lv5.mp4"

import {createInteractiveImage} from "../interactibleImage.ts"
import {addGLBToScene} from "../glb.ts"
import {createInteractiveVideo} from "../video.ts"
import {createSimpleHologram} from "../hologramImage.ts"
import {createMainMenuWorld} from "./menu.ts"
import {playSound, Sound} from "../soundManager.ts";

export async function createLeuven(core: GameCore) {
    const {scene, camera, dialogue} = core
    const group = new THREE.Group()
    camera.rotation.set(0, -Math.PI / 2, 0)

    const path = createMuseumPath()
    group.add(path)

    const interactives: { mesh: THREE.Object3D; update: () => void }[] = []

    // ---- IMAGE CONFIGS ----
    const imageConfigs = [
        {
            src: l2,
            position: [2, 2, -5],
            scale: 3,
            messages: [
                "Questa è stata la prima foto che ti ho mandato in assoluto...",
                "Penso che tu ti sia innamorata del mio lato artistico fin dall’inizio...",
                "Ero in ritardo (anche tu lo eri)",
                "Visto che ti eri persa ho dovuto aiutarti con questa foto strategica..."
            ]
        },
        {
            src: toon,
            position: [5, 1.5, -5],
            scale: 2,
            messages: ["Spero che stavolta ti ricordi almeno qualcuna delle statue..."]
        },
        {src: oude, position: [7.5, 1.5, -5], scale: 2, messages: ["La piazza più figa del mondo"]},
        {
            src: begijn,
            position: [1, 2, 4],
            scale: 2,
            messages: ["Riconosci questa foto?", "L’hai scattata tu!", "Non è originale ma è comunque bellissima..."]
        },
        {src: kotmadam, position: [10, 2, 4], scale: 2, messages: ["Ti ho trovata! Ma tra 20 anni"]},
        {
            src: vaart,
            position: [4, 2, 4],
            scale: 2,
            messages: [
                "È una zona super cool e hip ma tu hai dovuto rovinarla criticandola a morte...",
                "Ero gasatissimo di farti vedere l’inizio dell’arte di Leuven..."
            ]
        },
        {src: parkleuven, position: [7, 2, 4], scale: 2, messages: ["PEAK LEUVEN"]},
        {
            src: l1,
            position: [5, 3, 0],
            rotation: [0, Math.PI / 2, 0],
            scale: 2,
            messages: ["Ho aperto un allevamento dopo che sei partita, stanno alla grande se ti interessa saperlo"]
        },
        {src: l6, position: [15, 2, -5], scale: 2, messages: ["Tu dopo 3 caffè"]},
        {src: l7, position: [18, 2, -5], scale: 2, messages: ["Io quando mi rompi le palle mentre cerco di dormire"]},
        {
            src: l8,
            position: [18, 2, -2],
            rotation: [0, Math.PI / 2, 0],
            scale: 2,
            messages: [
                "La tua prima birra seria con me...",
                "Qui abbiamo iniziato a legare sul serio quando hai tirato fuori le tue storie di vodka alla pesca a 14 anni..."
            ]
        },
        {
            src: l9,
            position: [20, 2, -1],
            scale: 2,
            messages: ["Qui un piccione mi ha cagato addosso", "Col senno di poi non ho idea del perché l’abbia messa qui..."]
        },
        {
            src: l10,
            position: [23, 2, -1],
            scale: 2,
            messages: ["Forse questa è la prima foto della giornata... O forse no, non ho idea del perché l’abbia messa haha"]
        },
        {
            src: l11,
            position: [13, 2, 4],
            scale: 2,
            messages: [
                "Qui ho provato a farti una foto...",
                "Ho capito subito che catturare la tua faccia era raro quanto beccare un leopardo delle nevi in Nepal (solo chi ha viaggiato un anno in Asia capisce la fatica)"
            ]
        },
        {
            src: l12,
            position: [16, 2, 5],
            scale: 2,
            messages: ["Eri super ispirata quando li hai visti... Dobbiamo tornarci per una sessione di disegno :)"]
        },
        {src: l13, position: [16, 2, 5], scale: 2, messages: ["Ho ancora gli incubi per questi"]},
        {
            src: l14,
            position: [16, 2, 5],
            scale: 2,
            messages: ["Verso questo periodo hai iniziato a lamentarti delle flammkuchen senza motivo invece di goderti la vita", "J'adore"]
        },
        {
            src: l15,
            position: [19, 2, 6],
            scale: 2,
            messages: ["Questo è stato lo scatto migliore che ho fatto del tuo viso", "Sei davvero così MISTERIOSA..."]
        },
        {
            src: l18,
            position: [22, 2, 6],
            scale: 2,
            messages: ["Questa foto l’hai rubata... Senza chiedere permesso............. non cool"]
        },
        {
            src: l19,
            position: [25, 2, 6],
            scale: 2,
            messages: ["Questa era al mio compleanno!", "Vedi che ascolto i tuoi consigli, solo 9 mesi dopo"]
        },
        {src: l20, position: [25, 2, 6], scale: 2, messages: ["LEUVEN, CAPITALE EUROPEA DELLA STREET ART"]},
        {
            src: l21,
            position: [28, 2, 6],
            scale: 2,
            messages: ["Un reminder del tuo capolavoro", ["Da allora sei solo andata in discesa..."]]
        },
        {src: l22, position: [31, 2, 6], scale: 2, messages: ["In discesa..."]},
        {src: l23, position: [31, 2, 6], scale: 2, messages: ["Il nostro primo selfie", "Sei così timida... TEEEHEEE"]},
        {
            src: l1,
            position: [34, 2, 6],
            scale: 2,
            messages: ["Un’altra volta?", "Ero proprio stanchissimo quando ho fatto questa"]
        },
        {src: l3, position: [37, 2, 6], scale: 2, messages: ["Stanchissimo"]},
        {
            src: l4,
            position: [40, 2, 6],
            scale: 2,
            messages: ["All’improvviso ho iniziato a vederli ovunque, e a pensare a te"]
        },
        {
            src: l5,
            position: [43, 2, 6],
            scale: 2,
            messages: ["Il tuo animale preferito... giusto?", "Mi ricordavo bene vero?"]
        },
        {src: al1, position: [50, 2, -4], scale: 2, messages: ["Superiore"]},
        {
            src: al2,
            position: [54, 2, -4],
            scale: 2,
            messages: [
                "Credo che a un certo punto del processo mi sia disperato e abbia provato a cercare foto scattate da te",
                "Solo questa è finita nella lista"
            ]
        }
    ]


    // Create all images interactives
    const imageInteractives = await Promise.all(imageConfigs.map(cfg =>
        createInteractiveImage(scene, camera, cfg.src, {
            position: new THREE.Vector3(...cfg.position),
            rotation: cfg.rotation ? new THREE.Euler(...cfg.rotation) : undefined,
            scale: cfg.scale,
            onInteract: async () => {
                for (const msg of cfg.messages) await dialogue.show(d1, msg)
            }
        })
    ))
    interactives.push(...imageInteractives)

    // ---- VIDEO CONFIGS ----
    const videoConfigs = [
        {
            src: lv1,
            position: [11, 2, -7],
            messages: ["Quella sera è stata la prima volta che mi hai menato (seconda volta che ci siamo visti)", "Faceva tutto parte della tua strategia..."]
        },
        {
            src: lv3,
            position: [27, 2, -3],
            messages: ["Guarda come si MUOVONO", "Wow, non vedo l’ora di vedere cosa combinano quest’anno 😍"]

        },
        {
            src: lv4,
            position: [32, 2, -4],
            messages: ["WOWOWOOWOWO, sono innamorato perso"]

        },
        {
            src: lv5,
            position: [39, 2, -4],
            messages: ["Questa è stata la prima sfida che ti ho lanciato", "La tua performance era impeccabile"]

        },
        {
            src: lv2,
            position: [45, 2, -4],
            messages: ["Qui ti sei innamorata di nuovo del mio lato artistico", "Non solo della mia immaginazione ma anche della mia capacità di esprimerla col pattinaggio sul ghiaccio :)"]

        },
    ]


    const videoInteractives = await Promise.all(videoConfigs.map(cfg =>
        createInteractiveVideo(scene, camera, cfg.src, {
            position: new THREE.Vector3(...cfg.position),
            onInteract: async () => {
                for (const msg of cfg.messages) await dialogue.show(d1, msg)
            }
        })
    ))
    interactives.push(...videoInteractives)

    // ---- GLB ----
    const p = await addGLBToScene(scene, puppet, {scale: 0.25, position: [5, 0, 0], rotation: [0, Math.PI, 0]})
    group.add(p)

    // ---- HOLOGRAM ----
    let triggered = false
    const {mesh: holoMesh, update: holoUpdate} = await createSimpleHologram(scene, camera, pimpa, {
        position: new THREE.Vector3(58, 2, 0),
        scale: 2,
        triggerDistance: 2,
        onTrigger: () => {
            if (!triggered) {
                triggered = true
                loadWorld(createMainMenuWorld)
            }
        }
    })
    group.add(holoMesh)

    // Add all interactive meshes to the group
    interactives.forEach(obj => group.add(obj.mesh))

    setTimeout(async () => {
        hideLoadingScreen();
        playSound("leuven")
        await dialogue.show(d1, "Ahhhh Leuven, la città più figa del mondo. A malapena ma sicuramente meglio di Bologna");
        await dialogue.show(d1, "Spero che tu stia già piangendo dalla nostalgia (soprattutto per i café)")
    }, 5000)

    return {
        group,
        update: () => {
            interactives.forEach(obj => obj.update())
            holoUpdate()
        }
    }
}

// ---- Museum Path Helper ----
export function createMuseumPath(width = 10): THREE.Mesh {
    const centerPoints: THREE.Vector2[] = [
        new THREE.Vector2(0, 0),
        new THREE.Vector2(5, 0),
        new THREE.Vector2(10, 3),
        new THREE.Vector2(15, 0),
        new THREE.Vector2(20, -5),
        new THREE.Vector2(25, -2),
        new THREE.Vector2(30, 0),
        new THREE.Vector2(35, 4),
        new THREE.Vector2(40, 0),
        new THREE.Vector2(45, -4),
        new THREE.Vector2(50, 0),
        new THREE.Vector2(55, 3),
        new THREE.Vector2(60, 0),
        new THREE.Vector2(65, -3),
        new THREE.Vector2(70, 0),
        new THREE.Vector2(75, 4),
        new THREE.Vector2(80, 0)
    ]
    const leftSide: THREE.Vector2[] = []
    const rightSide: THREE.Vector2[] = []

    for (let i = 0; i < centerPoints.length; i++) {
        const p = centerPoints[i]
        const next = centerPoints[i + 1] || centerPoints[i]
        const dir = new THREE.Vector2(next.x - p.x, next.y - p.y).normalize()
        const perp = new THREE.Vector2(-dir.y, dir.x)
        leftSide.push(new THREE.Vector2(p.x + perp.x * width / 2, p.y + perp.y * width / 2))
        rightSide.push(new THREE.Vector2(p.x - perp.x * width / 2, p.y - perp.y * width / 2))
    }

    const shape = new THREE.Shape([...leftSide, ...rightSide.reverse()])
    const geometry = new THREE.ExtrudeGeometry(shape, {depth: 0.1, bevelEnabled: false})
    const material = new THREE.MeshStandardMaterial({color: 0xCCCCCC})
    const pathMesh = new THREE.Mesh(geometry, material)
    pathMesh.rotation.x = -Math.PI / 2
    pathMesh.position.y = 0.01
    return pathMesh
}
