function filterData(data, params) {
  const { provincia, carretera, carril, calzada } = params;
  const res = [];
  const rowsTemp = [];
  const seenVias = new Set();

  data.forEach((row, index) => {
    const key = row.Carretera;
    if (!seenVias.has(key)) {
      const tableRow = {
        via: row.Carretera,
        calzada: row.Calzada != null ? String(row.Calzada) : '',
        carril: row.Carril != null ? String(row.Carril) : '',
        provincia: row.Provincia != null ? String(row.Provincia) : '',
        id: index + 1
      };
      rowsTemp.push(tableRow);
      seenVias.add(key);
    } else {
      const addRow = rowsTemp.find((row) => row.via === key);
      if (addRow) {
        if (row.Calzada != null && !String(addRow.calzada).includes(String(row.Calzada))) {
          addRow.calzada = addRow.calzada
            ? `${addRow.calzada} / ${row.Calzada}`
            : String(row.Calzada);
        }
        if (row.Carril != null && !String(addRow.carril).includes(String(row.Carril))) {
          addRow.carril = addRow.carril ? `${addRow.carril} / ${row.Carril}` : String(row.Carril);
        }
        if (row.Provincia != null && !String(addRow.provincia).includes(String(row.Provincia))) {
          addRow.provincia = addRow.provincia
            ? `${addRow.provincia} / ${row.Provincia}`
            : String(row.Provincia);
        }
      }
    }
  });
  res.push([...rowsTemp]);

  return res;
}

function getUniqueFilter(data) {
  const vias = new Set();
  const carriles = new Set();
  const calzadas = new Set();
  const provincias = new Set();
  data.forEach((row) => {
    if (row.Carretera) vias.add(row.Carretera);
    if (row.Calzada) calzadas.add(row.Calzada);
    if (row.Carril) carriles.add(row.Carril);
    if (row.Provincia) provincias.add(row.Provincia);
  });
  const resVias = [...vias].sort();
  const resCarriles = [...carriles].sort();
  const resCalzadas = [...calzadas].sort();
  const resProvincias = [...provincias].sort();
  return { resVias, resCarriles, resCalzadas, resProvincias };
}

function getMarks(data, ids) {}

function handleSecondTableData(data) {
  const res = [];
  data.forEach((row, index) => {
    const resRow = [];
    const id = row.id_carretera;
    const provincia = row.provincia;
    const nSeg = row.segmentos.length;
    for (let i = 0; i < nSeg; i++) {
      const resResRow = {
        id: id,
        provincia: provincia,
        ...row.segmentos[i],
        ...row.firme_actual[i],
        ...row.firme_inicial[i],
        ...row.datos_tiempo[i]
      };
      resRow.push(resResRow);
    }
    res.push(resRow);
  });
  return res;
}

function formatColumns(rows, columns) {
  if (!Array.isArray(rows)) return [];

  const getField = (row, key) => {
    if (row == null) return undefined;
    if (Object.prototype.hasOwnProperty.call(row, key)) return row[key];
    const lower = key.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(row, lower)) return row[lower];
    const upper = key.toUpperCase();
    if (Object.prototype.hasOwnProperty.call(row, upper)) return row[upper];
    const cap = key.charAt(0).toUpperCase() + key.slice(1);
    if (Object.prototype.hasOwnProperty.call(row, cap)) return row[cap];
    return undefined;
  };

  return rows.map((row, index) => {
    const obj = { id: index };

    if (Array.isArray(columns)) {
      columns.forEach((col) => {
        if (!col || typeof col.id !== 'string') return;
        obj[col.id] = getField(row, col.id);
      });
    } else {
      Object.keys(row || {}).forEach((k) => (obj[k] = row[k]));
    }

    obj.pk_ini =
      getField(row, 'pk_ini') ??
      getField(row, 'Pk_ini') ??
      getField(row, 'PK_ini') ??
      getField(row, '01_pk_ini');
    obj.pk_fin =
      getField(row, 'pk_fin') ??
      getField(row, 'Pk_fin') ??
      getField(row, 'PK_fin') ??
      getField(row, '02_pk_fin');

    return obj;
  });
}

function splitBySlash(s) {
  if (typeof s !== 'string') return [];
  return s
    .trim()
    .split(/\s*\/\s*/)
    .map((x) => x.trim())
    .filter(Boolean);
}

module.exports = {
  filterData,
  getUniqueFilter,
  getMarks,
  handleSecondTableData,
  formatColumns,
  splitBySlash
};
