import { useState, useEffect } from 'react';
import {
  Box,
  Stack,
  TextField,
  Checkbox,
  Button,
  Autocomplete,
  InputLabel,
  FormControl
} from '@mui/material';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import {
  basic_info_filter,
  initial_surface_filter,
  current_situation_filter
} from '../../auxData.config';

const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;

const flagsFromSelected = (selected, options) => {
  const set = new Set(selected.map((o) => o.filter_name));
  return options.reduce((acc, o) => {
    acc[o.filter_name] = set.has(o.filter_name);
    return acc;
  }, {});
};
const selectedFromFlags = (flags, options) => options.filter((o) => flags?.[o.filter_name]);

const buildEmptyFlagsFromOptions = (options) =>
  options.reduce((acc, o) => {
    acc[o.filter_name] = false;
    return acc;
  }, {});

const SELECT_ALL_OPTION = { filter_name: '__ALL__', name: 'Seleccionar todo' };
const withSelectAll = (options) => [SELECT_ALL_OPTION, ...options];

const makeOnChangeWithSelectAll =
  (setValue, setFlags, optionsBase) => (e, value, reason, details) => {
    const clicked = details?.option;

    if (clicked?.filter_name === SELECT_ALL_OPTION.filter_name) {
      const selectedReal = value.filter((v) => v.filter_name !== SELECT_ALL_OPTION.filter_name);
      const allSelected = selectedReal.length === optionsBase.length;
      if (!allSelected) {
        setValue(optionsBase);
        setFlags(flagsFromSelected(optionsBase, optionsBase));
      } else {
        setValue([]);
        setFlags(buildEmptyFlagsFromOptions(optionsBase));
      }
      return;
    }

    const cleaned = value.filter((v) => v.filter_name !== SELECT_ALL_OPTION.filter_name);
    setValue(cleaned);
    setFlags(flagsFromSelected(cleaned, optionsBase));
  };

function SecondFilter({ setDataReload, setOpen, setEnableTable, toggle }) {
  const [basicInfoFilter, setBasicInfoFilter] = useState(() =>
    buildEmptyFlagsFromOptions(basic_info_filter)
  );
  const [initialSurfaceFilter, setInitialSurfaceFilter] = useState(() =>
    buildEmptyFlagsFromOptions(initial_surface_filter)
  );
  const [currentSituationFilter, setCurrentSituationFilter] = useState(() =>
    buildEmptyFlagsFromOptions(current_situation_filter)
  );

  const [basicInfoValue, setBasicInfoValue] = useState([]);
  const [initialSurfaceValue, setInitialSurfaceValue] = useState([]);
  const [currentSituationValue, setCurrentSituationValue] = useState([]);

  useEffect(() => {
    let saved = null;
    try {
      saved = JSON.parse(sessionStorage.getItem('secondFilter') ?? 'null');
    } catch {
      saved = null;
    }

    const bFlags = saved?.basicInfoFilter ?? buildEmptyFlagsFromOptions(basic_info_filter);
    setBasicInfoFilter(bFlags);
    setBasicInfoValue(selectedFromFlags(bFlags, basic_info_filter));

    const iFlags =
      saved?.initialSurfaceFilter ?? buildEmptyFlagsFromOptions(initial_surface_filter);
    setInitialSurfaceFilter(iFlags);
    setInitialSurfaceValue(selectedFromFlags(iFlags, initial_surface_filter));

    const cFlags =
      saved?.currentSituationFilter ?? buildEmptyFlagsFromOptions(current_situation_filter);
    setCurrentSituationFilter(cFlags);
    setCurrentSituationValue(selectedFromFlags(cFlags, current_situation_filter));



  }, [toggle]);

  const handleSecondButton = () => {
    if (checkOneSelected()) {
      const secondFilter = {
        basicInfoFilter,
        initialSurfaceFilter,
        currentSituationFilter
      };
      sessionStorage.setItem('secondFilter', JSON.stringify(secondFilter));
      setEnableTable();
      setDataReload();
    } else {
      setOpen();
    }
  };

  const checkOneSelected = () => {
    const allFilters = [
      basicInfoFilter,
      initialSurfaceFilter,
      currentSituationFilter
    ];

    for (const filter of allFilters) {
      if (Object.values(filter).some((value) => value)) {
        return true;
      }
    }
    return false;
  };

  const makeOnChange = (setValue, setFlags, options) => (e, value) => {
    setValue(value);
    setFlags(flagsFromSelected(value, options));
  };

  const handleBasicInfoFilterChange = makeOnChangeWithSelectAll(
    setBasicInfoValue,
    setBasicInfoFilter,
    basic_info_filter
  );
  const handleInitialSurfaceFilterChange = makeOnChangeWithSelectAll(
    setInitialSurfaceValue,
    setInitialSurfaceFilter,
    initial_surface_filter
  );
  const handleCurrentSituationFilterChange = makeOnChangeWithSelectAll(
    setCurrentSituationValue,
    setCurrentSituationFilter,
    current_situation_filter
  );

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
          <InputLabel id="basic-info"></InputLabel>
          <Autocomplete
            multiple
            limitTags={1}
            id="basic-info"
            options={withSelectAll(basic_info_filter)}
            disableCloseOnSelect
            value={basicInfoValue}
            onChange={handleBasicInfoFilterChange}
            getOptionLabel={(option) => option.name}
            isOptionEqualToValue={(opt, val) => opt.filter_name === val.filter_name}
            renderOption={(props, option, { selected }) => {
              const { key, ...optionProps } = props;
              const isAll = option.filter_name === SELECT_ALL_OPTION.filter_name;
              const allChecked = basicInfoValue.length === basic_info_filter.length;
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
              <TextField {...params} label="Información básica" placeholder="" />
            )}
          />
        </FormControl>

        <FormControl fullWidth margin="normal">
          <InputLabel id="firme-inicial"></InputLabel>
          <Autocomplete
            multiple
            limitTags={1}
            id="firme-inicial"
            options={withSelectAll(initial_surface_filter)}
            disableCloseOnSelect
            value={initialSurfaceValue}
            onChange={handleInitialSurfaceFilterChange}
            getOptionLabel={(option) => option.name}
            isOptionEqualToValue={(opt, val) => opt.filter_name === val.filter_name}
            renderOption={(props, option, { selected }) => {
              const { key, ...optionProps } = props;
              const isAll = option.filter_name === SELECT_ALL_OPTION.filter_name;
              const allChecked = initialSurfaceValue.length === initial_surface_filter.length;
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
            renderInput={(params) => <TextField {...params} label="Firme inicial" placeholder="" />}
          />
        </FormControl>

        <FormControl fullWidth margin="normal">
          <InputLabel id="situación-actual"></InputLabel>
          <Autocomplete
            multiple
            limitTags={1}
            id="situación-actual"
            options={withSelectAll(current_situation_filter)}
            disableCloseOnSelect
            value={currentSituationValue}
            onChange={handleCurrentSituationFilterChange}
            getOptionLabel={(option) => option.name}
            isOptionEqualToValue={(opt, val) => opt.filter_name === val.filter_name}
            renderOption={(props, option, { selected }) => {
              const { key, ...optionProps } = props;
              const isAll = option.filter_name === SELECT_ALL_OPTION.filter_name;
              const allChecked = currentSituationValue.length === current_situation_filter.length;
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
              <TextField {...params} label="Situación actual" placeholder="" />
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
export default SecondFilter;
