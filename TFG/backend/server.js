const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const {
  filterData,
  getUniqueFilter,
  getMarks,
  handleSecondTableData,
  formatColumns,
  splitBySlash
} = require('./utils');

const app = express();
const allowedOrigins = [
  'http://127.0.0.1:5173',
  'http://localhost:5173',
  'http://127.0.0.1:5174',
  'http://localhost:5174'
];
const corsOptions = {
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Client']
};

app.use(cors(corsOptions));
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (!origin || allowedOrigins.indexOf(origin) !== -1) {
    if (origin) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
    }
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
    const reqHeaders = req.headers['access-control-request-headers'];
    if (reqHeaders) {
      res.setHeader('Access-Control-Allow-Headers', reqHeaders);
    } else {
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Client');
    }
  }
  next();
});
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10
});

async function pingDb() {
  const conn = await pool.getConnection();
  try {
    await conn.ping();
    return true;
  } finally {
    conn.release();
  }
}

app.get('/health', async (_req, res) => {
  try {
    await pingDb();
    res.status(200).json({ status: 'ok', db: 'connected' });
  } catch (err) {
    console.error('Health check DB failed:', err.message || err);
    res.status(503).json({ status: 'unavailable', db: 'disconnected', error: err.message });
  }
});

app.get('/api/vias', async (req, res) => {
  const { provincia, carretera, carril, calzada } = req.query;
  let sql = 'SELECT Provincia, Carretera, Carril, Calzada FROM TFG.Datos_iri WHERE 1=1';
  const params = [];

  if (provincia !== undefined && provincia !== '') {
    sql += ' AND Provincia = ?';
    params.push(provincia);
  }
  if (carretera !== undefined && carretera !== '') {
    sql += ' AND Carretera = ?';
    params.push(carretera);
  }
  if (carril !== undefined && carril !== '') {
    sql += ' AND Carril = ?';
    params.push(carril);
  }
  if (calzada !== undefined && calzada !== '') {
    sql += ' AND Calzada = ?';
    params.push(calzada);
  }

  sql += ' ORDER BY id_carretera ASC';
  try {
    const [rows] = await pool.query(sql, params);
    res.json(filterData(rows, req.query));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error consultando la base de datos' });
  }
});

app.get('/api/filterData', async (_req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT Provincia, Calzada, Carretera, Carril FROM TFG.Datos_iri '
    );
    res.json(getUniqueFilter(rows));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error consultando la base de datos' });
  }
});

app.get('/api/marks', async (req, res) => {
  const { calzada, carril, provincia, via } = req.query;
  const params = [];
  try {
    let sql = 'SELECT id_carretera FROM TFG.Carretera WHERE via = ?';
    if (provincia != '') {
      sql += ' AND provincia = ?';
      params.push(provincia);
    }
    const [aux] = await pool.query(sql, [via, ...params]);
    const ids = aux.map((x) => x.id_carretera);
    const min = Math.min(...ids);
    const max = Math.max(...ids);
    const [rows] = await pool.query(
      'SELECT pk_ini, pk_fin FROM TFG.Segmentos WHERE id_carretera BETWEEN ? AND ?',
      [min, max]
    );
    res.json(getMarks(rows, ids));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error consultando la base de datos' });
  }
});

const normalizaSegmento = (seg) => ({
  pk_ini: seg['01_pk_ini'],
  pk_fin: seg['02_pk_fin'],
  calzada: seg.calzada,
  carril: seg.carril,
  calzada_ancho: seg.calzada_ancho,
  arcen_dcho_ancho: seg.arcen_dcho_ancho,
  arcen_izqd_ancho: seg.arcen_izqd_ancho,
  naturaleza_tramo: seg.naturaleza_tramo,
  prof_nivel_freatico: seg.prof_nivel_freatico,
  sec_transv_mas_repr: seg.sec_transv_mas_repr,
  observaciones: seg.observaciones
});

