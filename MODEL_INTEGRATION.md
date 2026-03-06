# Model Integration Guide - Colab Trained Model

## Step-by-Step Integration Process

### 1. Export Model from Colab

Colab notebook mein yeh code run karein:

```python
# TensorFlow model ko TensorFlow.js format mein convert karein
import tensorflowjs as tfjs

# Keras model save karein
model.save('gesture_model.h5')

# TensorFlow.js format mein convert karein
tfjs.converters.convert_tf_keras_model(
    'gesture_model.h5',
    'tfjs_model',
    quantization_dtype_map={'uint8': '*'}
)

# Files download karein
from google.colab import files
import shutil

shutil.make_archive('tfjs_model', 'zip', 'tfjs_model')
files.download('tfjs_model.zip')
```

### 2. Project Setup

**Install Dependencies:**

```bash
npm install @tensorflow/tfjs @tensorflow/tfjs-converter
```

**Update package.json:**
```json
{
  "dependencies": {
    "@tensorflow/tfjs": "^4.17.0",
    "@tensorflow/tfjs-converter": "^4.17.0"
  }
}
```

### 3. Model Files Structure

Downloaded model ko is tarah organize karein:

```
commu-connect-ai-main/
├── public/
│   └── models/
│       ├── model.json          # Model architecture
│       ├── group1-shard1of1.bin # Model weights
│       └── labels.json         # Gesture labels
```

**labels.json example:**
```json
{
  "labels": [
    "Hello",
    "Thank You", 
    "Yes",
    "No",
    "Help",
    "Please",
    "Sorry"
  ]
}
```

### 4. Usage in Components

**CameraPanel.tsx mein integrate karein:**

```typescript
import { useRef, useEffect } from 'react';
import { useGestureRecognition } from '@/hooks/useGestureRecognition';

const CameraPanel = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { 
    isModelLoaded, 
    currentGesture, 
    startRecognition, 
    stopRecognition 
  } = useGestureRecognition(videoRef);

  useEffect(() => {
    // Start camera
    navigator.mediaDevices.getUserMedia({ video: true })
      .then(stream => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      });
  }, []);

  return (
    <div>
      <video ref={videoRef} autoPlay />
      
      {isModelLoaded ? (
        <button onClick={startRecognition}>Start Recognition</button>
      ) : (
        <p>Loading model...</p>
      )}

      {currentGesture && (
        <div>
          <p>Gesture: {currentGesture.label}</p>
          <p>Confidence: {(currentGesture.confidence * 100).toFixed(2)}%</p>
        </div>
      )}
    </div>
  );
};
```

### 5. Model Configuration

**src/config/modelConfig.ts:**

```typescript
export const MODEL_CONFIG = {
  modelUrl: '/models/model.json',
  inputSize: 224, // Your model's input size
  threshold: 0.7, // Confidence threshold
  labels: [
    'Hello',
    'Thank You',
    'Yes', 
    'No',
    'Help'
  ]
};
```

### 6. Alternative: Backend API Integration

Agar model size bada hai, backend API use karein:

**Backend (Python Flask/FastAPI):**

```python
from flask import Flask, request, jsonify
import tensorflow as tf
import numpy as np

app = Flask(__name__)
model = tf.keras.models.load_model('gesture_model.h5')

@app.route('/predict', methods=['POST'])
def predict():
    image = request.files['image']
    img_array = preprocess_image(image)
    prediction = model.predict(img_array)
    
    return jsonify({
        'label': labels[np.argmax(prediction)],
        'confidence': float(np.max(prediction))
    })
```

**Frontend API call:**

```typescript
const predictGesture = async (imageBlob: Blob) => {
  const formData = new FormData();
  formData.append('image', imageBlob);

  const response = await fetch('http://localhost:5000/predict', {
    method: 'POST',
    body: formData
  });

  return await response.json();
};
```

### 7. Optimization Tips

1. **Model Quantization**: Model size reduce karne ke liye
2. **WebGL Backend**: GPU acceleration ke liye
3. **Caching**: Model ko cache karein
4. **Lazy Loading**: Model ko on-demand load karein

```typescript
// WebGL backend enable karein
import '@tensorflow/tfjs-backend-webgl';
await tf.setBackend('webgl');
```

### 8. Testing

```typescript
// Test model loading
const testModel = async () => {
  try {
    await gestureModel.loadModel({
      modelUrl: '/models/model.json',
      labels: ['Hello', 'Thanks']
    });
    console.log('✅ Model loaded successfully');
  } catch (error) {
    console.error('❌ Model loading failed:', error);
  }
};
```

### 9. Troubleshooting

**Common Issues:**

1. **CORS Error**: Model files ko public folder mein rakhein
2. **Memory Leak**: Tensors ko dispose karein
3. **Slow Predictions**: Model quantization use karein
4. **Low Accuracy**: Input preprocessing check karein

### 10. Deployment

**Vercel/Netlify:**
- Model files ko public folder mein include karein
- Build size check karein (max 50MB)

**Alternative: CDN**
- Model files ko S3/Cloud Storage par host karein
- CDN URL use karein

```typescript
modelUrl: 'https://your-cdn.com/models/model.json'
```

## Next Steps

1. ✅ Model export from Colab
2. ✅ Install TensorFlow.js
3. ✅ Add model files to public/models
4. ✅ Update CameraPanel component
5. ✅ Test predictions
6. ✅ Deploy

## Resources

- [TensorFlow.js Docs](https://www.tensorflow.org/js)
- [Model Conversion Guide](https://www.tensorflow.org/js/guide/conversion)
- [Performance Best Practices](https://www.tensorflow.org/js/guide/platform_environment)
