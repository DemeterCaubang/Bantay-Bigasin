# backend/data_pipeline.py
import sqlite3
import pandas as pd

# 💡 ADDED A PARAMETER: table_name defaults to 'imported_rice_data' if you don't specify it
def get_imported_rice_data(table_name="imported_rice_data"):

# CHECK IF DATABASE CONNECTION IS WORKING
    # Establish SQLite connection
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