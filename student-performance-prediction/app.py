from flask import Flask, render_template, request, jsonify
import pickle

app = Flask(__name__)
model = pickle.load(open("model.pkl", "rb"))

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json
    prediction = model.predict([[float(data['study_hours']), float(data['attendance']), float(data['previous_score'])]])
    result = "PASS ✅" if prediction[0] == 1 else "FAIL ❌"
    return jsonify({"result": result})

if __name__ == "__main__":
    app.run(debug=True)
