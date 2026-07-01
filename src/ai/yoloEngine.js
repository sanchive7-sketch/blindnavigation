/**
 * YOLOv8 ONNX Inference Engine
 * Handles model loading, preprocessing, and inference for real-time obstacle detection
 */

import * as ort from 'onnxruntime-web';

let session = null;
let classes = null;

const MODEL_INPUT_SIZE = 640;
const CONFIDENCE_THRESHOLD = 0.5;
const IOU_THRESHOLD = 0.45;

/**
 * Load class definitions from JSON
 */
export async function loadClasses() {
  if (classes) return classes;
  
  try {
    const response = await fetch('/model/classes.json');
    classes = await response.json();
    return classes;
  } catch (error) {
    console.error('Failed to load classes:', error);
    throw error;
  }
}

/**
 * Load YOLOv8 ONNX model into ONNX Runtime
 */
export async function loadModel() {
  if (session) return session;

  try {
    const modelPath = '/model/yolov8n.onnx';
    
    await ort.env.wasm.init();
    
    session = await ort.InferenceSession.create(modelPath);
    
    console.log('Model loaded successfully');
    console.log('Input names:', session.inputNames);
    console.log('Output names:', session.outputNames);
    return session;
  } catch (error) {
    console.error('Failed to load model:', error);
    throw error;
  }
}

/**
 * Preprocess image for YOLO input
 * Resizes and normalizes the image to model input size
 */
function preprocessImage(imageData, width, height) {
  const inputSize = MODEL_INPUT_SIZE;
  
  // Create canvas for resizing
  const canvas = document.createElement('canvas');
  canvas.width = inputSize;
  canvas.height = inputSize;
  const ctx = canvas.getContext('2d');
  
  // Draw resized image
  ctx.drawImage(imageData, 0, 0, inputSize, inputSize);
  
  // Get image data and normalize
  const inputData = ctx.getImageData(0, 0, inputSize, inputSize);
  const { data } = inputData;
  
  // Convert to NCHW format (RGB)
  const inputTensor = new Float32Array(1 * 3 * inputSize * inputSize);
  
  for (let i = 0; i < inputSize * inputSize; i++) {
    const r = data[i * 4] / 255.0;
    const g = data[i * 4 + 1] / 255.0;
    const b = data[i * 4 + 2] / 255.0;
    
    inputTensor[i] = r;
    inputTensor[inputSize * inputSize + i] = g;
    inputTensor[2 * inputSize * inputSize + i] = b;
  }
  
  return inputTensor;
}

/**
 * Convert bounding box format from YOLO output to [x1, y1, x2, y2]
 */
function xywh2xyxy(x, y, w, h, imgWidth, imgHeight) {
  const x1 = (x - w / 2) * imgWidth;
  const y1 = (y - h / 2) * imgHeight;
  const x2 = (x + w / 2) * imgWidth;
  const y2 = (y + h / 2) * imgHeight;
  
  return [x1, y1, x2, y2];
}

/**
 * Calculate Intersection over Union (IoU) for two boxes
 */
function calculateIoU(box1, box2) {
  const [x1_1, y1_1, x2_1, y2_1] = box1;
  const [x1_2, y1_2, x2_2, y2_2] = box2;
  
  const xi1 = Math.max(x1_1, x1_2);
  const yi1 = Math.max(y1_1, y1_2);
  const xi2 = Math.min(x2_1, x2_2);
  const yi2 = Math.min(y2_1, y2_2);
  
  const intersection = Math.max(0, xi2 - xi1) * Math.max(0, yi2 - yi1);
  const area1 = (x2_1 - x1_1) * (y2_1 - y1_1);
  const area2 = (x2_2 - x1_2) * (y2_2 - y1_2);
  const union = area1 + area2 - intersection;
  
  return intersection / (union + 1e-6);
}

/**
 * Apply Non-Maximum Suppression (NMS) to remove duplicate detections
 */
function applyNMS(detections, iouThreshold) {
  if (detections.length === 0) return [];
  
  // Sort by confidence
  detections.sort((a, b) => b.confidence - a.confidence);
  
  const keep = [];
  const suppressed = new Set();
  
  for (let i = 0; i < detections.length; i++) {
    if (suppressed.has(i)) continue;
    
    keep.push(detections[i]);
    
    for (let j = i + 1; j < detections.length; j++) {
      if (suppressed.has(j)) continue;
      
      const iou = calculateIoU(detections[i].box, detections[j].box);
      if (iou > iouThreshold) {
        suppressed.add(j);
      }
    }
  }
  
  return keep;
}

/**
 * Run YOLO inference on a video frame
 * @param {HTMLVideoElement} video - Source video element
 * @param {number} frameWidth - Original frame width
 * @param {number} frameHeight - Original frame height
 * @returns {Array} Array of detection objects
 */
