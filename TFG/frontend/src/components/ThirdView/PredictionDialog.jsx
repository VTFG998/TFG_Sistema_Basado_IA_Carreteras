import { useState } from 'react';
import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogActions,
  FormControl,
  Button,
  Select,
  MenuItem,
  IconButton,
  Typography
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import axios from 'axios';

function PredictionDialog({ open, onClose, idSegHm }) {
  const [predYear, setPredYear] = useState('');
  const [result, setResult] = useState(null);

  const handlePrediction = async () => {
    if (!predYear) return;
    try {
      const days = predYear * 365;
      const res = await axios.get('http://localhost:8000/api/prediction', {
        params: { id_seg_hm: idSegHm, days }
      });
      setResult(Math.round(res.data * 100) / 100);
    } catch (err) {
      console.error('Error en la predicción:', err);
    }
  };

  const handleClose = () => {
    setPredYear('');
    setResult(null);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ pr: 6 }}>
        Predicción del IRI
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{ position: 'absolute', right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            m: 'auto',
            width: 'fit-content'
          }}
        >
          <Typography variant="body2" sx={{ mt: 1, mb: 1 }}>
            Seleccione el año en el que desea realizar la predicción
          </Typography>
          <FormControl sx={{ mt: 1, minWidth: 120 }}>
            <Select value={predYear} onChange={(e) => setPredYear(e.target.value)} displayEmpty>
              {Array.from({ length: 15 }, (_, i) => (
                <MenuItem key={i + 1} value={i + 1}>
                  {i + 1}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'space-between', alignItems: 'center', px: 3, pb: 2 }}>
        <Box>
          {result !== null && (
            <>
              <Typography variant="overline" color="primary">
                Resultado
              </Typography>
              <Typography variant="body1">
                El IRI aumentará en: <strong>{result}</strong>
              </Typography>
            </>
          )}
        </Box>
        <Button onClick={handlePrediction} sx={{ alignSelf: 'flex-end' }}>
          Realizar predicción
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default PredictionDialog;
