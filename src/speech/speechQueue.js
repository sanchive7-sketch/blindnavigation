/**
 * Speech Queue Manager
 * Manages sequential speech alerts to avoid overlapping speech
 */

import { speak, stopSpeaking, isSpeaking } from './speak.js';

const SPEECH_COOLDOWN_MS = 3000;
const CRITICAL_PRIORITY = 'critical';
const NORMAL_PRIORITY = 'normal';

let speechQueue = [];
let lastSpokenMessages = new Map();
let isProcessingQueue = false;
let criticalAlertActive = false;

/**
 * Add a message to the speech queue
 * @param {string} text - Message to speak
 * @param {string} priority - 'critical' or 'normal'
 */
export function queueSpeech(text, priority = NORMAL_PRIORITY) {
  const messageEntry = {
    text,
    priority,
    timestamp: Date.now(),
    id: `${text}-${Date.now()}`
  };
  
  if (priority === CRITICAL_PRIORITY) {
    // Critical messages go to the front
    speechQueue.unshift(messageEntry);
    criticalAlertActive = true;
    processQueue();
  } else {
    // Check if same message was spoken recently
    const lastTime = lastSpokenMessages.get(text) || 0;
    if (Date.now() - lastTime < SPEECH_COOLDOWN_MS) {
      console.log(`Skipping duplicate alert: ${text}`);
      return;
    }
    
    // Add to queue
    speechQueue.push(messageEntry);
    
    // Process queue if not already processing
    if (!isProcessingQueue) {
      processQueue();
    }
  }
}

/**
 * Process the speech queue one message at a time
 */
async function processQueue() {
  if (isProcessingQueue) return;
  
  isProcessingQueue = true;
  
  while (speechQueue.length > 0) {
    // If critical alert, clear normal queue and process critical
    if (criticalAlertActive && speechQueue[0].priority !== CRITICAL_PRIORITY) {
      const criticalMsg = speechQueue.find(m => m.priority === CRITICAL_PRIORITY);
      if (criticalMsg) {
        speechQueue = [criticalMsg, ...speechQueue.filter(m => m.priority !== CRITICAL_PRIORITY)];
      }
    }
    
    const message = speechQueue.shift();
    
    if (!message) break;
    
    // Wait if currently speaking
    while (isSpeaking()) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    // Speak the message
    await speak(message.text);
    
    // Record last spoken time for cooldown
    lastSpokenMessages.set(message.text, Date.now());
    
    // Brief pause between messages
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  
  criticalAlertActive = false;
  isProcessingQueue = false;
}

/**
 * Queue multiple person alerts sequentially
 */
export function queuePersonAlerts(personInfos) {
  // Sort by zone: left, center, right
  const zoneOrder = { left: 0, center: 1, right: 2 };
  
  const sorted = [...personInfos].sort((a, b) => {
    const zoneA = zoneOrder[a.zone] ?? 1;
    const zoneB = zoneOrder[b.zone] ?? 1;
    return zoneA - zoneB;
  });
  
  sorted.forEach((person, index) => {
    const movementText = person.movement === 'moving' ? 'moving' : 'standing';
    const zoneText = person.zone ? ` ${person.zone}` : '';
    const text = `Person ${movementText}${zoneText}`;
    
    // Stagger messages slightly
    setTimeout(() => {
      queueSpeech(text, NORMAL_PRIORITY);
    }, index * 2000);
  });
}

/**
 * Queue wall proximity alert
 */
export function queueWallAlert(obstacleInfo) {
  let proximityText = '';
  let obstacleType = 'Obstacle';
  
  if (typeof obstacleInfo === 'object') {
    obstacleType = obstacleInfo.className || 'Obstacle';
    const widthPercentage = obstacleInfo.widthPercent;
    
    if (widthPercentage > 60) {
      proximityText = 'extremely close';
    } else if (widthPercentage > 50) {
      proximityText = 'very close';
    } else {
      proximityText = 'close';
    }
  } else {
    const widthPercentage = parseFloat(obstacleInfo);
    if (widthPercentage > 60) {
      proximityText = 'extremely close';
    } else if (widthPercentage > 50) {
      proximityText = 'very close';
    } else {
      proximityText = 'close';
    }
    obstacleType = obstacleInfo.split(' ')[0] || 'Obstacle';
  }
  
  queueSpeech(`${obstacleType} ${proximityText} in front`, CRITICAL_PRIORITY);
}

/**
 * Clear all queued messages
 */
export function clearQueue() {
  speechQueue = [];
  isProcessingQueue = false;
}

/**
 * Stop current speech and clear queue
 */
export function stopSpeech() {
  clearQueue();
  stopSpeaking();
  criticalAlertActive = false;
}

/**
 * Get current queue status
 */
export function getQueueStatus() {
  return {
    queueLength: speechQueue.length,
    isProcessing: isProcessingQueue,
    criticalActive: criticalAlertActive
  };
}
