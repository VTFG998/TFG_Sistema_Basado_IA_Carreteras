import Papa, { parse } from 'papaparse';

export function sortDeleteDupes(arr, propiedad) {
  const uniqueArr = Array.from(new Map(arr.map((item) => [item[propiedad], item])).values());

  return uniqueArr.sort((a, b) => {
    if (a[propiedad] < b[propiedad]) {
      return -1;
    }
    if (a[propiedad] > b[propiedad]) {
      return 1;
    }
    return 0;
  });
}

export function deleteDuplicates(data) {
  const uniqueData = [];
  const seen = new Set();

  data.forEach((item) => {
    if (!seen.has(item.PK_ini)) {
      seen.add(item.PK_ini);
      uniqueData.push(item);
    }
  });

  return uniqueData;
}

export function orderMarks(resultTramos) {
  return resultTramos.map((i, index) => {
    const val = index === resultTramos.length - 1 ? parseFloat(i.PK_fin) : parseFloat(i.PK_ini);
    return { value: index, realValue: val };
  });
}

export function getTrueKeys(obj) {
  const result = [];
  for (const [key, value] of Object.entries(obj)) {
    if (value === true) {
      result.push(key);
    } else if (value && typeof value === 'object') {
      result.push(...getTrueKeys(value));
    }
  }
  return result;
}

export function getUniqueInstances(arr, key) {
  const values = arr.map((obj) => obj[key]);
  const unique = [...new Set(values)];
  return unique;
}

export function fetchVias() {
  return new Promise((resolve, reject) => {
    fetch('/assets/Data.csv')
      .then((response) => {
        if (!response.ok) {
          throw new Error('No se pudo cargar el archivo CSV');
        }
        return response.text();
      })
      .then((csvText) => {
        Papa.parse(csvText, {
          complete: (result) => {
            const vias = new Set();
            const carriles = new Set();
            const calzadas = new Set();
            const provincias = new Set();

            result.data.forEach((row) => {
              if (row.Via) vias.add(row.Via);
              if (row.Calzada) calzadas.add(row.Calzada);
              if (row.Carril) carriles.add(row.Carril);
              if (row.Provincia) provincias.add(row.Provincia);
            });
            const resVias = [...vias].sort();
            const resCarriles = [...carriles].sort();
            const resCalzadas = [...calzadas].sort();
            const resProvincias = [...provincias].sort();
            resolve({ resVias, resCarriles, resCalzadas, resProvincias });
          },
          error: (error) => {
            reject(new Error('Error al procesar el archivo CSV: ' + error.message));
          },
          header: true,
          skipEmptyLines: true,
          delimiter: ';'
        });
      })
      .catch((error) => reject(new Error('Error al cargar el archivo CSV: ' + error)));
  });
}

export function fetchTableData(filter) {
  return new Promise((resolve, reject) => {
    fetch('/assets/Data.csv')
      .then((response) => {
        if (!response.ok) {
          throw new Error('No se pudo cargar el archivo CSV');
        }
        return response.text();
      })
      .then((csvText) => {
        Papa.parse(csvText, {
          complete: (result) => {
            const rowsTemp = [];
            const seenVias = new Set();
            result.data.forEach((row, index) => {
              const key = row.Via;
              if (filter !== null) {
                if (
                  (filter.provincia === '' || row.Provincia === filter.provincia) &&
                  (filter.via === '' || row.Via === filter.via) &&
                  (filter.calzada === '' || row.Calzada === filter.calzada) &&
                  (filter.carril === '' || row.Carril === filter.carril)
                ) {
                  if (!seenVias.has(key)) {
                    const id = index + 1;
                    const tableRow = createInitialTableData(
                      row.Via,
                      row.Calzada,
                      row.Carril,
                      row.Provincia,
                      id
                    );
                    rowsTemp.push(tableRow);
                    seenVias.add(key);
                  } else {
                    const addRow = rowsTemp.find((row) => row.via === key);
                    if (addRow) {
                      if (row.Calzada && !addRow.calzada.includes(row.Calzada)) {
                        addRow.calzada = addRow.calzada
                          ? addRow.calzada.concat(` / ${row.Calzada}`)
                          : row.Calzada;
                      }
                      if (row.Carril && !addRow.carril.includes(row.Carril)) {
                        addRow.carril = addRow.carril
                          ? addRow.carril.concat(` / ${row.Carril}`)
                          : row.Carril;
                      }
                      if (row.Provincia && !addRow.provincia.includes(row.Provincia)) {
                        addRow.provincia = addRow.provincia
                          ? addRow.provincia.concat(` / ${row.Provincia}`)
                          : row.Provincia;
                      }
                    }
                  }
                }
              }
            });
            const resRows = [...rowsTemp];
            resolve(resRows);
          },
          error: (error) => {
            reject(new Error('Error al procesar el archivo CSV: ' + error.message));
          },
          header: true,
          skipEmptyLines: true,
          delimiter: ';'
        });
      })
      .catch((error) => console.error('Error al cargar el archivo CSV:', error));
  });
}

