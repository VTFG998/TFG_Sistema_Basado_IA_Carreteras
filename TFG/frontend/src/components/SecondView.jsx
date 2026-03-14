import { useState, useEffect } from 'react';
import SecondFilter from './SecondView/SecondFilter';
import { Box, Button, Collapse, Alert, IconButton, Dialog, DialogTitle } from '@mui/material';
import SecondTable from './SecondView/SecondTable';
import { useNavigate } from 'react-router-dom';
import CloseIcon from '@mui/icons-material/Close';

function SecondView() {
  const [dataReloadSecond, setDataReloadSecond] = useState(false);
  const [dataReloadThird, setDataReloadThird] = useState(false);
  const [toggle, setToggle] = useState(true);
  const [open, setOpen] = useState(false);
  const [enableSecondTable, setEnableSecondTable] = useState(false);
  const [enableThirdTable, setEnableThirdTable] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const savedState = sessionStorage.getItem('secondViewState');
    if (savedState) {
      try {
        const state = JSON.parse(savedState);
        setToggle(state.toggle);
        setEnableSecondTable(state.enableSecondTable);
        setEnableThirdTable(state.enableThirdTable);
      } catch (e) {
        console.error('Error restaurando estado:', e);
      }
    }
  }, []);

  const reloadSecondTable = () => {
    setDataReloadSecond(true);
  };
  const activateSecondTable = () => {
    setEnableSecondTable(true);
  };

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

  const goToThirdView = () => {
    const stateToSave = {
      toggle,
      enableSecondTable,
      enableThirdTable
    };
    sessionStorage.setItem('secondViewState', JSON.stringify(stateToSave));
    navigate('/auscultaciones');
  };

  const handleBack = () => {
    sessionStorage.removeItem('auscultationsFilter');
    sessionStorage.removeItem('secondFilter');
    sessionStorage.removeItem('secondViewState');
    navigate('/');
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
          onClick={handleBack}
        >
          Atras
        </Button>
        <Box
          display="flex"
          height="100vh"
          sx={{ flexDirection: { xs: 'column', md: 'row' }, gap: 2 }}
        >
          <Box
            sx={{
              width: { xs: '100%', md: '250px' },
              marginRight: 2,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: 'calc(100vh - 80px)'
            }}
          >
            <Box>
              <Box sx={{ marginTop: 4, marginLeft: 2 }}>
                <SecondFilter
                  setDataReload={reloadSecondTable}
                  setOpen={handleErrorAlert}
                  setEnableTable={activateSecondTable}
                />
              </Box>
            </Box>
            <Box sx={{ marginLeft: 2, marginBottom: 2 }}>
              <Button fullWidth variant="contained" color="primary" onClick={goToThirdView}>
                Auscultaciones
              </Button>
            </Box>
          </Box>
          <Box display="flex" flexDirection="column" flex="1" sx={{ gap: 2, margin: 2 }}>
            <Box flex="1" sx={{ margin: 2 }}>
              <SecondTable
                dataReload={dataReloadSecond}
                setDataReload={setDataReloadSecond}
                enableTable={enableSecondTable}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
export default SecondView;
