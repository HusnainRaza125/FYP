import { useState, useEffect, useRef } from 'react';
import { gestureModel } from '../utils/modelLoader';

interface GestureResult {
  label: string;
  confidence: number;
  timestamp: number;
}

export const useGestureRecognition = (videoRef: React.RefObject<HTMLVideoElement>) => {
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const [currentGesture, setCurrentGesture] = useState<GestureResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    const initModel = async () => {
      try {
        await gestureModel.loadModel({
          modelUrl: '/models/model.json', // Your model path
          labels: ['Hello', 'Thank You', 'Yes', 'No', 'Help'] // Your gesture labels
        });
        setIsModelLoaded(true);
      } catch (error) {
        console.error('Failed to load model:', error);
      }
    };

    initModel();

    return () => {
      gestureModel.dispose();
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  const startRecognition = () => {
    if (!isModelLoaded || !videoRef.current || isProcessing) return;

    setIsProcessing(true);

    const detectGesture = async () => {
      if (videoRef.current && videoRef.current.readyState === 4) {
        try {
          const result = await gestureModel.predict(videoRef.current);
          
          if (result.confidence > 0.7) {
            setCurrentGesture({
              ...result,
              timestamp: Date.now()
            });
          }
        } catch (error) {
          console.error('Prediction error:', error);
        }
      }

      animationFrameRef.current = requestAnimationFrame(detectGesture);
    };

    detectGesture();
  };

  const stopRecognition = () => {
    setIsProcessing(false);
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
  };

  return {
    isModelLoaded,
    currentGesture,
    isProcessing,
    startRecognition,
    stopRecognition
  };
};
