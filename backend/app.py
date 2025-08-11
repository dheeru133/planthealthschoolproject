
from flask import Flask, request, jsonify
import tensorflow as tf
from PIL import Image
import numpy as np
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # allow cross-origin for React frontend

# NOTE: This is a dummy model loader. Replace 'plant_disease_model.h5' with your actual model.
# For demo, this just randomly picks a disease.
import random

class_names = ['Healthy', 'Early Blight', 'Late Blight', 'Leaf Mold']

solutions = {
    'Healthy': "Your plant looks healthy! Keep watering and sunlight balanced.",
    'Early Blight': "Use fungicides and remove affected leaves.",
    'Late Blight': "Remove infected plants and improve air circulation.",
    'Leaf Mold': "Avoid wetting leaves and apply fungicides."
}

@app.route('/check_plant', methods=['POST'])
def check_plant():
    if 'image' not in request.files:
        return jsonify({'error': 'No image uploaded'}), 400
    # For demo, no real model prediction:
    disease = random.choice(class_names)
    solution = solutions[disease]
    return jsonify({'disease': disease, 'solution': solution})

if __name__ == '__main__':
    app.run(debug=True)
