
import sys
from pathlib import Path

import streamlit as st

# ==========================================
# 1. PROJECT CONFIGURATION
# ==========================================

PROJECT_DIR = Path(__file__).resolve().parent
BACKEND_DIR = PROJECT_DIR / "backend"

sys.path.insert(0, str(BACKEND_DIR))

from services.prediction_service import get_service, ModelLoadError


st.set_page_config(
    page_title="FinRisk AI",
    page_icon="📊",
    layout="wide"
)


# ==========================================
# 2. APPLICATION HEADER
# ==========================================

st.title("FinRisk AI")
st.subheader("Credit Default Risk Prediction")

st.markdown("""
**Machine Learning-Based Credit Risk Assessment**

This application predicts the probability of credit card default
using two trained machine learning models:

- XGBoost
- Feedforward Neural Network (FNN)
""")

st.warning(
    "Academic prototype only. Predictions are not intended "
    "for real-world credit approval decisions."
)

st.divider()


# ==========================================
# 3. LOAD TRAINED MODELS
# ==========================================

@st.cache_resource
def load_models():
    return get_service()


# ==========================================
# 4. CUSTOMER INPUT FORM
# ==========================================

st.header("Customer Information")

with st.form("customer_form"):

    st.subheader("Demographic Information")

    col1, col2, col3 = st.columns(3)

    with col1:
        limit_bal = st.number_input(
            "Credit Limit (LIMIT_BAL)",
            min_value=0,
            max_value=10000000,
            value=20000,
            step=1000
        )

    with col2:
        sex = st.selectbox(
            "Sex (SEX)",
            options=[1, 2],
            format_func=lambda x: (
                "Male (1)" if x == 1 else "Female (2)"
            )
        )

    with col3:
        age = st.number_input(
            "Age",
            min_value=18,
            max_value=100,
            value=24
        )

    col1, col2 = st.columns(2)

    with col1:
        education = st.selectbox(
            "Education",
            options=list(range(7)),
            index=2
        )

    with col2:
        marriage = st.selectbox(
            "Marriage",
            options=list(range(4)),
            index=1
        )

    st.divider()

    # ======================================
    # REPAYMENT STATUS
    # ======================================

    st.subheader("Repayment Status")

    payment_status = {}

    cols = st.columns(3)

    for i, month in enumerate([0, 2, 3, 4, 5, 6]):
        with cols[i % 3]:
            payment_status[f"PAY_{month}"] = st.number_input(
                f"PAY_{month}",
                min_value=-2,
                max_value=8,
                value=0
            )

    st.caption(
        "Repayment status: negative values indicate "
        "different payment states; positive values indicate "
        "payment delays in months."
    )

    st.divider()

    # ======================================
    # BILL AMOUNTS
    # ======================================

    st.subheader("Bill Amounts")

    bill_amounts = {}

    cols = st.columns(3)

    for i in range(1, 7):
        with cols[(i - 1) % 3]:
            bill_amounts[f"BILL_AMT{i}"] = st.number_input(
                f"BILL_AMT{i}",
                min_value=-10000000,
                max_value=10000000,
                value=0,
                step=1000
            )

    st.divider()

    # ======================================
    # PREVIOUS PAYMENTS
    # ======================================

    st.subheader("Previous Payments")

    payment_amounts = {}

    cols = st.columns(3)

    for i in range(1, 7):
        with cols[(i - 1) % 3]:
            payment_amounts[f"PAY_AMT{i}"] = st.number_input(
                f"PAY_AMT{i}",
                min_value=0,
                max_value=10000000,
                value=0,
                step=1000
            )

    st.divider()

    # ======================================
    # MODEL SELECTION
    # ======================================

    st.subheader("Model Selection")

    selected_model = st.radio(
        "Choose prediction model",
        options=[
            "Both Models",
            "XGBoost",
            "FNN"
        ],
        horizontal=True
    )

    submitted = st.form_submit_button(
        "Predict Credit Default Risk",
        use_container_width=True
    )


# ==========================================
# 5. RUN PREDICTION
# ==========================================

if submitted:

    customer = {
        "LIMIT_BAL": limit_bal,
        "SEX": sex,
        "EDUCATION": education,
        "MARRIAGE": marriage,
        "AGE": age,
        **payment_status,
        **bill_amounts,
        **payment_amounts
    }

    model_names = (
        ["xgboost", "fnn"]
        if selected_model == "Both Models"
        else [selected_model.lower()]
    )

    try:

        with st.spinner("Loading models and predicting..."):

            service = load_models()

            results = []

            for model_name in model_names:

                result = service.predict(
                    model_name,
                    customer
                )

                results.append(result)

        # ==================================
        # DISPLAY RESULTS
        # ==================================

        st.divider()
        st.header("Prediction Results")

        columns = st.columns(len(results))

        for col, result in zip(columns, results):

            with col:

                st.subheader(result["model"].upper())

                probability = result["default_probability"]
                threshold = result["threshold"]
                prediction = result["prediction"]

                st.metric(
                    label="Default Probability",
                    value=f"{probability * 100:.2f}%"
                )

                st.metric(
                    label="Classification Threshold",
                    value=f"{threshold * 100:.0f}%"
                )

                st.progress(
                    min(max(float(probability), 0.0), 1.0)
                )

                if prediction == 1:

                    st.error(
                        "Default Risk Detected"
                    )

                else:

                    st.success(
                        "No Default Risk Detected"
                    )

                st.caption(
                    f"Predicted class: {prediction}"
                )

        # ==================================
        # MODEL COMPARISON
        # ==================================

        if len(results) == 2:

            st.divider()
            st.header("Model Comparison")

            comparison_data = {
                "Model": [
                    result["model"].upper()
                    for result in results
                ],
                "Default Probability": [
                    f"{result['default_probability'] * 100:.2f}%"
                    for result in results
                ],
                "Threshold": [
                    f"{result['threshold'] * 100:.0f}%"
                    for result in results
                ],
                "Prediction": [
                    "Default" if result["prediction"] == 1
                    else "No Default"
                    for result in results
                ]
            }

            st.table(comparison_data)

    except ModelLoadError as error:

        st.error(
            f"Model loading failed: {error}"
        )

    except Exception as error:

        st.error(
            f"Prediction error: {error}"
        )


# ==========================================
# 6. FOOTER
# ==========================================

st.divider()

st.caption(
    "FinRisk AI | Credit Default Risk Prediction "
    "| Academic Machine Learning Project"
)
