# FinRisk AI

### Credit Default Risk Prediction Using Feedforward Neural Network and XGBoost

> **Status:** In Development\
> **Project Type:** Machine Learning / Explainable AI / FinTech\
> **Data Type:** Tabular\
> **Theme:** Economy

FinRisk AI is an academic machine learning project that explores credit
default risk prediction using historical credit-card client data. The
project compares two classification approaches---**Feedforward Neural
Network (FNN)** and **XGBoost**---and aims to present prediction results
through an interactive web application.

The application is intended as an educational decision-support
prototype. It is **not** a production credit-scoring system and must not
be used as the sole basis for real lending decisions.

------------------------------------------------------------------------

## 1. Project Objectives

-   Explore and understand a real-world tabular credit-risk dataset.
-   Build a reproducible data-preprocessing pipeline.
-   Train and compare an FNN and an XGBoost classifier.
-   Evaluate models using metrics appropriate for imbalanced binary
    classification.
-   Explain model predictions and important features.
-   Provide an interactive web interface for individual and batch
    predictions.
-   Document the experiment so that it can be reviewed and reproduced.

## 2. Dataset

**Dataset:** [Default of Credit Card
Clients](https://archive.ics.uci.edu/dataset/350/default-of-credit-card-clients)\
**Publisher:** UCI Machine Learning Repository\
**Original study:** I-Cheng Yeh\
**Task:** Binary classification\
**Target:** `default.payment.next.month`

The dataset contains 30,000 instances and 23 explanatory features, plus
the target variable as described by the UCI dataset page. It contains
demographic information, credit limit, repayment status history, bill
amounts, and previous payment amounts.

Target interpretation:

  Target value   Meaning
  -------------- ------------------------------
  `0`            No default in the next month
  `1`            Default in the next month

The dataset is historical and originates from credit-card clients in
Taiwan. Results should therefore be interpreted in the context of this
dataset and should not be assumed to represent current credit risk in
other countries or populations.

### Data attribution

Please cite the UCI Machine Learning Repository dataset and its original
authors when redistributing or discussing the data. Review the dataset's
[license and citation
details](https://archive.ics.uci.edu/dataset/350/default-of-credit-card-clients)
before reuse.

**Dataset files:** The raw dataset is not committed to this repository
by default. Follow the dataset page's download instructions and place
the downloaded file in the local data directory described below.

## 3. Planned Machine Learning Workflow

The project workflow is:

1.  **Exploratory Data Analysis (EDA)**\
    Inspect data types, distributions, class balance, missing values,
    outliers, and feature relationships.

2.  **Data preprocessing**\
    Validate the target and feature columns, handle invalid or missing
    values where appropriate, encode categorical variables, and scale
    numerical features where required.

3.  **Data splitting**\
    Create stratified training, validation, and test partitions. Fit
    preprocessing steps only on the training data to avoid data leakage.

4.  **Model training**

    -   **Feedforward Neural Network (FNN):** a neural-network
        classifier for tabular data.
    -   **XGBoost:** a gradient-boosted decision-tree classifier.

5.  **Model optimization**\
    Experiment with suitable hyperparameters, regularization, class
    weighting, and decision thresholds using training/validation data.

6.  **Model evaluation**\
    Compare models on an untouched test set.

7.  **Explainability and audit**\
    Use feature-importance analysis and, where appropriate, SHAP
    explanations. Examine potential performance differences across
    relevant groups with care.

> The exact preprocessing steps, model architecture, hyperparameters,
> and final results will be documented after experiments are completed.
> No performance scores are claimed at this stage.

## 4. Evaluation Metrics

Accuracy alone may be misleading when the target classes are imbalanced.
The project therefore plans to report:

-   **Precision:** proportion of predicted defaults that are actual
    defaults.
-   **Recall:** proportion of actual defaults detected by the model.
-   **F1-score:** harmonic mean of precision and recall.
-   **ROC-AUC:** ranking/discrimination performance across thresholds.
-   **PR-AUC:** precision-recall performance, particularly useful for
    the positive class.
-   **Confusion matrix:** counts of true/false positives and negatives.

The selected operating threshold and its trade-offs will be documented.
Threshold selection must use validation data, not the final test set.

## 5. Planned Web Application

The planned application architecture is:

-   **Frontend:** React and Tailwind CSS.
-   **Backend/API:** Flask (Python).
-   **Machine learning:** TensorFlow/Keras for FNN and XGBoost for the
    tree-based model.
-   **Model explainability:** SHAP, subject to compatibility and
    implementation results.

Planned application modules:

  -----------------------------------------------------------------------
  Module                              Purpose
  ----------------------------------- -----------------------------------
  Overview Dashboard                  Summarize dataset and model
                                      evaluation results

  Credit Risk Prediction              Submit one client record and obtain
                                      model predictions

  Model Comparison                    Compare FNN and XGBoost metrics and
                                      visualizations

  Explainable AI                      Show relevant feature contributions
                                      for supported models

  Batch Screening                     Upload a structured CSV and predict
                                      multiple records

  Model/Fairness Audit                Inspect model behavior and
                                      potential group disparities
  -----------------------------------------------------------------------

These are planned features. A feature should be marked complete only
after it has been implemented and tested.

## 6. Repository Structure

The repository is expected to evolve toward the following structure:

``` text
finrisk-ai-credit-default-prediction/
├── data/
│   ├── raw/                 # Downloaded source data (not committed)
│   └── processed/           # Generated data (not committed by default)
├── notebooks/
│   ├── 01_eda.ipynb
│   ├── 02_preprocessing.ipynb
│   ├── 03_fnn_training.ipynb
│   ├── 04_xgboost_training.ipynb
│   ├── 05_hyperparameter_tuning.ipynb
│   └── 06_model_evaluation.ipynb
├── src/
│   ├── data_loader.py
│   ├── preprocessing.py
│   ├── train_fnn.py
│   ├── train_xgboost.py
│   ├── evaluation.py
│   └── prediction.py
├── models/                  # Trained model artifacts (when generated)
├── results/                 # Metrics, plots, and experiment outputs
├── backend/                 # Flask API
├── frontend/                # React application
├── tests/
├── .gitignore
├── README.md
└── requirements.txt
```

The final structure may change as implementation progresses. Large
datasets, virtual environments, secrets, and unnecessary generated files
should not be committed.

## 7. Local Setup

The following is the intended setup. Commands and dependency versions
may be updated as the implementation is finalized.

### Prerequisites

-   Python 3.10 or newer
-   Git
-   Node.js and npm (for the React frontend)
-   A Python environment manager such as `venv` or PDM

### Clone the repository

``` bash
git clone https://github.com/<YOUR_GITHUB_USERNAME>/finrisk-ai-credit-default-prediction.git
cd finrisk-ai-credit-default-prediction
```

Replace `<YOUR_GITHUB_USERNAME>` with the GitHub account that owns the
repository.

### Set up the Python environment

Using `venv`:

``` bash
python -m venv .venv
```

Activate it on Windows:

``` powershell
.venv\Scripts\Activate.ps1
```

Activate it on macOS/Linux:

``` bash
source .venv/bin/activate
```

Install dependencies after the project's dependency file has been
created:

``` bash
pip install -r requirements.txt
```

### Set up the frontend

Once the React application has been initialized:

``` bash
cd frontend
npm install
```

The exact commands for running the Flask API, React development server,
and training pipeline will be added after those components are
implemented.

## 8. Experiment Results

Results will be added after model training and evaluation. Do not fill
this section with estimated or fabricated scores.

  Metric        FNN   XGBoost
  ----------- ----- ---------
  Accuracy      TBD       TBD
  Precision     TBD       TBD
  Recall        TBD       TBD
  F1-score      TBD       TBD
  ROC-AUC       TBD       TBD
  PR-AUC        TBD       TBD

Planned visual outputs:

-   Target-class distribution
-   Confusion matrix for each model
-   ROC and precision-recall curves
-   Training/validation history for FNN
-   Feature importance and SHAP plots, where applicable

## 9. Limitations and Responsible Use

-   This is an academic prototype, not a validated financial product.
-   The dataset is historical and geographically specific.
-   Model performance on this dataset does not establish performance on
    current applicants or other populations.
-   Demographic variables can introduce fairness and compliance
    concerns. Their use and any group-based analysis must be critically
    reviewed.
-   A prediction is an estimate from a statistical model, not proof that
    a person will default.
-   The system must not make real lending decisions without appropriate
    validation, governance, legal review, and human oversight.

## 10. References

1.  Yeh, I.-C. *Default of Credit Card Clients*. UCI Machine Learning
    Repository.\
    https://archive.ics.uci.edu/dataset/350/default-of-credit-card-clients
2.  [XGBoost Documentation](https://xgboost.readthedocs.io/)
3.  [TensorFlow Documentation](https://www.tensorflow.org/learn)
4.  [Flask Documentation](https://flask.palletsprojects.com/)
5.  [React Documentation](https://react.dev/)

------------------------------------------------------------------------

## Project Information

-   **Project name:** FinRisk AI
-   **Project title:** Credit Default Risk Prediction Using Feedforward
    Neural Network and XGBoost
-   **Course:** Machine Learning
-   **Project theme:** Economy
-   **Data type:** Tabular
-   **Institution:** Universitas Muhammadiyah Malang

**Maintainer:** `<YOUR_NAME>`\
**GitHub:**
`https://github.com/<YOUR_GITHUB_USERNAME>/finrisk-ai-credit-default-prediction`