export function changeMarks(viaData) {
  return new Promise((resolve, reject) => {
    fetch('/assets/Data.csv')
      .then((response) => {
        if (!response.ok) {
          throw new Error('No se pudo cargar el archivo CSV');
        }
        return response.text();
      })
      .then((csvText) => {
        Papa.parse(csvText, {
          complete: (result) => {
            let resultVias = [];
            let resultTramos = [];
            result.data.forEach((row) => {
              if (row.Via === viaData.via) {
                resultVias.push(row);
                resultTramos.push({ PK_ini: row.PK_ini, PK_fin: row.PK_fin });
              }
            });
            resultTramos = deleteDuplicates(resultTramos);
            const selectedVias = [...resultVias];
            const aux = orderMarks(resultTramos);
            const minValue = aux[0].value;
            const maxValue = aux[aux.length - 1].value;
            const marks = aux;
            resolve({ selectedVias, minValue, maxValue, marks });
          },
          error: (error) => {
            reject(new Error('Error al procesar el archivo CSV: ' + error.message));
          },
          header: true,
          skipEmptyLines: true,
          delimiter: ';'
        });
      })
      .catch((error) => console.error('Error al cargar el archivo CSV:', error));
  });
}

export function fetchTramos(dataTramos, columns) {
  return new Promise((resolve, reject) => {
    fetch('/assets/Data_Second.csv')
      .then((response) => {
        if (!response.ok) {
          throw new Error('No se pudo cargar el archivo CSV');
        }
        return response.text();
      })
      .then((csvText) => {
        Papa.parse(csvText, {
          complete: (result) => {
            const resData = [];
            const setCalzadas = new Set(getNumbers(dataTramos.calzada));
            const setCarriles = dataTramos.carril ? new Set(getNumbers(dataTramos.carril)) : null;
            result.data.forEach((row, index) => {
              const cumpleCarril = setCarriles ? setCarriles.has(parseFloat(row.Carril)) : true;


              if (index < 36) {
                console.log(setCarriles, row.Carril);
              }
              if (
                parseFloat(row.Pk_ini) >= dataTramos.PK_ini &&
                parseFloat(row.Pk_fin) <= dataTramos.PK_fin &&
                row.Via === dataTramos.via &&
                setCalzadas.has(parseFloat(row.Calzada)) &&
                cumpleCarril
              ) {
                const obj = { id: index };
                columns.forEach((col) => {
                  obj[col.id] = row[col.id];
                });
                obj.pk_ini = row.Pk_ini;
                obj.pk_fin = row.Pk_fin;
                resData.push(obj);
              }
            });
            resolve(resData);
          },
          error: (error) => {
            reject(new Error('Error al procesar el archivo CSV: ' + error.message));
          },
          header: true,
          skipEmptyLines: true,
          delimiter: ';'
        });
      })
      .catch((error) => reject(new Error('Error al cargar el archivo CSV: ' + error)));
  });
}

