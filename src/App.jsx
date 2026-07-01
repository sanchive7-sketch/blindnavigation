/**
 * Blind Navigation AI - Main App Component
 * Real-time obstacle detection with voice guidance for visually impaired users
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import CameraView from './components/CameraView';
import DetectionCanvas from './components/DetectionCanvas';
import ControlPanel from './components/ControlPanel';
import { loadModel, loadClasses, runInference, isModelLoaded, getClassList } from './ai/yoloEngine.js';
import { trackPersons, resetTracker, getPositionDescription } from './ai/tracker.js';
import { analyzeMovements, isWallTooClose, getWallProximityDescription } from './ai/movementAnalyzer.js';
import { queueSpeech, queuePersonAlerts, queueWallAlert, stopSpeech, clearQueue } from './speech/speechQueue.js';
import { initVoices, testSpeech, speak } from './speech/speak.js';
import './styles.css';

const DETECTION_INTERVAL_MS = 150;
const WALL_WIDTH_THRESHOLD_PERCENT = 40;

export default function App() {
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(true);
  const [isDetecting, setIsDetecting] = useState(false);
  const [detections, setDetections] = useState([]);
  const [detectionCount, setDetectionCount] = useState(0);
  const [fps, setFps] = useState(0);
  const [modelLoadError, setModelLoadError] = useState(null);

  const videoRef = useRef(null);
  const detectionLoopRef = useRef(null);
  const lastFrameTimeRef = useRef(0);
  const frameCountRef = useRef(0);
  const fpsIntervalRef = useRef(null);
  const lastWallAlertTime = useRef(0);
  const lastPersonAlertTime = useRef(0);
  const wallAlertCooldown = 5000;
  const personAlertCooldown = 4000;

  // Initialize app
  useEffect(() => {
    const init = async () => {
      try {
        // Initialize voice synthesis
        await initVoices();
        
        // Load class definitions
        await loadClasses();
        
        // Load YOLO model
        await loadModel();
        setIsModelLoaded(true);
        
      } catch (error) {
        console.error('Initialization error:', error);
        setModelLoadError(error.message);
      }
    };

    init();

    return () => {
      stopDetection();
    };
  }, []);

  // FPS counter
  useEffect(() => {
    if (isDetecting) {
      fpsIntervalRef.current = setInterval(() => {
        setFps(frameCountRef.current);
        frameCountRef.current = 0;
      }, 1000);
    } else {
      if (fpsIntervalRef.current) {
        clearInterval(fpsIntervalRef.current);
      }
    }

    return () => {
      if (fpsIntervalRef.current) {
        clearInterval(fpsIntervalRef.current);
      }
    };
  }, [isDetecting]);

  // Handle video ready
  const handleVideoReady = useCallback((video) => {
    videoRef.current = video;
    setIsCameraActive(true);
  }, []);

  // Main detection loop
  const detectionLoop = useCallback(async () => {
    if (!videoRef.current || !isDetecting) return;

    const now = Date.now();
    const video = videoRef.current;
    const frameWidth = video.videoWidth || 640;
    const frameHeight = video.videoHeight || 480;

    try {
      // Run inference
      const rawDetections = await runInference(video, frameWidth, frameHeight);
      
      // Scale detections to actual frame size
      const scaledDetections = rawDetections.map(d => ({
        ...d,
        box: d.box.map((coord, i) => 
          coord * (i % 2 === 0 ? frameWidth : frameHeight)
        ),
        centerX: d.centerX * frameWidth,
        centerY: d.centerY * frameHeight,
        originalWidth: d.originalWidth * frameWidth,
        originalHeight: d.originalHeight * frameHeight
      }));

      // Filter for obstacles only (person, wall, pole, chair, etc.)
      const obstacleKeywords = ['person', 'wall', 'pole', 'chair', 'bench', 'table', 'fence', 'stairs', 'stop sign', 'traffic light'];
      const obstacleDetections = scaledDetections.filter(d => 
        obstacleKeywords.some(kw => d.className.toLowerCase().includes(kw))
      );
      
      setDetections(obstacleDetections);
      setDetectionCount(obstacleDetections.length);
      frameCountRef.current++;

      // Process wall/obstacle detection
      const wallDetection = obstacleDetections.find(d => 
        d.className === 'wall' || d.className === 'fence' || d.className === 'pole'
      );
      if (wallDetection && isWallTooClose(wallDetection, frameWidth)) {
        const widthPercent = (wallDetection.originalWidth / frameWidth) * 100;
        
        if (now - lastWallAlertTime.current > wallAlertCooldown) {
          queueWallAlert({ className: wallDetection.className, widthPercent });
          lastWallAlertTime.current = now;
        }
      }

      // Process person detection and tracking
      const personDetections = obstacleDetections.filter(d => d.className === 'person');
      const trackedPersons = trackPersons(personDetections, frameWidth, frameHeight);
      
      if (trackedPersons.length > 0) {
        const movements = analyzeMovements(trackedPersons);
        
        if (now - lastPersonAlertTime.current > personAlertCooldown) {
          queuePersonAlerts(movements);
          lastPersonAlertTime.current = now;
        }
      }

      // Continue detection loop
      detectionLoopRef.current = setTimeout(() => {
        requestAnimationFrame(detectionLoop);
      }, DETECTION_INTERVAL_MS);

    } catch (error) {
      console.error('Detection error:', error);
      // Continue loop on error
      detectionLoopRef.current = setTimeout(() => {
        requestAnimationFrame(detectionLoop);
      }, DETECTION_INTERVAL_MS);
    }
  }, [isDetecting]);

  // Start detection
  const startDetection = useCallback(() => {
    if (!isModelLoaded || !videoRef.current) {
      console.warn('Cannot start: model not loaded or video not ready');
      return;
    }

    setIsDetecting(true);
    resetTracker();
    lastWallAlertTime.current = 0;
    lastPersonAlertTime.current = 0;
    
    // Initial test message - will work because user clicked button
    speak('Detection started').then(() => {
      // Start detection loop
      detectionLoop();
    });
  }, [isModelLoaded, detectionLoop]);

  // Stop detection
  const stopDetection = useCallback(() => {
    setIsDetecting(false);
    
    if (detectionLoopRef.current) {
      clearTimeout(detectionLoopRef.current);
      detectionLoopRef.current = null;
    }
    
    stopSpeech();
    setDetections([]);
    setDetectionCount(0);
    
    queueSpeech('Detection stopped');
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Blind Navigation AI</h1>
        <p className="subtitle">Real-time obstacle detection and voice guidance</p>
      </header>

      <main className="app-main">
        <div className="camera-container">
          <CameraView
            onVideoReady={handleVideoReady}
            isActive={isCameraActive}
          />
          <DetectionCanvas
            detections={detections}
            videoElement={videoRef.current}
            isActive={isDetecting}
          />
          
          {modelLoadError && (
            <div className="model-error">
              <p>Model Error: {modelLoadError}</p>
              <p className="error-hint">
                Please ensure yolov8n.onnx is in public/model/
              </p>
            </div>
          )}
        </div>

        <ControlPanel
          isRunning={isDetecting}
          isModelLoaded={isModelLoaded}
          isDetecting={isDetecting}
          onStartDetection={startDetection}
          onStopDetection={stopDetection}
          detectionCount={detectionCount}
          fps={fps}
        />
      </main>

      <footer className="app-footer">
        <p>AI-Powered Navigation Assistance</p>
      </footer>
    </div>
  );
}
