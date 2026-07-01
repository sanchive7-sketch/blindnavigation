/**
 * CameraView Component
 * Handles webcam access and video stream
 */

import { useEffect, useRef, useState, useCallback } from 'react';

export default function CameraView({ onVideoReady, isActive }) {
  const videoRef = useRef(null);
  const [error, setError] = useState(null);
  const [permissionState, setPermissionState] = useState('prompt');
  const streamRef = useRef(null);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  const startCamera = useCallback(async () => {
    try {
      setError(null);
      
      // Request camera permissions
      const constraints = {
        video: {
          facingMode: 'environment',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      };
      
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        
        // Wait for video to be ready
        await new Promise((resolve, reject) => {
          videoRef.current.onloadedmetadata = () => {
            videoRef.current.play()
              .then(resolve)
              .catch(reject);
          };
          videoRef.current.onerror = reject;
        });
        
        setPermissionState('granted');
        
        // Pass video element to parent
        onVideoReady?.(videoRef.current);
      }
    } catch (err) {
      console.error('Camera error:', err);
      
      if (err.name === 'NotAllowedError') {
        setError('Camera permission denied. Please allow camera access.');
        setPermissionState('denied');
      } else if (err.name === 'NotFoundError') {
        setError('No camera found. Please connect a camera.');
      } else {
        setError(`Camera error: ${err.message}`);
      }
    }
  }, [onVideoReady]);

  useEffect(() => {
    if (isActive) {
      startCamera();
    } else {
      stopCamera();
    }

    return () => {
      stopCamera();
    };
  }, [isActive, startCamera, stopCamera]);

  const requestPermission = async () => {
    await startCamera();
  };

  return (
    <div className="camera-view">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="camera-video"
        style={{ display: isActive ? 'block' : 'none' }}
      />
      
      {!isActive && (
        <div className="camera-placeholder">
          <div className="placeholder-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="64" height="64">
              <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
            </svg>
          </div>
          <p>Camera is off</p>
        </div>
      )}
      
      {error && (
        <div className="camera-error">
          <p>{error}</p>
          {permissionState === 'denied' && (
            <p className="error-hint">
              Please enable camera access in your browser settings.
            </p>
          )}
          <button onClick={requestPermission} className="retry-button">
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}
