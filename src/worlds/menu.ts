import * as THREE from 'three'
import {createSimpleHologram} from '../hologramImage'


import world1 from "../assets/mainmenu/worlds/beach.jpg"
import world2 from "../assets/mainmenu/worlds/bologna.jpg"
import world3 from "../assets/mainmenu/worlds/leuven.jpg"
import world4 from "../assets/mainmenu/worlds/random.jpg"
import world5 from "../assets/mainmenu/worlds/shrek.jpg"
import world7 from "../assets/mainmenu/worlds/zurich2.jpg"

import d1 from "../assets/avatars/d1.jpg"
import a1 from "../assets/avatars/a1.jpg"

import {type GameCore, hideLoadingScreen, loadWorld} from "../game.ts"
import {createLeuven} from "./leuven.ts";
import {createBologna} from "./bologna.ts";
import {createShrek} from "./shrek.ts";
import {createSea} from "./sea.ts";
import {createZurich} from "./zurich.ts";
import {createRandom} from "./random.ts";

export async function createMainMenuWorld(core: GameCore, isLaunch = false) {
    const {scene, camera, dialogue} = core
    const group = new THREE.Group()

    // 1️⃣ Ground
    const material = new THREE.MeshStandardMaterial({color: 0xCCCCCC});
    const ground = new THREE.Mesh(
        new THREE.CircleGeometry(15, 32),
        material
    )
    ground.rotation.x = -Math.PI / 2
    group.add(ground)


    // 3️⃣ Hologram Worlds
    const worldAssets = [world1, world2, world3, world4, world5, world7]
    const createWorldFunctions = [createSea, createBologna, createLeuven, createRandom, createShrek, createZurich]

    const holograms: (() => void)[] = []

    const radius = 14
    const yPosition = 2
    const scale = 3

    for (let index = 0; index < worldAssets.length; index++) {
        const texture = worldAssets[index];
        const angle = (index / worldAssets.length) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;

        let triggered = false;

        const {mesh, update} = await createSimpleHologram(scene, camera, texture, {
            position: new THREE.Vector3(x, yPosition, z),
            scale,
            triggerDistance: 2,
            onTrigger: () => {
                if (!triggered) {
                    triggered = true;
                    console.log(`triggered world ${index}`);
                    loadWorld(createWorldFunctions[index]);
                }
            }
        });

        group.add(mesh);
        holograms.push(update);
    }


    scene.add(group)

    setTimeout(async () => {
        if (!isLaunch) {
            hideLoadingScreen()
            return
        }
        await dialogue.show(d1, "Ciao Beyoncé, come stai, tutto bene?")
        await dialogue.show(a1, "Sì cazzo fratello, sto bene sto bene. J'adore la mia vita")
        await dialogue.show(d1, "Sì cazzo fratello, sono felice")
        await dialogue.show(d1, "Prima di tutto, BUON COMPLEANNO a te!")
        await dialogue.show(d1, "Sai, un po’ mi aspettavo che organizzassi un party gigante con centinaia di tuoi follower ma a quanto pare sei bloccata solo con me...")
        await dialogue.show(d1, "Che sfiga eh haha... ma in realtà ne sono pure contento...")
        await dialogue.show(d1, "Mi ricordo ancora il tuo regalo di compleanno per me, non mi aspettavo che una donna così incasinata avesse tempo per disegnare orsi polari e gnomi ma mi sbagliavo...")
        await dialogue.show(d1, "Sei un’esperta nell’usare lo spazio nel modo più inefficiente possibile, una vera filologa...")
        await dialogue.show(d1, "Una cosa che scrivesti allora e che mi è rimasta impressa da allora è che quando non riesci a dormire," +
            " prendi il telefono, vai nella galleria e doomscrolli tra le tue foto")
        await dialogue.show(d1, "Quindi ho avuto la geniale idea di creare per te un mondo dei ricordi. Un mondo pieno di ricordi meravigliosi che probabilmente vorresti dimenticare")
        await dialogue.show(d1, "Ora puoi viverli in 3DDDDD!!!!!")
        await dialogue.show(d1, "Sei pronta? 3... 2... 1... Tadaaa!")
        hideLoadingScreen()

        setTimeout(async () => {
            await dialogue.show(a1, "...")
            await dialogue.show(d1, "Non è come te lo immaginavi?")
            await dialogue.show(d1, "La tua immaginazione fa abbastanza schifo quindi probabilmente questo è pure meglio!!! Vai, vola in giro e goditi sto mondo")
        })
    }, 1000)


    return {
        group,
        update: () => {
            holograms.forEach((update) => update())
        },
        dispose: () => {

        }
    }
}
