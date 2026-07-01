# YOLOv26 Model Placeholder

This directory should contain the YOLOv26 ONNX model file.

## Instructions to download the model:

1. Download YOLOv26 ONNX model from Ultralytics:
   https://github.com/ultralytics/ultralytics

2. Place the downloaded `yolov26.onnx` file in this directory

3. Or convert your own YOLOv26 model to ONNX format:
   ```bash
   yolo export model=yolov26 format=onnx
   ```

## Model Requirements:
- Input size: 640x640
- Output: Detection boxes with confidence scores
- Classes: person, wall, pole, vehicle, stairs, animal

## Note:
The application will not work properly without the actual model file.
