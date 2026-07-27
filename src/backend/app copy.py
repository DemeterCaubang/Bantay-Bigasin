from flask import Flask, jsonify, request # Added request here!
from flask_cors import CORS
#from data_pipeline import get_cleaned_rice_data
#from models import run_regression_analysis

app = Flask(__name__)
CORS(app)

@app.route('/')
def home():
    return "Welcome to the Rice Price Prediction API!"

@app.route('/api/predict', methods=['POST'])
def predict_rice():
    data = request.get_json()
    selected_rice = data.get('rice_type')
    magic_number = 54.20
    return jsonify({"prediction": magic_number})

if __name__ == '__main__':
    app.run(debug=True)