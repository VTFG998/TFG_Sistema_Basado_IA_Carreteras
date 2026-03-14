import { useState, useEffect } from 'react';
import {
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow
} from '@mui/material';
import { updateAuscultationsColumns, formatoCorto } from '../../utils';
import { auscultationsColumns, placeholder, largeCells } from '../../auxData.config.js';
import axios from 'axios';

const dateColumnIds = new Set([
  'FechaRegularidadSuperficial',
  'FechaCrt',
  'FechaDeflexiones',
  'FechaFisuracion'
]);
import TablePopover from './TablePopover';
import PredictionDialog from './PredictionDialog';

function ThirdTable({ dataReload, setDataReload, enableTable }) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [rows, setRows] = useState([]);
  const [columns, setColumns] = useState(placeholder);
  const [openPredictionDialog, setOpenPredictionDialog] = useState(false);
  const [selectedIdSegHm, setSelectedIdSegHm] = useState(null);

  useEffect(() => {
    if (enableTable) {
      (async () => {
        try {
          const auscultationsFilter =
            JSON.parse(sessionStorage.getItem('auscultationsFilter')) || {};
          const filteredColumns = await updateAuscultationsColumns(
            auscultationsFilter,
            auscultationsColumns
          );
          setColumns(filteredColumns);

          const dataTramos = JSON.parse(sessionStorage.getItem('dataTramos'));
          const firstFilter = JSON.parse(sessionStorage.getItem('firstFilter')) || {};
          const res = await axios.get('http://localhost:4000/api/ausc', {
            params: {
              dataTramos: JSON.stringify(dataTramos),
              columns: JSON.stringify(filteredColumns),
              firstFilter: JSON.stringify(firstFilter)
            }
          });
          console.log('Datos recibidos:', res.data);
          setRows(res.data);
        } catch (err) {
          console.error('API is not reachable:', err.message || err);
        } finally {
          setDataReload(false);
        }
      })();
    }
  }, [dataReload, enableTable]);

  const handleChangePage = (e, newPage) => {
    setPage(newPage);
  };
  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(+e.target.value);
    setPage(0);
  };

  const handleOpenPredictionDialog = (row) => {
    setSelectedIdSegHm(row.id_seg_hm);
    setOpenPredictionDialog(true);
  };

  const handleClosePredictionDialog = () => {
    setOpenPredictionDialog(false);
  };

  return (
    <Paper sx={{ width: '100%', overflow: 'hidden', maxWidth: 1500 }}>
      <TableContainer sx={{ maxHeight: 750, maxWidth: 1500 }}>
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  style={{ minWidth: column.minWidth, maxWidth: column.maxWidth }}
                >
                  {column.label}
                </TableCell>
              ))}
              <TableCell align="center" style={{ minWidth: 120 }}>
                Predicciones
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => {
              return (
                <TableRow key={row.id}>
                  {columns.map((column) =>
                    !largeCells.find((cell) => cell === column.label) ? (
                      <TableCell
                        style={{ minWidth: column.minWidth }}
                        key={column.id}
                        align={column.align}
                      >
                        {typeof row[column.id] === 'number'
                          ? Math.trunc(row[column.id] * 1000) / 1000
                          : dateColumnIds.has(column.id) && row[column.id]
                            ? formatoCorto(row[column.id])
                            : row[column.id]}
                      </TableCell>
                    ) : (
                      <TableCell key={column.id} style={{ align: 'center' }}>
                        {row[column.id] ? <TablePopover content={row[column.id]} /> : null}
                      </TableCell>
                    )
                  )}
                  <TableCell align="center">
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => handleOpenPredictionDialog(row)}
                    >
                      predicción
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      <PredictionDialog
        open={openPredictionDialog}
        onClose={handleClosePredictionDialog}
        idSegHm={selectedIdSegHm}
      />
      <TablePagination
        rowsPerPageOptions={[10, 25, 100]}
        component="div"
        count={rows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        labelRowsPerPage="Filas por página:"
      />
    </Paper>
  );
}

export default ThirdTable;
