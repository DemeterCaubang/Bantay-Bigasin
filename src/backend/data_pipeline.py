import sqlite3
import pandas as pd

### 1. Connect to the database and make it a method
def get_cleaned_rice_data(table_name="imported_rice_data"): #make table_name dynamic in next iteration

    try:
        conn = sqlite3.connect("predicting-rice-prices.db")
        print("🛢️ Connected successfully!")
    except sqlite3.Error as e:
        print("🛢️ Connection failed:", e)
        return None

    query = f"SELECT * FROM [{table_name}] ORDER BY Date ASC;"

    df = pd.read_sql_query(query, conn)
    conn.close()
    return df

### 2. Make a dataframe from the database method
df = get_cleaned_rice_data()

#Saving a copy of the raw data
#df.to_csv("Imported_Rice_Prices_Raw.csv", index=False)

# Confirm column names in in dataframe
print(df.head())
print(df.columns)

### 3. Data format conversion

# Convert Date column to datetime if needed
df['Date'] = pd.to_datetime(df['Date'])

# Convert N/A and 0 strings and the number 0 into real missing values that pd can detect
df = df.replace(["N/A", "0", 0, 0.0], None)

### 4. Fill missing values using LOCF (Last Observation Carried Forward) using Forward Fill (ffill) and Backward Fill (bfill) method 

# Check missing values BEFORE filling
print("Missing values before filling:")
print(df.isnull().sum())

# Create a list of just your price columns
price_columns = ["Special_PHP_kg", "Premium_PHP_kg", "Well-Milled_PHP_kg", "Regular-Milled_PHP_kg"]

# Applying forward fill to all of the rows at once
df[price_columns] = df[price_columns].ffill().bfill()

# Check missing values AFTER filling
print("\nForward fill applied! Missing values after filling:")
print(df.isnull().sum())

### 5. Save the dataset for double checking cleaned values
df.to_csv("Imported_Rice_Prices_Cleaned.csv", index=False)

### 6. Send cleaned version message to console
print("\nCleaned file saved as 'Imported_Rice_Prices_Cleaned.csv'")