export function fetchAuscultaciones(dataTramos, columns) {
  return new Promise((resolve, _) => {
    const nombreVia = dataTramos.via;
    fetch(`/assets/auscultaciones/${nombreVia}.csv`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('No se pudo cargar el archivo CSV');
        }
        return response.text();
      })
      .then((csvText) => {
        Papa.parse(csvText, {
          complete: (result) => {
            let resData = [];
            const setCalzadas = new Set(getNumbers(dataTramos.calzada));
            const setCarriles = dataTramos.carril ? new Set(getNumbers(dataTramos.carril)) : null;
            result.data.forEach((row, index) => {
              const cumpleCarril = setCarriles ? setCarriles.has(parseFloat(row.Carril)) : true;
              if (
                parseFloat(row.PkInicial) >= dataTramos.PK_ini &&
                parseFloat(row.PkFinal) <= dataTramos.PK_fin &&
                setCalzadas.has(parseFloat(row.Calzada)) &&
                cumpleCarril
              ) {
                const obj = { id: index };
                columns.forEach((col) => {
                  obj[col.id] = row[col.id];
                });
                obj.PkInicial = row.PkInicial;
                obj.PkFinal = row.PkFinal;
                obj.PkInicialDist = row.PkInicialDist;
                obj.PkFinalDist = row.PkFinalDist;
                resData.push(obj);
              }
            });
            resolve(resData);
          },
          header: true,
          delimiter: ';'
        });
      });
  });
}

export function createInitialTableData(via, calzada, carril, provincia, id) {
  return { via, calzada, carril, provincia, id };
}

export function updateColumns(secondFilter, tramoColumns) {
  return new Promise((resolve, _) => {
    const trueKeys = Object.values(secondFilter).flatMap((filterObj) =>
      Object.entries(filterObj)
        .filter(([_, value]) => value === true)
        .map(([key]) => key)
    );
    const aux = tramoColumns.filter((col) => trueKeys.includes(col.id));
    aux.unshift(tramoColumns[4]);
    aux.unshift(tramoColumns[3]);
    aux.unshift(tramoColumns[2]);
    aux.unshift(tramoColumns[1]);
    aux.unshift(tramoColumns[0]);
    resolve(aux);
  });
}

export function updateAuscultationsColumns(auscultationsFilter, auscultationsColumns) {
  return new Promise((resolve, _) => {
    const trueKeys = Object.entries(auscultationsFilter)
      .filter(([_, value]) => value === true)
      .map(([key]) => key);
    const aux = auscultationsColumns.filter((col) => trueKeys.includes(col.id));
    aux.unshift(auscultationsColumns[6]);
    aux.unshift(auscultationsColumns[5]);
    aux.unshift(auscultationsColumns[4]);
    aux.unshift(auscultationsColumns[3]);
    aux.unshift(auscultationsColumns[2]);
    aux.unshift(auscultationsColumns[1]);
    aux.unshift(auscultationsColumns[0]);
    resolve(aux);
  });
}

export function createTramosData(
  id,
  provincia,
  via,
  calzada,
  carril,
  ancho_calzada,
  ancho_arcen_dcho,
  ancho_arcen_izq,
  naturaleza_tramo,
  prof_nvl_freatico,
  seccion_transversal,
  observaciones,
  ini_fecha,
  ini_clasificacion_firme,
  ini_seccion_normativa,
  ini_seccion_no_normalizada,
  ini_descripcion_paquete_firme,
  current_fecha,
  current_descripcion_paquete_firme,
  current_observaciones,
  last_fecha,
  last_descripcion_tratamiento,
  last_descripcion_paquete_firme,
  pen_fecha,
  pen_descripcion_tratamiento,
  pen_descripcion_paquete_firme,
  ant_fecha,
  ant_descripcion_tratamiento,
  ant_descripcion_paquete_firme,
  cat_trafico_2018,
  cat_trafico_2019
) {
  return {
    id,
    provincia,
    via,
    calzada,
    carril,
    ancho_calzada,
    ancho_arcen_dcho,
    ancho_arcen_izq,
    naturaleza_tramo,
    prof_nvl_freatico,
    seccion_transversal,
    observaciones,
    ini_fecha,
    ini_clasificacion_firme,
    ini_seccion_normativa,
    ini_seccion_no_normalizada,
    ini_descripcion_paquete_firme,
    current_fecha,
    current_descripcion_paquete_firme,
    current_observaciones,
    last_fecha,
    last_descripcion_tratamiento,
    last_descripcion_paquete_firme,
    pen_fecha,
    pen_descripcion_tratamiento,
    pen_descripcion_paquete_firme,
    ant_fecha,
    ant_descripcion_tratamiento,
    ant_descripcion_paquete_firme,
    cat_trafico_2018,
    cat_trafico_2019
  };
}

export function getNumbers(str) {
  const matches = str.match(/[+-]?\d+(?:\.\d+)?/g);
  return matches ? matches.map(Number) : [];
}

