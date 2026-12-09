import { useRef } from 'react';
import { displayToIso, isoToDisplay } from '../utils/format';

export default function DateField({ value, onChange }) {
  const pickerRef = useRef(null);

  const handleType = (event) => {
    const digits = event.target.value.replace(/\D/g, '').slice(0, 8);
    const parts = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)];
    onChange(parts.filter(Boolean).join('-'));
  };

  const openPicker = (event) => {
    event.preventDefault();
    pickerRef.current.showPicker?.();
  };

  return (
    <span className="date-field">
      <input
        className="input"
        inputMode="numeric"
        placeholder="dd-mm-yyyy"
        value={value}
        onChange={handleType}
      />
      <button type="button" className="date-toggle" onClick={openPicker} aria-label="Open calendar">
        &#128197;
      </button>
      <input
        ref={pickerRef}
        type="date"
        className="date-native"
        tabIndex={-1}
        aria-hidden="true"
        value={displayToIso(value) || ''}
        onChange={(event) => onChange(isoToDisplay(event.target.value))}
      />
    </span>
  );
}
