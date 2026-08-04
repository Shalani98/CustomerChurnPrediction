
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
import os

from app.model import model
from app.schemas import Customer


app = FastAPI(
    title="Customer Churn Prediction API"
)


# ============================
# CORS Configuration
# ============================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)



# ============================
# File Path
# ============================

PREDICTION_PATH = r"D:\CustomerChurnPrediction\reports\predictions.csv"
LATEST_PREDICTION_PATH = r"D:\CustomerChurnPrediction\reports\latest_prediction.csv"



# Create reports folder if not exists

os.makedirs(
    r"D:\CustomerChurnPrediction\reports",
    exist_ok=True
)



# ============================
# Home API
# ============================

@app.get("/")
def home():

    return {
        "message": "Customer Churn Prediction API Running"
    }




# ============================
# Prediction API
# ============================

@app.post("/predict")
def predict(customer: Customer):


    # Convert input data into dataframe

    data = pd.DataFrame(
        [customer.dict()]
    )

    # ============================
    # Debug
    # ============================

    print("===================================")
    print("Input Data:")
    print(data)

    print("Classes:")
    print(model.classes_)

    prediction = model.predict(data)[0]

    print("Prediction:")
    print(prediction)

    probability = model.predict_proba(data)[0]

    print("Probabilities:")
    print(probability)

    churn_probability = probability[1]
    no_churn_probability=probability[0]

    print("Churn Probability:", churn_probability)
    print("===================================")

    print(" No Churn Probability:", no_churn_probability)
    print("===================================")


    # Save customer details + prediction
    prediction_label="Churn"  if prediction == "Yes"  else "No Churn"

    if prediction ==  "Yes":
        prediction_probability= churn_probability
        probability_label="Churn Probability"
    else:
        prediction_probability=no_churn_probability
        probability_label="No Churn Probability"

    result = {


        **customer.dict(),


        "prediction":
            prediction_label,

    # Probability of predicted class  for display
        "probability":
            round(float(prediction_probability), 4),

    #Storing churn probability for analytics
        "churn_probability":
            round(float(churn_probability),4),

        "probability_label":
            probability_label


    }

    # Save customer details + prediction
    prediction_df = pd.DataFrame(
        [result]
    )

    # Save only latest prediction
    prediction_df.to_csv(
        LATEST_PREDICTION_PATH,
        index=False
    )

    # Append prediction history


    if os.path.exists(PREDICTION_PATH):


        old_data = pd.read_csv(
            PREDICTION_PATH
        )


        new_data = pd.concat(
            [
                old_data,
                prediction_df
            ],
            ignore_index=True
        )


        new_data.to_csv(
            PREDICTION_PATH,
            index=False
        )



    else:


        prediction_df.to_csv(
            PREDICTION_PATH,
            index=False
        )

    print("--------------------------------")
    print(data)

    prediction=model.predict(data)[0]
    print("Prediction:", prediction)

    probability=model.predict_proba(data)[0]
    print("Probability:", probability)
    print("--------------------------------")

    return {


        "prediction":
            result["prediction"],


        "probability":
            result["probability"],

        "probability_label":
            result["probability_label"]

    }





# ============================
# Analytics API
# ============================
# ============================
# Analytics API
# ============================
# ============================
# Analytics API
# ============================

@app.get("/analytics")
def get_analytics():


    if not os.path.exists(LATEST_PREDICTION_PATH):

        return {

            "churn": [],

            "risk": [],

            "probability_trend": [],

            "prediction_status": [],

            "summary": {

                "total": 0,
                "churn": 0,
                "no_churn": 0,
                "churn_rate": 0

            },

            "high_risk_customers": []

        }



    df = pd.read_csv(
        LATEST_PREDICTION_PATH
    )



    # ============================
    # Churn Distribution
    # ============================

    churn_count = (

        df["prediction"]
        .value_counts()
        .reset_index()

    )


    churn_count.columns = [
        "name",
        "value"
    ]





    # ============================
    # Summary
    # ============================

    total_predictions = len(df)



    churned = len(
        df[
            df["prediction"] == "Churn"
        ]
    )



    no_churn = len(
        df[
            df["prediction"] == "No Churn"
        ]
    )



    churn_rate = 0


    if total_predictions > 0:

        churn_rate = round(
            (churned / total_predictions) * 100,
            2
        )






    # ============================
    # Risk Classification
    # ============================


    def risk_level(prob):

        if prob >= 0.75:

            return "High"

        elif prob >= 0.40:

            return "Medium"

        else:

            return "Low"



    df["risk"] = df["churn_probability"].apply(
        risk_level
    )



    risk_count = (

        df["risk"]
        .value_counts()
        .reset_index()

    )


    risk_count.columns = [
        "name",
        "value"
    ]







    # ============================
    # Prediction ID Analytics
    # ============================


    df["prediction_id"] = range(
        1,
        len(df) + 1
    )



    # Probability line chart data

    probability_trend = df[
        [
            "prediction_id",
            "probability"
        ]

    ].to_dict(
        orient="records"
    )




    # Prediction status bar chart data

    prediction_status = df[
        [
            "prediction_id",
            "prediction"
        ]

    ].copy()



    prediction_status["value"] = prediction_status[
        "prediction"
    ].apply(
        lambda x: 1 if x == "Churn" else 0
    )



    prediction_status = prediction_status[
        [
            "prediction_id",
            "value"
        ]

    ].to_dict(
        orient="records"
    )






    # ============================
    # High Risk Customers
    # ============================


    high_risk = (

        df[
            df["prediction"] == "Churn"
        ]

        .sort_values(
            by="churn_probability",
            ascending=False
        )

        .head(10)

    )






    return {


        "churn":

            churn_count.to_dict(
                orient="records"
            ),




        "risk":

            risk_count.to_dict(
                orient="records"
            ),




        "probability_trend":

            probability_trend,




        "prediction_status":

            prediction_status,




        "summary": {


            "total":

                total_predictions,



            "churn":

                churned,



            "no_churn":

                no_churn,



            "churn_rate":

                churn_rate

        },




        "high_risk_customers":

            high_risk.to_dict(
                orient="records"
            )


    }