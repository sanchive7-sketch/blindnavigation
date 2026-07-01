/**
 * DetectionCanvas Component
 * Renders bounding boxes and labels over the video feed
 */

import { useEffect, useRef } from 'react';

const COLORS = {
  person: '#00FF00',
  wall: '#FF0000',
  pole: '#FFFF00',
  vehicle: '#00FFFF',
  stairs: '#FF00FF',
  animal: '#FFA500',
  default: '#FFFFFF'
};

export default function DetectionCanvas({ detections, videoElement, isActive }) {
  const canvasRef = useRef(null);
  const animationFrameRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current || !videoElement) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const draw = () => {
      if (!canvas || !videoElement) return;

      // Match canvas size to video
      const videoWidth = videoElement.videoWidth || videoElement.clientWidth;
      const videoHeight = videoElement.videoHeight || videoElement.clientHeight;

      if (canvas.width !== videoWidth || canvas.height !== videoHeight) {
        canvas.width = videoWidth;
        canvas.height = videoHeight;
      }

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (!isActive || !detections || detections.length === 0) {
        animationFrameRef.current = requestAnimationFrame(draw);
        return;
      }

      // Draw each detection
      detections.forEach(detection => {
        const color = COLORS[detection.className] || COLORS.default;
        const [x1, y1, x2, y2] = detection.box;

        // Draw bounding box
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);

        // Draw filled background for label
        const label = `${detection.className} ${(detection.confidence * 100).toFixed(0)}%`;
        ctx.font = 'bold 16px Arial';
        const textMetrics = ctx.measureText(label);
        const labelHeight = 24;
        const labelWidth = textMetrics.width + 10;

        ctx.fillStyle = color;
        ctx.fillRect(x1, y1 - labelHeight, labelWidth, labelHeight);

        // Draw label text
        ctx.fillStyle = '#000000';
        ctx.fillText(label, x1 + 5, y1 - 5);

        // Draw center point for persons
        if (detection.className === 'person') {
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(detection.centerX, detection.centerY, 5, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Continue animation loop
      animationFrameRef.current = requestAnimationFrame(draw);
    };

    // Start animation loop
    draw();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [detections, videoElement, isActive]);

  return (
    <canvas
      ref={canvasRef}
      className="detection-canvas"
      style={{ display: detections?.length > 0 ? 'block' : 'none' }}
    />
  );
}
