import { useState, useEffect } from 'react';
import {
  Checkbox,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow
} from '@mui/material';
import { initialColumns } from '../../auxData.config.js';
import axios from 'axios';

const columns = initialColumns;

function DataTable({ dataReload, setDataReload, setToggleSlider }) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [rows, setRows] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);

  useEffect(() => {
    const firstFilter = JSON.parse(sessionStorage.getItem('firstFilter'));

    axios
      .get('http://localhost:4000/api/vias', { params: firstFilter })
      .then((res) => {
        setRows(res.data[0]);
      })
      .catch((err) => {
        console.error('API is not reachable:', err.message || err);
      });
    setDataReload(false);
  }, [dataReload]);

  const handleChangePage = (e, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(+e.target.value);
    setPage(0);
  };

  const handleRowClick = (rowId) => {
    const selectedRowData = rows.find((row) => row.id === rowId);
    setSelectedRow((prevSelectedRow) => (prevSelectedRow === rowId ? null : rowId));
    sessionStorage.setItem('selectedRow', JSON.stringify(selectedRowData));
    setToggleSlider();
  };

  return (
    <>
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <TableContainer sx={{ maxHeight: 5000 }}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                <TableCell padding="checkbox"></TableCell>
                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    align={column.align}
                    style={{ minWidth: column.minWidth }}
                  >
                    {column.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => {
                const isSelected = row.id === selectedRow;
                return (
                  <TableRow
                    hover
                    role="checkbox"
                    tabIndex={-1}
                    key={row.id}
                    selected={isSelected}
                    onClick={() => handleRowClick(row.id)}
                  >
                    <TableCell padding="checkbox">
                      <Checkbox checked={isSelected} />
                    </TableCell>
                    {columns.map((column) => {
                      const value = row[column.id];
                      return (
                        <TableCell key={column.id} align={column.align}>
                          {value}
                        </TableCell>
                      );
                    })}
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
          labelRowsPerPage={'Filas por página:'}
        />
      </Paper>
    </>
  );
}

export default DataTable;
