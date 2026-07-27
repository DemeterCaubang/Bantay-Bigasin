#Loading libraries for linear regression

import pandas as pd
import numpy as np
import plotly
import matplotlib.pyplot as plt
import statsmodels.api as sm
from sklearn import linear_model
from statsmodels.tsa.stattools import acf

def train_SLR_model(df):
    #Isolate the independent variable from the dataset
    new_df = df[['Date']]
    print(new_df.head())

    #Isolate the dependent variable from the dataset
    price = df[['Special_PHP_kg']] #make it dynamic later on
    print(price.head())

    # Create linear regression object
    reg = linear_model.LinearRegression()
    reg.fit(new_df,price)

    # Display results
    reg.coef_
    reg.intercept_
    reg.score(new_df,price)

    return df

def eval_SLR_model(df):
    y = df['Special_PHP_kg']
    print(y.head())

    X = sm.add_constant(df['Date'])
    print(X.head())

    model = sm.OLS(y, X).fit()
    summary = print(model.summary())
    
    return summary

    '''
    # Calculate Residuals (Estimation Accuracy)
    residuals = y - predictions
    
    # Calculate Autocorrelation (ACF) coefficients up to 10 lags
    acf_coefficients = acf(residuals, nlags=10, fft=True).tolist()
    
    return {
        "dates": df['date'].tolist(),
        "actual_prices": y.tolist(),
        "predictions": predictions.tolist(),
        "future_predictions": future_predictions.tolist(),
        "residuals": residuals.tolist(),
        "acf": acf_coefficients
    }
    '''
    
# Test code to make sure Day 2 works!
if __name__ == "__main__":
    print("🧠 Fetching clean data and training model...")
    from data_pipeline import get_cleaned_rice_data
    eval_SLR_model(get_cleaned_rice_data)
    
    '''
    print("✅ Model trained successfully!")
    print(f"Residuals Sample (First 3): {results['residuals'][:3]}")
    print(f"Autocorrelation coefficients (ACF): {results['acf']}")
    '''