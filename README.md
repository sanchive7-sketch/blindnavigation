# Blind Navigation AI

AI-powered blind navigation system with real-time obstacle detection and voice guidance for visually impaired users.

## Features

- **Real-time Object Detection**: Uses YOLOv26 ONNX model for fast, accurate obstacle detection
- **Voice Guidance**: Continuous audio alerts describing detected obstacles
- **Person Tracking**: Tracks multiple persons with movement detection
- **Wall Proximity Alerts**: Priority alerts when walls are dangerously close
- **Accessible UI**: Dark theme with large, easy-to-use controls

## Prerequisites

- Node.js 18+ 
- Webcam/camera
- Modern browser with WebGL support
- YOLOv26 ONNX model file

## Installation

```bash
npm install
```

## Download YOLOv26 Model

The application requires a YOLOv26 ONNX model file. Download it from Ultralytics:

1. Visit: https://github.com/ultralytics/ultralytics
2. Export YOLOv26 to ONNX format:
   ```bash
   yolo export model=yolov26 format=onnx
   ```
3. Place the `yolov26.onnx` file in `public/model/`

Or use any YOLO model compatible with the classes:
- person (0)
- wall (1)
- pole (2)
- vehicle (3)
- stairs (4)
- animal (5)

## Usage

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## How It Works

### Detection Loop
1. Access webcam via getUserMedia API
2. Capture frames at 150ms intervals
3. Run YOLOv6 inference using ONNX Runtime Web
4. Draw bounding boxes on canvas overlay
5. Process detections for voice alerts

### Voice Alerts
- **Wall Detection**: If wall occupies >40% of frame width → "Wall very close in front"
- **Person Detection**: Announces position (left/center/right) and movement status
- **Sequential Alerts**: Multiple persons announced one-by-one to avoid overlap
- **Cooldown**: Same alert not repeated within 3 seconds

### Person Tracking
- Uses centroid tracking algorithm
- Assigns unique IDs to each detected person
- Tracks position changes between frames
- Determines if person is moving or standing still

## Project Structure

```
blind-navigation-ai/
├── public/model/           # YOLOv26 ONNX model
├── src/
│   ├── ai/                # AI modules
│   │   ├── yoloEngine.js  # ONNX inference
│   │   ├── tracker.js     # Person tracking
│   │   └── movementAnalyzer.js
│   ├── speech/            # Voice system
│   │   ├── speechQueue.js # Alert queue
│   │   └── speak.js      # Text-to-speech
│   ├── components/        # React components
│   │   ├── CameraView.jsx
│   │   ├── DetectionCanvas.jsx
│   │   └── ControlPanel.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── package.json
└── vite.config.js
```

## Performance

- Detection interval: 150ms
- Model input size: 640x640
- Uses WebGL/WASM execution providers for speed

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 14+
- Edge 80+

Requires:
- WebGL support
- Web Speech API
- getUserMedia API

## Accessibility

- Voice-first design for visually impaired users
- Large touch targets
- High contrast dark theme
- Audio feedback for all actions
