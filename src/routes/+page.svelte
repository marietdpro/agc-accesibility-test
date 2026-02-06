<script lang="ts">
  import { audioStore } from '$lib/stores/audioStore';

  function handleUserInteraction() {
    audioStore.initAudio();
  }
</script>

<main class="p-8 max-w-md mx-auto">
  <p> This is a template project using Svelte, Tone.js, and a password protection server to deploy on Vercel.</p>
  <button
    class="mt-4 px-4 py-2 bg-black text-white rounded"
    on:click={handleUserInteraction}
  >Initialize Audio Context</button>

</main>