export async function runInference(video, frameWidth, frameHeight) {
  if (!session) {
    throw new Error('Model not loaded');
  }
  
  try {
    // Create temporary canvas to capture video frame
    const canvas = document.createElement('canvas');
    canvas.width = frameWidth;
    canvas.height = frameHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, frameWidth, frameHeight);
    
    // Preprocess
    const inputTensor = preprocessImage(canvas, frameWidth, frameHeight);
    const inputArray = new ort.Tensor('float32', inputTensor, [1, 3, MODEL_INPUT_SIZE, MODEL_INPUT_SIZE]);
    
    // Get input and output names
    const inputName = session.inputNames[0];
    const outputName = session.outputNames[0];
    
    console.log('Input:', inputName, 'Output:', outputName);
    
    // Run inference
    const feeds = { [inputName]: inputArray };
    const outputs = await session.run(feeds);
    
    const outputTensor = outputs[outputName];
    const outputData = outputTensor.data;
    const outputShape = outputTensor.dims;
    console.log('Output shape:', outputShape);
    
      // Parse output - YOLOv8 output shape is [batch, num_predictions, 5+num_classes]
      // For COCO with 80 classes: shape is [1, 8400, 85]
      const numClasses = classes?.classes?.length || 80;
      const numValuesPerPrediction = 5 + numClasses;
      const numPredictions = outputShape[1];
      
      console.log('numPredictions:', numPredictions, 'numValuesPerPrediction:', numValuesPerPrediction);
      
      const detections = [];
      const classList = classes?.classes || Array.from({ length: 80 }, (_, i) => `class_${i}`);
      
      for (let i = 0; i < numPredictions; i++) {
        const baseIndex = i * numValuesPerPrediction;
        const x = outputData[baseIndex];
        const y = outputData[baseIndex + 1];
        const w = outputData[baseIndex + 2];
        const h = outputData[baseIndex + 3];
        const objConf = outputData[baseIndex + 4];
        
        // Find best class
        let maxClassConf = 0;
        let classId = 0;
        for (let c = 0; c < numClasses; c++) {
          const classConf = outputData[baseIndex + 5 + c];
          if (classConf > maxClassConf) {
            maxClassConf = classConf;
            classId = c;
          }
        }
        
        const confidence = objConf * maxClassConf;
        if (confidence < CONFIDENCE_THRESHOLD) continue;
        
        const className = classList[Math.floor(classId)] || 'unknown';
        const [x1, y1, x2, y2] = xywh2xyxy(x, y, w, h, 1, 1);
        
        detections.push({
          box: [x1, y1, x2, y2],
          confidence,
          classId: Math.floor(classId),
          className,
          originalWidth: x2 - x1,
          originalHeight: y2 - y1,
          centerX: (x1 + x2) / 2,
          centerY: (y1 + y2) / 2
        });
      }
      
      // Apply NMS
      return applyNMS(detections, IOU_THRESHOLD);
    } catch (innerError) {
      console.error('Inner inference error:', innerError);
      return [];
    }
  } catch (error) {
    console.error('Inference error:', error);
    return [];
  }
}

/**
 * Scale detection boxes from normalized coordinates to actual frame size
 */
export function scaleDetections(detections, scaleX, scaleY) {
  return detections.map(detection => ({
    ...detection,
    box: detection.box.map((coord, i) => coord * (i % 2 === 0 ? scaleX : scaleY)),
    centerX: detection.centerX * scaleX,
    centerY: detection.centerY * scaleY,
    originalWidth: detection.originalWidth * scaleX,
    originalHeight: detection.originalHeight * scaleY
  }));
}

/**
 * Check if model is loaded
 */
export function isModelLoaded() {
  return session !== null;
}

/**
 * Get class list
 */
export function getClassList() {
  return classes?.classes || [
    'person', 'bicycle', 'car', 'motorcycle', 'airplane', 'bus', 'train', 'truck', 'boat',
    'traffic light', 'fire hydrant', 'stop sign', 'parking meter', 'bench', 'bird', 'cat',
    'dog', 'horse', 'sheep', 'cow', 'elephant', 'bear', 'zebra', 'giraffe', 'backpack',
    'umbrella', 'handbag', 'tie', 'suitcase', 'frisbee', 'skis', 'snowboard', 'sports ball',
    'kite', 'baseball bat', 'baseball glove', 'skateboard', 'surfboard', 'tennis racket',
    'bottle', 'wine glass', 'cup', 'fork', 'knife', 'spoon', 'bowl', 'banana', 'apple',
    'sandwich', 'orange', 'broccoli', 'carrot', 'hot dog', 'pizza', 'donut', 'cake', 'chair',
    'couch', 'potted plant', 'bed', 'dining table', 'toilet', 'tv', 'laptop', 'mouse', 'remote',
    'keyboard', 'cell phone', 'microwave', 'oven', 'toaster', 'sink', 'refrigerator', 'book',
    'clock', 'vase', 'scissors', 'teddy bear', 'hair drier', 'toothbrush'
  ];
}
