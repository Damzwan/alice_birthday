import afro from "./assets/music/afro.mp3"
import caruso from "./assets/music/caruso.mp3"
import leuven from "./assets/music/leuven.mp3"
import shrek from "./assets/music/shrek.mp3"
import stronger from "./assets/music/stronger.mp3"
import zurich from "./assets/music/zurich.mp3"

export const Sound = {
    afro: afro,
    caruso: caruso,
    leuven: leuven,
    shrek: shrek,
    stronger: stronger,
    zurich: zurich,
} as const;

export type SoundKey = keyof typeof Sound;


let audio: HTMLAudioElement

export function playSound(sound: SoundKey, volume: number = 1.0, loop: boolean = true) {
    if (audio) {
        audio.pause()
        audio.remove()
    }
    audio = new Audio(Sound[sound]);
    console.log(audio)
    audio.volume = Math.min(Math.max(volume, 0), 1);
    console.log("Playing sound: " + sound + " with volume: " + volume);
    audio.loop = loop;
    audio.play().catch(e => console.log(e));
}

