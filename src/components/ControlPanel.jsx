/**
 * ControlPanel Component
 * Provides start/stop controls and status display
 */

export default function ControlPanel({
  isRunning,
  isModelLoaded,
  isDetecting,
  onStartDetection,
  onStopDetection,
  detectionCount,
  fps
}) {
  return (
    <div className="control-panel">
      <div className="status-section">
        <div className="status-indicator">
          <span className={`status-dot ${isModelLoaded ? 'ready' : 'loading'}`}></span>
          <span className="status-text">
            {isModelLoaded ? 'Model Ready' : 'Loading Model...'}
          </span>
        </div>
        
        {isDetecting && (
          <div className="detection-stats">
            <span className="stat-item">
              Objects: {detectionCount}
            </span>
            <span className="stat-separator">|</span>
            <span className="stat-item">
              FPS: {fps}
            </span>
          </div>
        )}
      </div>

      <div className="button-section">
        {!isRunning ? (
          <button
            className="control-button start-button"
            onClick={onStartDetection}
            disabled={!isModelLoaded}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
              <path d="M8 5v14l11-7z"/>
            </svg>
            Start Detection
          </button>
        ) : (
          <button
            className="control-button stop-button"
            onClick={onStopDetection}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
              <path d="M6 6h12v12H6z"/>
            </svg>
            Stop Detection
          </button>
        )}
      </div>

      <div className="help-section">
        <p className="help-text">
          {isRunning 
            ? 'Detection is active. Listen for voice guidance.'
            : 'Press Start to begin obstacle detection'}
        </p>
      </div>
    </div>
  );
}