app.get('/api/secondTable', async (req, res) => {
  const { dataTramos, columns } = req.query;
  try {
    const sql = `SELECT
  c.id_carretera,
  c.provincia,
  COALESCE(s.segmentos, JSON_ARRAY()) AS segmentos,
  COALESCE(fa.firme_actual, JSON_ARRAY()) AS firme_actual,
  COALESCE(fi.firme_inicial, JSON_ARRAY()) AS firme_inicial,
  COALESCE(dt.datos_tiempo, JSON_ARRAY()) AS datos_tiempo
FROM TFG.Carretera c

LEFT JOIN (
  SELECT
    id_carretera,
    JSON_ARRAYAGG(
      JSON_OBJECT(
        '01_pk_ini', pk_ini,
        '02_pk_fin', pk_fin,
        'calzada', calzada,
        'carril', carril,
        'calzada_ancho', calzada_ancho,
        'arcen_dcho_ancho', arcen_dcho_ancho,
        'arcen_izqd_ancho', arcen_izqd_ancho,
        'naturaleza_tramo', naturaleza_tramo,
        'prof_nivel_freatico', prof_nivel_freatico,
        'sec_transv_mas_repr', sec_transv_mas_repr,
        'observaciones', observaciones
      )
    ) AS segmentos
  FROM TFG.Segmentos
  GROUP BY id_carretera
) s USING (id_carretera)

LEFT JOIN (
  SELECT
    id_carretera,
    JSON_ARRAYAGG(
      JSON_OBJECT(
        'fecha_exacta_act', fecha_exacta_act,
        'clasificacion_firme_act', clasificacion_firme_act,
        'desc_paquete_firme_act', desc_paquete_firme_act,
        'observaciones_act', observaciones_act
      )
    ) AS firme_actual
  FROM TFG.Firme_act
  GROUP BY id_carretera
) fa USING (id_carretera)

LEFT JOIN (
  SELECT
    id_carretera,
    JSON_ARRAYAGG(
      JSON_OBJECT(
        'fecha_exacta_ini', fecha_exacta_ini,
        'descripcion_ini', descripcion_ini,
        'clasificacion_firme_ini', clasificacion_firme_ini,
        'seccion_normativa_ini', seccion_normativa_ini,
        'seccion_no_normalizada_ini', seccion_no_normalizada_ini,
        'observaciones_ini', observaciones_ini
      )
    ) AS firme_inicial
  FROM TFG.Firme_inicial
  GROUP BY id_carretera
) fi USING (id_carretera)

LEFT JOIN (
  SELECT
    id_carretera,
    JSON_ARRAYAGG(
      JSON_OBJECT(
        'categ_traf_18', categ_traf_18,
        'categ_traf_19', categ_traf_19
      )
    ) AS datos_tiempo
  FROM TFG.Datos_en_tiempo
  GROUP BY id_carretera
) dt USING (id_carretera)

WHERE c.via = ?
    ORDER BY c.id_carretera;`;
    const [rows] = await pool.query(sql, [JSON.parse(dataTramos).via]);
    const formattedRows = rows.map((r) => ({
      ...r,
      segmentos: r.segmentos.map(normalizaSegmento)
    }));
    let handledRows = handleSecondTableData(formattedRows).flat();

    const firstFilter = req.query.firstFilter ? JSON.parse(req.query.firstFilter) : {};
    if (firstFilter.calzada) {
      handledRows = handledRows.filter((r) => String(r.calzada) === String(firstFilter.calzada));
    }
    if (firstFilter.carril) {
      handledRows = handledRows.filter((r) => String(r.carril) === String(firstFilter.carril));
    }
    if (firstFilter.provincia) {
      handledRows = handledRows.filter(
        (r) => String(r.provincia) === String(firstFilter.provincia)
      );
    }

    const resultRows = formatColumns(handledRows, JSON.parse(columns));
    res.json(resultRows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error consultando la base de datos' });
  }
});

app.get('/api/ausc', async (req, res) => {
  const { dataTramos, columns } = req.query;
  try {
    const parsedTramos = JSON.parse(dataTramos);
    const firstFilter = req.query.firstFilter ? JSON.parse(req.query.firstFilter) : {};

    const provincias = firstFilter.provincia
      ? [firstFilter.provincia]
      : splitBySlash(parsedTramos.provincia);
    const carriles = firstFilter.carril ? [firstFilter.carril] : splitBySlash(parsedTramos.carril);
    const calzadas = firstFilter.calzada
      ? [firstFilter.calzada]
      : splitBySlash(parsedTramos.calzada);

    const [rows] = await pool.query(
      `SELECT id_seg_hm, PkInicial, PkInicialDist, PkFinal, PkFinalDist, Provincia, Carretera, Calzada, Carril, IriMax, Rodera, Mpd, 
      Crt, Deflexion, DTemperatura, D2, Fisuracion, FechaCrt, FechaRegularidadSuperficial, FechaFisuracion, FechaDeflexiones, 
      RegularidadLongitudinal, RegularidadTransversal, ResistenciaDeslizamiento, MacroTextura, CapacidadPortante, 
      IndiceFisuracion, IndiceSeguridad, IndiceConfort, IndiceEstructural, IndiceGlobal 
      FROM TFG.Datos_iri  
      WHERE PKInicial >= ?  AND PKFinal <= ? AND Provincia IN (?) AND Carril IN (?) AND Calzada IN (?) AND Carretera = ?`,
      [parsedTramos.PK_ini, parsedTramos.PK_fin, provincias, carriles, calzadas, parsedTramos.via]
    );
    const formattedRows = formatColumns(rows, JSON.parse(columns));
    formattedRows.forEach((fr, i) => {
      fr.id_seg_hm = rows[i]?.id_seg_hm ?? rows[i]?.ID_SEG_HM ?? null;
    });
    res.json(formattedRows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error consultando la base de datos' });
  }
});

app.get('/api/graph1', async (req, res) => {
  const { dataTramos, selectorData } = req.query;
  try {
    const [rows] = await pool.query(
      `SELECT IriMax, ${JSON.parse(selectorData).id}
      FROM TFG.Datos_iri
      WHERE PKInicial >= ${JSON.parse(dataTramos).PK_ini}  AND PKFinal <= ${
        JSON.parse(dataTramos).PK_fin
      } AND Provincia IN (?) AND Carril IN (${splitBySlash(
        JSON.parse(dataTramos).carril
      )}) AND Calzada IN (${splitBySlash(JSON.parse(dataTramos).calzada)}) AND Carretera = ?`,
      [splitBySlash(JSON.parse(dataTramos).provincia), JSON.parse(dataTramos).via]
    );
    let secondAttribute = Object.keys(rows[0])[1];
    const formatedRows = await new Promise((resolve) => {
      const result = rows.map((item) => {
        item.IriMax = parseFloat(item.IriMax);
        item.auxV = parseFloat(item[secondAttribute]);
        delete item[secondAttribute];
        return item;
      });
      resolve(result);
    });
    res.json(formatedRows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error consultando la base de datos' });
  }
});

app.get('/api/graph3', async (req, res) => {
  const { dataTramos, selectorData } = req.query;
  try {
    const [rows] = await pool.query(
      `SELECT PkInicial, PKInicialDist, ${JSON.parse(selectorData).id}
      FROM TFG.Datos_iri
      WHERE PKInicial >= ${JSON.parse(dataTramos).PK_ini}  AND PKFinal <= ${
        JSON.parse(dataTramos).PK_fin
      } AND Provincia IN (?) AND Carril IN (${splitBySlash(
        JSON.parse(dataTramos).carril
      )}) AND Calzada IN (${splitBySlash(JSON.parse(dataTramos).calzada)}) AND Carretera = ?`,
      [splitBySlash(JSON.parse(dataTramos).provincia), JSON.parse(dataTramos).via]
    );

    let keyIndex = Object.keys(rows[0])[2];
    const formatedRows = rows.map(({ PkInicial, PKInicialDist, [keyIndex]: rowKey }) => {
      const auxV = Number(rowKey);
      const PK = Number(PkInicial) + Number(PKInicialDist) / 1000;
      return { auxV, PK };
    });
    res.json(formatedRows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error consultando la base de datos' });
  }
});

const port = Number(process.env.PORT) || 4000;
app.listen(port, () => console.log(`API en http://localhost:${port}`));
