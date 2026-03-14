import { useState, useEffect } from 'react';
import { Stack, Select, MenuItem, FormControl, InputLabel, Box, Button } from '@mui/material';
import axios from 'axios';

function Filter({ setDataReload }) {
  const [filter, setFilter] = useState({
    provincia: '',
    calzada: '',
    carril: '',
    carretera: ''
  });
  const [filteredVias, setFilteredVias] = useState([]);
  const [filteredCarriles, setFilteredCarriles] = useState([]);
  const [filteredCalzadas, setFilteredCalzadas] = useState([]);
  const [filteredProvincias, setFilteredProvincias] = useState([]);

  useEffect(() => {
    axios
      .get('http://localhost:4000/api/filterData')
      .then((res) => {
        const { resVias, resCarriles, resCalzadas, resProvincias } = res.data;
        setFilteredVias(resVias);
        setFilteredCarriles(resCarriles);
        setFilteredCalzadas(resCalzadas);
        setFilteredProvincias(resProvincias);
      })
      .catch((err) => {
        console.error('API is not reachable:', err.message || err);
      });
  }, []);

  const handleFirstFilter = () => {
    sessionStorage.setItem('firstFilter', JSON.stringify(filter));
    setDataReload();
  };

  const handleFilterChange = (filterKey, value) => {
    setFilter((prevFilter) => ({
      ...prevFilter,
      [filterKey]: value
    }));
  };

  return (
    <>
      <Stack
        variant="permanent"
        anchor="left"
        sx={{
          zIndex: 0,
          width: 250,
          height: '100vh',
          flexShrink: 0,
          '& .MuiStack-paper': {
            width: 250,
            boxSizing: 'border-box'
          },
          borderWidth: '15px',
          borderColor: 'black'
        }}
      >
        <Box sx={{ padding: 2 }}>
          <FormControl fullWidth margin="normal">
            <InputLabel id="selectProvincia-label">Provincia</InputLabel>
            <Select
              labelId="selectProvincia-label"
              value={filter.provincia}
              onChange={(e) => handleFilterChange('provincia', e.target.value)}
              label="Provincia"
            >
              <MenuItem value="">
                <em>Ninguna</em>
              </MenuItem>
              {filteredProvincias.map((provincia, i) => (
                <MenuItem key={i} value={provincia}>
                  {provincia}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth margin="normal">
            <InputLabel id="selectCalzada-label">Calzada</InputLabel>
            <Select
              labelId="selectCalzada-label"
              value={filter.calzada}
              onChange={(e) => handleFilterChange('calzada', e.target.value)}
              label="Calzada"
            >
              <MenuItem value="">
                <em>Ninguna</em>
              </MenuItem>
              {filteredCalzadas.map((calzada, i) => (
                <MenuItem key={i} value={calzada}>
                  {calzada}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth margin="normal">
            <InputLabel id="selectCarril-label">Carril</InputLabel>
            <Select
              labelId="selectCarril-label"
              value={filter.carril}
              onChange={(e) => handleFilterChange('carril', e.target.value)}
              label="Carril"
            >
              <MenuItem value="">
                <em>Ninguna</em>
              </MenuItem>
              {filteredCarriles.map((carril, i) => (
                <MenuItem key={i} value={carril}>
                  {carril}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth margin="normal">
            <InputLabel id="selectVia-label">Vía</InputLabel>
            <Select
              labelId="selectVia-label"
              value={filter.carretera}
              onChange={(e) => handleFilterChange('carretera', e.target.value)}
              label="Vía"
            >
              <MenuItem value="">
                <em>Ninguna</em>
              </MenuItem>
              {filteredVias.map((carretera, i) => (
                <MenuItem key={i} value={carretera}>
                  {carretera}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <Button
            variant="contained"
            color="primary"
            fullWidth
            sx={{ marginTop: 2 }}
            onClick={handleFirstFilter}
          >
            Buscar
          </Button>
        </Box>
      </Stack>
    </>
  );
}

export default Filter;
