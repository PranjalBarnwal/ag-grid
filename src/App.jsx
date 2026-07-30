import { useState, useMemo, useCallback } from 'react'
import { AgGridReact } from 'ag-grid-react'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'

import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-quartz.css'

import { ROWS, DEPARTMENTS } from './data'
import AutocompleteCellRenderer from './AutocompleteCellRenderer'


export default function App() {
  const [rowData, setRowData] = useState(ROWS)

  const defaultColDef = useMemo(
    () => ({
      sortable: true,
      filter: true,
      resizable: true,
      minWidth: 120,
    }),
    [],
  )

  const columnDefs = useMemo(
    () => [
      { field: 'id', headerName: 'ID', width: 90, filter: 'agNumberColumnFilter' },
      { field: 'firstName', headerName: 'First Name' },
      { field: 'lastName', headerName: 'Last Name' },
      { field: 'email', headerName: 'Email', minWidth: 240 },
      {
        field: 'designation',
        headerName: 'Designation',
        minWidth: 240,
        cellRenderer: AutocompleteCellRenderer,
        autoHeight: true,
      },
      {
        field: 'department',
        headerName: 'Department',
        editable: true,
        cellEditor: 'agSelectCellEditor',
        cellEditorParams: {
          values: DEPARTMENTS,
        },
      },
      {
        field: 'salary',
        headerName: 'Salary',
        filter: 'agNumberColumnFilter',
        valueFormatter: (p) => (p.value != null ? '₹' + p.value.toLocaleString('en-IN') : ''),
      },
      { field: 'age', headerName: 'Age', width: 100, filter: 'agNumberColumnFilter' },
      { field: 'city', headerName: 'City' },
      { field: 'country', headerName: 'Country' },
      { field: 'startDate', headerName: 'Start Date' },
      { field: 'status', headerName: 'Status' },
      { field: 'phone', headerName: 'Phone', minWidth: 160 },
      {
        field: 'active',
        headerName: 'Active',
        width: 110,
        valueFormatter: (p) => (p.value ? 'Yes' : 'No'),
      },
    ],
    [],
  )

  const onCellValueChanged = useCallback((e) => {
    console.log(`Row ${e.data.id}: ${e.colDef.field} -> ${e.newValue}`)
  }, [])

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Employees — MUI Autocomplete + AG Grid
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom>
        100 static rows. Click a <b>Designation</b> cell to edit it with a MUI Autocomplete
        dropdown. Columns support sorting, filtering and pagination.
      </Typography>

      <div className="ag-theme-quartz" style={{ height: 620, width: '100%', marginTop: 16 }}>
        <AgGridReact
          rowData={rowData}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          pagination
          paginationPageSize={20}
          paginationPageSizeSelector={[10, 20, 50, 100]}
          onCellValueChanged={onCellValueChanged}
        />
      </div>
    </Box>
  )
}
