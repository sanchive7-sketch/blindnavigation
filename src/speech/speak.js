/**
 * Speak Utility
 * Provides text-to-speech functionality using Web Speech API
 */

let currentSpeechSynthesis = null;
let currentUtterance = null;

/**
 * Check if currently speaking
 */
export function isSpeaking() {
  return window.speechSynthesis?.speaking || false;
}

/**
 * Speak the given text using Web Speech API
 * @param {string} text - Text to speak
 * @returns {Promise} Resolves when speech completes
 */
export function speak(text) {
  return new Promise((resolve, reject) => {
    // Cancel any ongoing speech
    stopSpeaking();
    
    if (!window.speechSynthesis) {
      console.warn('Speech synthesis not supported');
      resolve();
      return;
    }
    
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Configure voice settings
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    
    // Try to find a good English voice
    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find(v => v.lang.startsWith('en')) || voices[0];
    if (englishVoice) {
      utterance.voice = englishVoice;
    }
    
    // Event handlers
    utterance.onstart = () => {
      console.log('Speech started:', text);
    };
    
    utterance.onend = () => {
      console.log('Speech ended:', text);
      currentSpeechSynthesis = null;
      currentUtterance = null;
      resolve();
    };
    
    utterance.onerror = (event) => {
      console.error('Speech error:', event.error);
      currentSpeechSynthesis = null;
      currentUtterance = null;
      resolve(); // Resolve anyway to continue queue
    };
    
    currentUtterance = utterance;
    currentSpeechSynthesis = window.speechSynthesis;
    
    window.speechSynthesis.speak(utterance);
  });
}

/**
 * Stop current speech
 */
export function stopSpeaking() {
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
  currentSpeechSynthesis = null;
  currentUtterance = null;
}

/**
 * Initialize voices (should be called on page load)
 */
export function initVoices() {
  return new Promise((resolve) => {
    if (window.speechSynthesis.getVoices().length > 0) {
      resolve();
    } else {
      window.speechSynthesis.onvoiceschanged = () => {
        resolve();
      };
    }
  });
}

/**
 * Test speech functionality
 */
export async function testSpeech() {
  await speak('System ready. Press start to begin obstacle detection.');
}
