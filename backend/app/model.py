import joblib
import os


MODEL_PATH = os.path.join(
    os.path.dirname(__file__),
    "../models/mlp_churn_model.pkl"
)


model = joblib.load(MODEL_PATH)