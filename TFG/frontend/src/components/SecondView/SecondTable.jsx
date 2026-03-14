import { useState, useEffect } from 'react';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow
} from '@mui/material';
import { updateColumns, formatoCorto } from '../../utils';
import { tramoColumns, placeholder, largeCells } from '../../auxData.config.js';
import TablePopover from './TablePopover';
import axios from 'axios';

const dateColumnIds = new Set([
  'fecha_exacta_ini',
  'fecha_exacta_act',
  'last_fecha',
  'pen_fecha',
  'ant_fecha'
]);

let columns = placeholder;

function SecondTable({ dataReload, setDataReload, enableTable }) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [rows, setRows] = useState([]);

  useEffect(() => {
    if (enableTable) {
      const secondFilter = JSON.parse(sessionStorage.getItem('secondFilter'));
      updateColumns(secondFilter, tramoColumns).then((filteredColumns) => {
        columns = filteredColumns;
      });

      const dataTramos = JSON.parse(sessionStorage.getItem('dataTramos'));
      const firstFilter = JSON.parse(sessionStorage.getItem('firstFilter')) || {};
      axios
        .get('http://localhost:4000/api/secondTable', {
          params: {
            dataTramos: JSON.stringify(dataTramos),
            columns: JSON.stringify(columns),
            firstFilter: JSON.stringify(firstFilter)
          }
        })
        .then((res) => {
          setRows(res.data);
        })
        .catch((err) => {
          console.error('API is not reachable:', err.message || err);
        });
      setDataReload(false);
    }
  }, [dataReload, enableTable]);

  const handleChangePage = (e, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(+e.target.value);
    setPage(0);
  };
  return (
    <Paper sx={{ width: '100%', overflow: 'hidden', maxWidth: 1500, border: '1px solid #d9d9d9' }}>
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
                      <TableCell align="center" key={column.id}>
                        {row[column.id] ? (
                          <TablePopover sx={{ width: '400px' }} content={row[column.id]} />
                        ) : null}
                      </TableCell>
                    )
                  )}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[10, 25, 50]}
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

export default SecondTable;
