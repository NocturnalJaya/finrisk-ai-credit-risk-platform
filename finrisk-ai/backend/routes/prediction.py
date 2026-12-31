from flask import Blueprint, jsonify, request
from services.prediction_service import get_service, PredictionInputError, ModelLoadError

prediction_bp = Blueprint("prediction", __name__)

@prediction_bp.get("/models")
def models():
    try:
        return jsonify({"available_models": get_service().available_models()})
    except ModelLoadError as exc:
        return jsonify({"error": str(exc)}), 503

@prediction_bp.post("/predict")
def predict():
    body = request.get_json(silent=True)
    if not isinstance(body, dict) or not isinstance(body.get("data"), dict):
        return jsonify({"error": "Kirim JSON dengan field 'data' berupa object fitur."}), 400
    try:
        result = get_service().predict(body.get("model", "xgboost"), body["data"])
        return jsonify(result)
    except PredictionInputError as exc:
        return jsonify({"error": str(exc)}), 400
    except ModelLoadError as exc:
        return jsonify({"error": str(exc)}), 503
    except Exception:
        return jsonify({"error": "Prediksi gagal. Periksa terminal backend."}), 500
