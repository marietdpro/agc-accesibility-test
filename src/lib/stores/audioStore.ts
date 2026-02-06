import { writable, get } from 'svelte/store';
import * as Tone from 'tone';

const initialState = {
  isLoaded: false,
  isLoading: false,
};

const createAudioStore = () => {
  const { subscribe, set, update } = writable(initialState);
  
  const store = {
    subscribe,
    
    /**
     * Initializes the audio context.
     * This should be called in response to a user gesture (click, tap, etc.)
     * to comply with browser autoplay policies.
     */
    initAudio: async () => {
      const currentState = get({ subscribe });
      if (currentState.isLoading || currentState.isLoaded) return;
      
      update(state => ({ ...state, isLoading: true }));
      
      try {
        await Tone.start();
        console.log("Audio context started successfully!");
        await Tone.loaded();
        update(state => ({ ...state, isLoaded: true, isLoading: false }));
      } catch (error) {
        console.error("Error initializing audio context:", error);
        update(state => ({ ...state, isLoading: false }));
      }
    }
  };
  
  return store;
};

export const audioStore = createAudioStore();