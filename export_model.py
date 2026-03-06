# Colab Model Export Script
# Run this in your Google Colab notebook

import tensorflowjs as tfjs
from google.colab import files
import shutil
import json

# Step 1: Save your trained Keras model
print("Saving Keras model...")
model.save('gesture_model.h5')

# Step 2: Convert to TensorFlow.js format
print("Converting to TensorFlow.js format...")
tfjs.converters.convert_tf_keras_model(
    'gesture_model.h5',
    'tfjs_model',
    quantization_dtype_map={'uint8': '*'}
)

# Step 3: Create labels.json file
labels = ['Hello', 'Thank You', 'Yes', 'No', 'Help', 'Please', 'Sorry']  # Update with your labels
with open('tfjs_model/labels.json', 'w') as f:
    json.dump({'labels': labels}, f)

# Step 4: Zip and download
print("Creating zip file...")
shutil.make_archive('tfjs_model', 'zip', 'tfjs_model')
files.download('tfjs_model.zip')

print("✅ Model exported successfully!")
print("Extract tfjs_model.zip and place files in public/models/ folder")
