# 🚀 Colab Model Integration - Quick Start

## Step 1: Export Model from Colab

Colab notebook mein yeh code run karein:

```python
!pip install tensorflowjs

import tensorflowjs as tfjs
from google.colab import files
import shutil
import json

# Model save karein
model.save('gesture_model.h5')

# TensorFlow.js format mein convert karein
tfjs.converters.convert_tf_keras_model(
    'gesture_model.h5',
    'tfjs_model',
    quantization_dtype_map={'uint8': '*'}
)

# Labels file banayein
labels = ['Hello', 'Thank You', 'Yes', 'No', 'Help']  # Apne labels yahan
with open('tfjs_model/labels.json', 'w') as f:
    json.dump({'labels': labels}, f)

# Download karein
shutil.make_archive('tfjs_model', 'zip', 'tfjs_model')
files.download('tfjs_model.zip')
```

## Step 2: Install Dependencies

```bash
npm install
```

## Step 3: Model Files Setup

1. `tfjs_model.zip` extract karein
2. Files ko `public/models/` folder mein copy karein:
   - `model.json`
   - `group1-shard1of1.bin` (ya jo bhi weight files hain)
   - `labels.json`

## Step 4: Update Labels

`src/config/modelConfig.ts` mein apne gesture labels update karein:

```typescript
export const MODEL_CONFIG = {
  modelUrl: '/models/model.json',
  inputSize: 224,  // Apni model ki input size
  threshold: 0.7,
  labels: [
    'Hello',      // Apne labels
    'Thank You',
    'Yes',
    'No'
  ]
};
```

## Step 5: Use in Component

```typescript
import { useGestureRecognition } from '@/hooks/useGestureRecognition';

const MyComponent = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { isModelLoaded, currentGesture, startRecognition } = useGestureRecognition(videoRef);

  return (
    <div>
      <video ref={videoRef} autoPlay />
      {isModelLoaded && <button onClick={startRecognition}>Start</button>}
      {currentGesture && <p>{currentGesture.label}</p>}
    </div>
  );
};
```

## Files Created

✅ `src/utils/modelLoader.ts` - Model loading utility
✅ `src/hooks/useGestureRecognition.ts` - React hook
✅ `src/config/modelConfig.ts` - Configuration
✅ `export_model.py` - Colab export script
✅ `public/models/labels.json` - Example labels

## Next Steps

1. Run `npm install` to install TensorFlow.js
2. Export your model from Colab
3. Place model files in `public/models/`
4. Update labels in config
5. Test with `npm run dev`
