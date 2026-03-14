import os
from dotenv import load_dotenv
from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
import numpy as np
import pandas as pd
import mysql.connector
from pycaret.regression import load_model, predict_model
import logging

logging.basicConfig(level=logging.INFO)

BASE_DIR = os.path.dirname(__file__)
load_dotenv(os.path.join(BASE_DIR, ".env"))

app = FastAPI()

app.add_middleware(
	CORSMiddleware,
	allow_origins=["*"],
	allow_methods=["*"],
	allow_headers=["*"],
)

pool = mysql.connector.pooling.MySQLConnectionPool(
	pool_name="TFG",
	pool_size=10,
	host=os.getenv("DB_HOST"),
	port=int(os.getenv("DB_PORT", "3306")),
	user=os.getenv("DB_USER"),
	password=os.getenv("DB_PASSWORD"),
	database=os.getenv("DB_NAME"),
)


model = load_model('Modelo_post_quitado')

def fetch_data(id_seg_hm=None, days=None):
	query = (
		"SELECT * FROM TFG.Tuplas_IRI WHERE id_Seg_hm="
	)
	id_s= str(id_seg_hm)
	query += id_s
	
	cnx = pool.get_connection()
	cursor = cnx.cursor()
	cursor.execute(query)
	results = cursor.fetchall()
	c = [desc[0] for desc in cursor.description]
	df = pd.DataFrame(results, columns=c)
	df = df.drop(columns=["id_seg_hm", "id_segmento", "id_indicadores", "id_carretera", "R10mm_CUM", "R20mm_CUM", "R50mm_CUM", "R100mm_CUM", "R200mm_CUM", "CDD_CUM", "CWD_CUM", "PRCPTOT_CUM", "TOTAL_PRECIP_CUM", "FD_CUM", "SU_CUM", "ID_CUM", "TR_CUM", "Tx35_CUM", "AVG_ANN_TEMP_CUM"])
	cnx.close()
	df["days"]=days
	return df


@app.get("/api/prediction")
def get_prediction(
	id_seg_hm: int,
	days: int
):
	rows = fetch_data(id_seg_hm, days)
	df_prediction = predict_model(model, data=rows)
	prediction_value = df_prediction['prediction_label'].iloc[0]
	if prediction_value < 0:
		prediction_value = 0
	return prediction_value
