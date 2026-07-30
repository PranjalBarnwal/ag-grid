import Autocomplete from '@mui/material/Autocomplete'
import TextField from '@mui/material/TextField'
import { DESIGNATIONS } from './data'

// Custom AG Grid cell RENDERER backed by MUI's Autocomplete.
// Unlike an editor, this stays visible in the cell all the time. When you pick
// an option, onChange writes the new value back into the grid through the row
// node — same "drive the grid via props" idea the Tippy action renderer uses.
export default function AutocompleteCellRenderer(props) {
  console.log('AutocompleteCellRenderer render', props)
  const onChange = (_event, newValue) => {
    // setDataValue updates the row data AND fires onCellValueChanged, so the
    // grid stays the source of truth. props.value re-renders us on the next tick.
    props.node.setDataValue(props.column.getColId(), newValue)
  }

  return (
    <Autocomplete
      options={DESIGNATIONS}
      value={props.value ?? null}
      onChange={onChange}
      size="small"
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} variant="standard" placeholder="Select…" />}
    />
  )
}
