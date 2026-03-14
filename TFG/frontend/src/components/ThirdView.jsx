import { useState } from 'react';
import ThirdFilter from './ThirdView/ThirdFilter';
import { Box, Button, Collapse, Alert, IconButton } from '@mui/material';
import ThirdTable from './ThirdView/ThirdTable';
import Grafica1 from './ThirdView/Grafica1';
import Grafica2 from './ThirdView/Grafica2';
import Grafica3 from './ThirdView/Grafica3';
import { useNavigate } from 'react-router-dom';
import CloseIcon from '@mui/icons-material/Close';

function ThirdView() {
  const [dataReloadThird, setDataReloadThird] = useState(false);
  const [open, setOpen] = useState(false);
  const [enableThirdTable, setEnableThirdTable] = useState(false);

  const navigate = useNavigate();

  const reloadThirdTable = () => {
    setDataReloadThird(true);
  };

  const activateThirdTable = () => {
    setEnableThirdTable(true);
  };

  const handleErrorAlert = () => {
    setOpen(true);
    setTimeout(() => {
      setOpen(false);
    }, 5000);
  };

  return (
    <Box>
      <Box>
        <Collapse in={open} sx={{ position: 'absolute', top: 20, right: 700, zIndex: 1000 }}>
          <Alert
            severity="error"
            action={
              <IconButton
                aria-label="close"
                color="inherit"
                size="medium"
                onClick={() => {
                  setOpen(false);
                }}
              >
                <CloseIcon fontSize="inherit" />
              </IconButton>
            }
            sx={{ mb: 2 }}
          >
            Por favor, seleccione al menos un elemento
          </Alert>
        </Collapse>
        <Button
          sx={{ marginTop: 2, marginLeft: 2 }}
          variant="contained"
          color="primary"
          onClick={() => {
            sessionStorage.removeItem('auscultationsFilter');
            navigate('/tramos');
          }}
        >
          Atras
        </Button>
        <Box display="flex" sx={{ flexDirection: { xs: 'column', md: 'row' }, gap: 2 }}>
          <Box
            sx={{
              width: { xs: '100%', md: '250px' },
              marginRight: 2,
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <Box sx={{ marginTop: 4, marginLeft: 2 }}>
              <ThirdFilter
                setDataReload={reloadThirdTable}
                setOpen={handleErrorAlert}
                setEnableTable={activateThirdTable}
              />
            </Box>
          </Box>
          <Box display="flex" flexDirection="column" sx={{ gap: 2, margin: 2 }}>
            <Box>
              <ThirdTable
                dataReload={dataReloadThird}
                setDataReload={setDataReloadThird}
                enableTable={enableThirdTable}
              />
            </Box>
            <Box display="flex" flexDirection="row" flex="1" sx={{ gap: 2, minHeight: 500 }}>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Grafica1 sx={{ width: '100%', height: 450 }} />
              </Box>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Grafica2 sx={{ width: '100%', height: 450 }} />
              </Box>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Grafica3 sx={{ width: '100%', height: 450 }} />
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
export default ThirdView;
