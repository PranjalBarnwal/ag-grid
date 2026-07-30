import { useState, useRef, useEffect, forwardRef, useImperativeHandle } from 'react'
import Autocomplete from '@mui/material/Autocomplete'
import TextField from '@mui/material/TextField'
import { DESIGNATIONS } from './data'

// Custom AG Grid cell editor backed by MUI's Autocomplete.
// AG Grid reads the final cell value by calling `getValue()` on the editor
// instance when editing stops — so we expose it via useImperativeHandle and
// keep the value in a ref to avoid a stale closure.
const AutocompleteCellEditor = forwardRef((props, ref) => {
  const { value, stopEditing } = props
  const [selected, setSelected] = useState(value ?? null)
  const valueRef = useRef(value ?? null)
  const inputRef = useRef(null)

  useImperativeHandle(ref, () => ({
    // AG Grid calls this to get the committed value.
    getValue() {
      return valueRef.current
    },
  }))

  // Focus the input as soon as the editor opens so the dropdown is ready.
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  return (
    <div style={{ width: 260, padding: 4, background: '#fff' }}>
      <Autocomplete
        openOnFocus
        autoHighlight
        size="small"
        options={DESIGNATIONS}
        // The options render in a MUI Popper attached to <body>. Tagging it with
        // 'ag-custom-component-popup' tells AG Grid the popup is part of the editor,
        // so clicking an option doesn't cancel the edit before it commits.
        slotProps={{ popper: { className: 'ag-custom-component-popup' } }}
        value={selected}
        onChange={(_event, newValue) => {
          valueRef.current = newValue   // keep ref in sync for getValue()
          setSelected(newValue)
          stopEditing()                 // commit + close; AG Grid calls getValue()
        }}
        renderInput={(params) => (
          <TextField {...params} inputRef={inputRef} label="Designation" autoFocus />
        )}
      />
    </div>
  )
})

export default AutocompleteCellEditor
