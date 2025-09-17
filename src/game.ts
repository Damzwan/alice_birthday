import * as THREE from 'three'
import {PointerLockControls} from 'three/examples/jsm/controls/PointerLockControls.js'
import {DialogueSystem} from './dialogue'
import {addStatues, setupDreamyWorld} from './world'

export interface GameCore {
    scene: THREE.Scene
    camera: THREE.PerspectiveCamera
    renderer: THREE.WebGLRenderer
    controls: PointerLockControls
    dialogue: DialogueSystem
    composer: any // EffectComposer type if imported
    updateMovement: () => void
    render: () => void
}

interface World {
    group: THREE.Group
    update?: (t: number) => void
    dispose?: () => void
}

let activeWorld: World | null = null
let core: GameCore | null = null
let animationId: number
const clock = new THREE.Clock()

/** Load a new world and remove the previous one */
export async function loadWorld(factory: (core: GameCore, isLaunch: boolean) => Promise<World>, isLaunch = false) {
    if (!core) throw new Error('Game core not initialized!')

    if (!isLaunch) {
        showLoadingScreen()
        await new Promise(resolve => setTimeout(resolve, 500)) // optional small delay for fade-out
    }

    // Dispose old world
    if (activeWorld?.dispose) activeWorld.dispose()
    if (activeWorld?.group) core.scene.remove(activeWorld.group)

    // Create and add new world
    activeWorld = await factory(core, isLaunch)
    core.scene.add(activeWorld.group)

    // Reset player position
    core.camera.position.set(0, 2, 0) // y=2 is typical eye height
    core.controls.object.position.set(0, 2, 0) // reset PointerLockControls

}


/** Initialize the game core with all systems and start the loop */
export function setupGameCore(container: HTMLElement): GameCore {
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x87ceeb)

    const camera = new THREE.PerspectiveCamera(
        75,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    )
    camera.position.y = 2

    const renderer = new THREE.WebGLRenderer({antialias: true})
    renderer.setSize(container.clientWidth, container.clientHeight)
    container.appendChild(renderer.domElement)

    // Controls
    const controls = new PointerLockControls(camera, renderer.domElement)
    container.addEventListener('click', () => controls.lock())

    // Lights
    const dirLight = new THREE.DirectionalLight(0xffffff, 1)
    dirLight.position.set(10, 20, 10)
    scene.add(dirLight, new THREE.AmbientLight(0x404040))

    // Dialogue
    const dialogue = new DialogueSystem()

    // Dreamy world effects
    const composer = setupDreamyWorld(scene, camera, renderer)

    // Statues
    addStatues(scene)

    // Movement
    let moveForward = false,
        moveBackward = false,
        moveLeft = false,
        moveRight = false
    const velocity = new THREE.Vector3()
    const direction = new THREE.Vector3()
    let prevTime = performance.now()

    const keys: Record<string, boolean> = {}

    function onKeyDown(e: KeyboardEvent) {
        keys[e.code] = true
        if (e.code === 'KeyW') moveForward = true
        if (e.code === 'KeyS') moveBackward = true
        if (e.code === 'KeyA') moveLeft = true
        if (e.code === 'KeyD') moveRight = true
    }

    function onKeyUp(e: KeyboardEvent) {
        keys[e.code] = false
        if (e.code === 'KeyW') moveForward = false
        if (e.code === 'KeyS') moveBackward = false
        if (e.code === 'KeyA') moveLeft = false
        if (e.code === 'KeyD') moveRight = false
    }


    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('keyup', onKeyUp)

    function updateMovement() {
        const time = performance.now()
        const delta = (time - prevTime) / 1000

        // Damping
        velocity.x -= velocity.x * 10.0 * delta
        velocity.z -= velocity.z * 10.0 * delta
        velocity.y -= velocity.y * 10.0 * delta // <— add vertical damping

        direction.z = Number(moveForward) - Number(moveBackward)
        direction.x = Number(moveRight) - Number(moveLeft)
        direction.normalize()

        const speed = (activeWorld as any)?.speedMultiplier ?? 1.0
        const allowFlying = (activeWorld as any)?.allowFlying ?? false

        if (moveForward || moveBackward) velocity.z -= direction.z * 50.0 * delta * speed
        if (moveLeft || moveRight) velocity.x -= direction.x * 50.0 * delta * speed

        // Flying: use space/shift
        if (allowFlying) {
            if (keys['Space']) velocity.y += 30.0 * delta * speed
            if (keys['ShiftLeft']) velocity.y -= 30.0 * delta * speed
            controls.object.position.y += velocity.y * delta
        }

        controls.moveRight(-velocity.x * delta)
        controls.moveForward(-velocity.z * delta)

        prevTime = time
    }


    function render() {
        composer.render()
    }

    function onResize() {
        camera.aspect = container.clientWidth / container.clientHeight
        camera.updateProjectionMatrix()
        renderer.setSize(container.clientWidth, container.clientHeight)
    }

    window.addEventListener('resize', onResize)

    // Animation loop
    function animate() {
        animationId = requestAnimationFrame(animate)
        const t = clock.getElapsedTime()

        updateMovement()
        activeWorld?.update?.(t)
        render()
    }

    animate()

    core = {scene, camera, renderer, controls, dialogue, composer, updateMovement, render}
    return core
}

/** Stop the game loop and clean up */
export function disposeGameCore() {
    cancelAnimationFrame(animationId)
    if (!core) return
    core.renderer.dispose()
    activeWorld?.dispose?.()
    window.removeEventListener('resize', () => {
    })
}

export function showLoadingScreen() {
    const overlay = document.getElementById('loading-screen');
    overlay?.classList.add('active');
}

export function hideLoadingScreen() {
    const overlay = document.getElementById('loading-screen');
    overlay?.classList.remove('active');
}

