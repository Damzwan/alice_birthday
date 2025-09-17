<template>
  <div ref="sceneContainer" class="scene-container"></div>
  <div id="loading-screen"></div>

</template>

<script setup lang="ts">
import {ref, onMounted, onBeforeUnmount} from 'vue'
import {disposeGameCore, loadWorld, setupGameCore, showLoadingScreen} from "./game.ts";
import {createMainMenuWorld} from "./worlds/menu.ts";
import {createLeuven} from "./worlds/leuven.ts";
import {createBologna} from "./worlds/bologna.ts";
import {createShrek} from "./worlds/shrek.ts";
import {createSea} from "./worlds/sea.ts";
import {createZurich} from "./worlds/zurich.ts";
import {createRandom} from "./worlds/random.ts";

const sceneContainer = ref<HTMLDivElement | null>(null)

const map = {
  "leuven": createLeuven,
  "bologna": createBologna,
  "shrek": createShrek,
  "sea": createSea,
  'zurich': createZurich,
  'random': createRandom
}


onMounted(() => {
  showLoadingScreen()
  const urlParams = new URLSearchParams(window.location.search);
  const world = urlParams.get('world')
  const worldToLoad = (world && map[world]) ? map[world] : createMainMenuWorld

  setupGameCore(sceneContainer.value!)
  loadWorld(worldToLoad, true)
})

onBeforeUnmount(() => disposeGameCore())
</script>


<style>
div {
  font-family: "Times New Roman", Times, serif;
}

.scene-container {
  width: 100%;
  height: 100vh;
  cursor: pointer;
  overflow: hidden;
}

#loading-screen {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: black;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.5s ease;
  z-index: 1000;
}

#loading-screen.active {
  opacity: 1;
  pointer-events: all;
}

</style>
