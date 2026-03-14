import { useState, useEffect } from 'react';
import { Box, Button, Slider } from '@mui/material';
import { changeMarks } from '/src/utils.js';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function valuetext(realValue) {
  return `${realValue}°C`;
}

function SliderTramos({ toggleSlider }) {
  const [value, setValue] = useState([0, 0]);
  const [marks, setMarks] = useState([]);
  const [selectedVias, setSelectedVias] = useState([]);
  const [minValue, setMinValue] = useState(0);
  const [maxValue, setMaxValue] = useState(10);
  const [disabled, setDisabled] = useState(true);
  const [enableButton, setEnableButton] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const viaData = JSON.parse(sessionStorage.getItem('selectedRow'));
    if (viaData) {

      changeMarks(viaData).then(({ selectedVias, minValue, maxValue, marks }) => {
        setSelectedVias(selectedVias);
        setMinValue(minValue);
        setMaxValue(maxValue);
        setMarks(marks);
      });
      setDisabled(false);
    }
  }, [toggleSlider]);

  const handleChange = (e, newValue) => {
    const newValues = newValue.map((v) => {
      return marks.reduce((prev, curr) =>
        Math.abs(curr.value - v) < Math.abs(prev.value - v) ? curr : prev
      ).value;
    });
    setValue(newValues);
    setEnableButton(false);
  };

  const handleButtonClick = () => {
    const PK_ini = marks.find((mark) => mark.value === value[0]).realValue;
    const PK_fin = marks.find((mark) => mark.value === value[1]).realValue;
    const finalVias = selectedVias.filter((via) => via.PK_ini >= PK_ini && via.PK_fin <= PK_fin);
    const viaData = JSON.parse(sessionStorage.getItem('selectedRow'));
    const sendData = {
      via: finalVias[0].Via,
      PK_fin: PK_fin,
      PK_ini: PK_ini,
      provincia: viaData.provincia,
      calzada: viaData.calzada,
      carril: viaData.carril
    };
    sessionStorage.setItem('dataTramos', JSON.stringify(sendData));
    navigate('/tramos');
  };

  const formatTramo = (val) => {
    const mark = marks.find((m) => m.value === val);
    return mark ? `Punto kilométrico: ${mark.realValue}` : `Punto kilométrico: ${val}`;
  };

  return (
    <Box sx={{ marginTop: '2px', marginLeft: '15px' }}>
      <Box>
        <Slider
          disabled={disabled}
          getAriaLabel={() => 'Rango de tramos'}
          value={value}
          onChange={handleChange}
          valueLabelDisplay="auto"
          valueLabelFormat={formatTramo}
          getAriaValueText={valuetext}
          min={minValue}
          max={maxValue}
          step={null}
          marks={marks.map((m) => ({
            value: m.value,
            label: ''
          }))}
        />
      </Box>
      <Box sx={{ marginTop: 2, display: 'flex', justifyContent: 'flex-end' }}>
        <Button disabled={enableButton} variant="contained" onClick={handleButtonClick}>
          Buscar
        </Button>
      </Box>
    </Box>
  );
}

export default SliderTramos;
