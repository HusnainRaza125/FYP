import * as tf from '@tensorflow/tfjs';

interface ModelConfig {
  modelUrl: string;
  labels: string[];
}

class GestureModel {
  private model: tf.LayersModel | null = null;
  private labels: string[] = [];
  private isLoaded: boolean = false;

  async loadModel(config: ModelConfig): Promise<void> {
    try {
      console.log('Loading model from:', config.modelUrl);
      this.model = await tf.loadLayersModel(config.modelUrl);
      this.labels = config.labels;
      this.isLoaded = true;
      console.log('Model loaded successfully');
    } catch (error) {
      console.error('Error loading model:', error);
      throw error;
    }
  }

  async predict(imageData: ImageData | HTMLImageElement | HTMLVideoElement): Promise<{ label: string; confidence: number }> {
    if (!this.model || !this.isLoaded) {
      throw new Error('Model not loaded');
    }

    const tensor = tf.tidy(() => {
      const img = tf.browser.fromPixels(imageData);
      const resized = tf.image.resizeBilinear(img, [224, 224]);
      const normalized = resized.div(255.0);
      return normalized.expandDims(0);
    });

    const predictions = await this.model.predict(tensor) as tf.Tensor;
    const probabilities = await predictions.data();
    
    tensor.dispose();
    predictions.dispose();

    const maxIndex = probabilities.indexOf(Math.max(...Array.from(probabilities)));
    
    return {
      label: this.labels[maxIndex] || 'Unknown',
      confidence: probabilities[maxIndex]
    };
  }

  isModelLoaded(): boolean {
    return this.isLoaded;
  }

  dispose(): void {
    if (this.model) {
      this.model.dispose();
      this.model = null;
      this.isLoaded = false;
    }
  }
}

export const gestureModel = new GestureModel();
export default GestureModel;
