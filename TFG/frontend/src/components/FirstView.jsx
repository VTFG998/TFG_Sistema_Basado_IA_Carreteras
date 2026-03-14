import { useState } from 'react';
import Filter from './FirstView/Filter';
import SliderTramos from './FirstView/SliderTramos';
import DataTable from './FirstView/DataTable';
import Box from '@mui/material/Box';

function FirstView() {
  const [dataReload, setDataReload] = useState(false);
  const [toggleSlider, setToggleSlider] = useState(false);

  const reloadTable = () => {
    setDataReload(true);
  };

  const enableSlider = () => {
    setToggleSlider((prev) => !prev);
  };

  return (
    <Box display="flex" maxHeight="100vh" sx={{ flexDirection: { xs: 'column', md: 'row' } }}>
      <Box flex="0 0 250px" sx={{ width: { xs: '100%', md: '250px' }, marginRight: 2 }}>
        <Filter setDataReload={reloadTable} />
      </Box>
      <Box display="flex" flexDirection="column" flex="1" sx={{ gap: 2, margin: 2 }}>
        <Box flex="1" sx={{ margin: 2 }}>
          <DataTable
            dataReload={dataReload}
            setDataReload={setDataReload}
            setToggleSlider={enableSlider}
          />
        </Box>
        <Box sx={{ margin: 2, marginRight: 7 }}>
          <SliderTramos toggleSlider={toggleSlider} />
        </Box>
      </Box>
    </Box>
  );
}
export default FirstView;
