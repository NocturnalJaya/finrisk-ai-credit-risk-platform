from flask import Flask, jsonify
from flask_cors import CORS
from routes.prediction import prediction_bp
from services.prediction_service import get_service, ModelLoadError

def create_app():
    app = Flask(__name__)
    CORS(app)
    app.register_blueprint(prediction_bp, url_prefix="/api")

    @app.get("/")
    def home():
        return jsonify({"name": "FinRisk AI API", "status": "running"})

    @app.get("/api/health")
    def health():
        try:
            return jsonify({"status": "ok", "models": get_service().available_models()})
        except ModelLoadError as exc:
            return jsonify({"status": "error", "message": str(exc)}), 503
    return app

app = create_app()

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
