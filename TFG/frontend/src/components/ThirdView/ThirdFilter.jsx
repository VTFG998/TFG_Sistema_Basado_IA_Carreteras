import { useEffect, useState } from 'react';
import {
  Autocomplete,
  Checkbox,
  FormControl,
  InputLabel,
  TextField,
  Button,
  Box,
  Stack
} from '@mui/material';
import { auscultations_filter } from '../../auxData.config';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;

const SELECT_ALL_OPTION = { filter_name: '__ALL__', name: 'Seleccionar todo' };
const withSelectAll = (options) => [SELECT_ALL_OPTION, ...options];

const makeOnChangeWithSelectAll =
  (setValue, setFlags, optionsBase) => (e, value, reason, details) => {
    const clicked = details?.option;

    const buildFlagsFromSelected = (selected) => {
      const set = new Set(selected.map((o) => o.filter_name));
      const next = {};
      for (const o of optionsBase) next[o.filter_name] = set.has(o.filter_name);
      return next;
    };

    if (clicked?.filter_name === SELECT_ALL_OPTION.filter_name) {
      const selectedReal = value.filter((v) => v.filter_name !== SELECT_ALL_OPTION.filter_name);
      const allSelected = selectedReal.length === optionsBase.length;
      if (!allSelected) {
        setValue(optionsBase);
        setFlags(buildFlagsFromSelected(optionsBase));
      } else {
        setValue([]);
        setFlags(buildFlagsFromSelected([]));
      }
      return;
    }

    const cleaned = value.filter((v) => v.filter_name !== SELECT_ALL_OPTION.filter_name);
    setValue(cleaned);
    setFlags(buildFlagsFromSelected(cleaned));
  };

function ThirdFilter({ setDataReload, setOpen, setEnableTable, toggle }) {
  const [auscultations, setAuscultations] = useState({
    IriMax: false,
    fecha_iri: false,
    Rodera: false,
    Mpd: false,
    Crt: false,
    FechaCrt: false,
    Deflexion: false,
    FechaDeflexiones: false,
    DTemperatura: false,
    D2: false,
    Fisuracion: false,
    FechaFisuracion: false,
    RegularidadLongitudinal: false,
    RegularidadTransversal: false,
    ResistenciaDeslizamiento: false,
    MacroTextura: false,
    CapacidadPortante: false,
    IndiceFisuracion: false,
    IndiceSeguridad: false,
    IndiceConfort: false,
    IndiceEstructural: false,
    IndiceGlobal: false
  });

  const [auscultationsValue, setAuscultationsValue] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(sessionStorage.getItem('auscultationsFilter'));
    if (saved) {
      setAuscultations(saved);
      const selected = auscultations_filter.filter((opt) => saved[opt.filter_name] === true);
      setAuscultationsValue(selected);
    }
  }, [toggle]);

  const handleSecondButton = () => {
    if (checkOneSelected()) {
      sessionStorage.setItem('auscultationsFilter', JSON.stringify(auscultations));
      setEnableTable();
      setDataReload();
    } else {
      setOpen();
    }
  };

  const checkOneSelected = () => {
    for (const key of Object.keys(auscultations)) {
      if (auscultations[key]) {
        return true;
      }
    }
    return false;
  };

  const handleAuscultationsFilterChange = (e, value) => {
    setAuscultationsValue(value);

    const selectedSet = new Set(value.map((v) => v.filter_name));
    setAuscultations((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((k) => {
        next[k] = selectedSet.has(k);
      });
      return next;
    });
  };
  return (
    <Stack
      variant="permanent"
      anchor="left"
      sx={{
        zIndex: 0,
        width: 250,
        flexShrink: 0,
        '& .MuiStack-paper': {
          width: 250,
          boxSizing: 'border-box'
        },
        border: '1px solid #d9d9d9'
      }}
    >
      <Box sx={{ padding: 2 }}>
        <FormControl fullWidth margin="normal">
          <InputLabel id="auscultaciones"></InputLabel>
          <Autocomplete
            multiple
            limitTags={1}
            id="auscultaciones"
            options={withSelectAll(auscultations_filter)}
            disableCloseOnSelect
            value={auscultationsValue}
            onChange={makeOnChangeWithSelectAll(
              setAuscultationsValue,
              setAuscultations,
              auscultations_filter
            )}
            getOptionLabel={(option) => option.name}
            isOptionEqualToValue={(opt, val) => opt.filter_name === val.filter_name}
            renderOption={(props, option, { selected }) => {
              const { key, ...optionProps } = props;
              const isAll = option.filter_name === SELECT_ALL_OPTION.filter_name;
              const allChecked = auscultationsValue.length === auscultations_filter.length;
              return (
                <li key={key} {...optionProps}>
                  <Checkbox
                    icon={icon}
                    checkedIcon={checkedIcon}
                    style={{ marginRight: 8 }}
                    checked={isAll ? allChecked : selected}
                  />
                  {option.name}
                </li>
              );
            }}
            renderInput={(params) => (
              <TextField {...params} label="Auscultaciones" placeholder="" />
            )}
          />
        </FormControl>
        <Button
          variant="contained"
          color="primary"
          fullWidth
          sx={{ marginTop: 2 }}
          onClick={handleSecondButton}
        >
          Buscar
        </Button>
      </Box>
    </Stack>
  );
}
export default ThirdFilter;
