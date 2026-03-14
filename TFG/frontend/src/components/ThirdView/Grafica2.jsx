import { useEffect, useState } from 'react';
import {
  VictoryAxis,
  VictoryChart,
  VictoryScatter,
  VictoryTooltip,
  VictoryTheme,
  VictoryCursorContainer,
  VictoryLegend,
  LineSegment
} from 'victory';
import { Autocomplete, FormControl, InputLabel, Paper, TextField, Box } from '@mui/material';
import { graph1 } from '../../auxData.config';
import { getGraphData2 } from '../../utils';
import _ from 'lodash';

function Grafica2() {
  const [uAData, setUData] = useState([]);
  const [pAData, setPData] = useState([]);
  const [aAData, setAData] = useState([]);

  const colors = ['#c43a31', '#1f77b4', '#2ca02c'];

  useEffect(() => {
    const dataTramos = JSON.parse(sessionStorage.getItem('dataTramos'));
    const fechGraphData = async () => {
      const data = await getGraphData2(dataTramos);
      setUData(data.uAData);
      setPData(data.pAData);
      setAData(data.aAData);
      console.log('asdasd', data);
    };
    fechGraphData();
  }, []);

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
      <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: 2 }}></Box>
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flex: 1 }}>
        <VictoryChart scale={{ y: 'time' }} theme={VictoryTheme.clean}>
          <VictoryAxis
            label={'Punto kilométrico'}
            style={{
              axisLabel: { fontSize: 12, padding: 35 },
              tickLabels: { fontSize: 10, padding: 5 }
            }}
          />
          <VictoryAxis
            dependentAxis
            label={'Fecha'}
            style={{
              grid: {
                stroke: '#d9d9d9',
                size: 5
              },
              axisLabel: { fontSize: 12, padding: 35 },
              tickLabels: { fontSize: 8, padding: 5 }
            }}
            tickFormat={(t) => {
              const d = new Date(t);
              return `${d.getFullYear()}`;
            }}
          />
          <VictoryScatter
            data={uAData.map((d) => ({ x: d.Pk, y: d.fUa }))}
            labelComponent={<VictoryTooltip />}
            labels={({ datum }) => `PK: ${datum.x}, Fecha: ${datum.y.toLocaleDateString('es-ES')}`}
            style={{ data: { fill: colors[0] } }}
            size={4}
          />
          <VictoryScatter
            data={pAData.map((d) => ({ x: d.Pk, y: d.fPa }))}
            labelComponent={<VictoryTooltip />}
            labels={({ datum }) => `PK: ${datum.x}, Fecha: ${datum.y.toLocaleDateString('es-ES')}`}
            style={{ data: { fill: colors[1] } }}
            size={4}
          />
          <VictoryScatter
            data={aAData.map((d) => ({ x: d.Pk, y: d.fAa }))}
            labelComponent={<VictoryTooltip />}
            labels={({ datum }) => `PK: ${datum.x}, Fecha: ${datum.y.toLocaleDateString('es-ES')}`}
            style={{ data: { fill: colors[2] } }}
            size={4}
          />
          <VictoryLegend
            x={60}
            y={10}
            orientation="horizontal"
            gutter={15}
            symbolSpacer={5}
            style={{
              border: { stroke: 'black' },
              labels: { fontSize: 8 }
            }}
            data={[
              {
                name: 'Última actuación',
                symbol: {
                  fill: colors[0],
                  type: 'circle',
                  size: 3
                }
              },
              {
                name: 'Penúltima actuación',
                symbol: {
                  fill: colors[1],
                  type: 'circle',
                  size: 3
                }
              },
              {
                name: 'Antepenúltima actuación',
                symbol: {
                  fill: colors[2],
                  type: 'circle',
                  size: 3
                }
              }
            ]}
          />
        </VictoryChart>
      </Box>
    </Paper>
  );
}
export default Grafica2;