export function getGraphData1(selectorData, dataTramos) {
  return new Promise((resolve, _) => {
    const nombreVia = dataTramos.via;
    fetch(`/assets/auscultaciones/${nombreVia}.csv`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('No se pudo cargar el archivo CSV');
        }
        return response.text();
      })
      .then((csvText) => {
        const selectedV = selectorData.id;
        Papa.parse(csvText, {
          complete: (result) => {
            const resData = [];
            const setCalzadas = new Set(getNumbers(dataTramos.calzada));
            const setCarriles = dataTramos.carril ? new Set(getNumbers(dataTramos.carril)) : null;
            result.data.forEach((row) => {
              const cumpleCarril = setCarriles ? setCarriles.has(parseFloat(row.Carril)) : true;
              if (
                parseFloat(row.PkInicial) >= dataTramos.PK_ini &&
                parseFloat(row.PkFinal) <= dataTramos.PK_fin &&
                setCalzadas.has(parseFloat(row.Calzada)) &&
                cumpleCarril
              ) {
                const iriMax = row.iri_max ? parseFloat(row.iri_max.replace(',', '.')) : null;
                const auxV = row[selectedV] ? parseFloat(row[selectedV].replace(',', '.')) : null;
                if (auxV !== null && iriMax !== null) {
                  resData.push({ iriMax, auxV });
                }
              }
            });
            resolve([{ name: 'Iri', data: resData }]);
          },
          header: true,
          delimiter: ';'
        });
      });
  });
}

export function getGraphData2(dataTramos) {
  return new Promise((resolve, _) => {
    fetch(`/assets/CSV_Grafica3_bueno.csv`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('No se pudo cargar el archivo CSV');
        }
        return response.text();
      })
      .then((csvText) => {
        Papa.parse(csvText, {
          complete: (result) => {
            const uAData = [];
            const pAData = [];
            const aAData = [];

            const setCalzadas = new Set(getNumbers(dataTramos.calzada));
            const setCarriles = dataTramos.carril ? new Set(getNumbers(dataTramos.carril)) : null;

            result.data.forEach((row, index) => {
              if (!row.Via) return;

              const pkIni = parseFloat(row.Pk_ini?.replace(',', '.'));
              const pkFin = parseFloat(row.Pk_fin?.replace(',', '.'));
              const calzada = parseFloat(row.Calzada);
              const carril = row.Carril ? parseFloat(row.Carril) : null;

              if (row.Via !== dataTramos.via) return;

              if (isNaN(pkIni) || pkIni < dataTramos.PK_ini || pkIni > dataTramos.PK_fin) return;

              if (!setCalzadas.has(calzada)) return;

              if (setCarriles && carril !== null && !setCarriles.has(carril)) return;

              const Pk = pkIni;

              const fUa = parsearFecha(row.Fecha_ua);
              if (fUa) uAData.push({ Pk, fUa });

              const fPa = parsearFecha(row.Fecha_pa);
              if (fPa) pAData.push({ Pk, fPa });

              const fAa = parsearFecha(row.Fecha_aa);
              if (fAa) aAData.push({ Pk, fAa });
            });

            const fechasUnicasFUa = [
              ...new Set(uAData.map((d) => d.fUa.toLocaleDateString('es-ES')))
            ].sort();
            const fechasUnicasFPa = [
              ...new Set(pAData.map((d) => d.fPa.toLocaleDateString('es-ES')))
            ].sort();
            const fechasUnicasFAa = [
              ...new Set(aAData.map((d) => d.fAa.toLocaleDateString('es-ES')))
            ].sort();
            console.log('Fechas únicas fUa:', fechasUnicasFUa);
            console.log('Fechas únicas fPa:', fechasUnicasFPa);
            console.log('Fechas únicas fAa:', fechasUnicasFAa);

            resolve({ uAData, pAData, aAData });
          },
          header: true,
          delimiter: ','
        });
      });
  });
}



export function formatoCorto(iso, timeZone = 'Europe/Madrid', locale = 'es-ES') {
  const d = new Date(iso);
  if (isNaN(d)) throw new Error('Fecha inválida');
  return new Intl.DateTimeFormat(locale, {
    timeZone,
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour12: false
  }).format(d);
}

export function parsearFecha(str) {
  if (!str || str.trim() === '') return null;
  const [dia, mes, año] = str.split('/');
  return new Date(año, mes - 1, dia);
}
