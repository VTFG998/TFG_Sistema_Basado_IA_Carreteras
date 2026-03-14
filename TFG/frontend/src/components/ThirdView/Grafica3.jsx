import { useEffect, useState } from 'react';
import {
  VictoryAxis,
  VictoryChart,
  VictoryLine,
  VictoryTooltip,
  VictoryTheme,
  VictoryCursorContainer,
  LineSegment
} from 'victory';
import { Autocomplete, FormControl, InputLabel, Paper, TextField, Box } from '@mui/material';
import { graph1 } from '../../auxData.config';
import _ from 'lodash';
import axios from 'axios';

function Grafica3() {
  const [graphData, setGraphData] = useState([{ name: '', data: [] }]);
  const [selectorData, setSelectorData] = useState(null);

  useEffect(() => {
    const dataTramos = JSON.parse(sessionStorage.getItem('dataTramos'));

    axios
      .get('http://localhost:4000/api/graph3', {
        params: {
          dataTramos: JSON.stringify(dataTramos),
          selectorData: JSON.stringify(selectorData)
        }
      })
      .then((res) => {
        setGraphData(res.data);
        console.log('Graph3 data fetched:', res.data);
      })
      .catch((err) => {
        console.error('API is not reachable:', err.message || err);
      });
  }, [selectorData]);

  return (
    <Paper
      sx={{
        width: '100%',
        height: '100%',
        border: '1px solid #d9d9d9',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: 2, marginRight: 2 }}>
        <FormControl sx={{ width: '45%', alignSelf: 'flex-end' }} margin="normal">
          <InputLabel id="auscultaciones"></InputLabel>
          <Autocomplete
            id="auscultaciones"
            options={graph1}
            disableClearable
            onChange={(e, value) => {
              setSelectorData(value);
            }}
            getOptionLabel={(option) => option.name}
            renderInput={(params) => (
              <TextField {...params} label="Seleccione la variable" placeholder="" />
            )}
          />
        </FormControl>
      </Box>
      <Box>
        <VictoryChart
          theme={VictoryTheme.clean}
          containerComponent={
            <VictoryCursorContainer
              cursorComponent={
                <LineSegment style={{ strokeDasharray: '6,4', strokeWidth: 1.5, stroke: '#666' }} />
              }
              cursorLabel={({ datum }) => `${_.round(datum.x, 2)}, ${_.round(datum.y, 2)}`}
              style={{ cursor: 'crosshair' }}
            />
          }
        >
          <VictoryAxis
            label={'Punto kilométrico'}
            style={{
              axisLabel: { fontSize: 12, padding: 35 },
              tickLabels: { fontSize: 10, padding: 5 }
            }}
          />
          <VictoryAxis
            dependentAxis
            label={selectorData ? selectorData.name : ''}
            style={{
              grid: {
                stroke: '#d9d9d9',
                size: 5
              },
              axisLabel: { fontSize: 12, padding: 35 },
              tickLabels: { fontSize: 10, padding: 5 }
            }}
            tickFormat={(t) => `${t}`}
          />
          <VictoryLine
            data={graphData.map((d) => ({ x: d.PK, y: d.auxV }))}
            labelComponent={<VictoryTooltip sx={{ stroke: '#d9d9d9' }} />}
            labels={({ datum }) => `x: ${datum.x}, y: ${datum.y}`}
            style={{ data: { strokeWidth: 0.4 } }}
          />
        </VictoryChart>
      </Box>
    </Paper>
  );
}
export default Grafica3;
