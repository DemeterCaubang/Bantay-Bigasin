from flask import Flask, jsonify, request # Added request here!
from flask_cors import CORS
from data_test import get_imported_rice_data
#from models import run_regression_analysis

app = Flask(__name__)
CORS(app)

@app.route('/')
def home():
    return "Welcome to the Rice Price Prediction API!"

@app.route('/api/data', methods=['POST'])
def fetch_data():
    df = get_imported_rice_data()
    magic_number = df.iloc[24, 4]
    return jsonify({"prediction": magic_number})

@app.route('/api/predict', methods=['POST'])
def predict_rice():
    data = request.get_json()
    selected_rice = data.get('rice_type')
    magic_number = 54.20
    return jsonify({"prediction": magic_number})

if __name__ == '__main__':
    app.run(debug=True)