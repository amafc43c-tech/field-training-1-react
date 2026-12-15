import React, { useState } from 'react';

/**
 * Small stateful control for picking a quantity.
 * Uncontrolled by default (keeps its own useState); pass `value` + `onChange`
 * to control it from a parent component.
 */
export function QuantityTracker({ value, onChange, min = 1, max = 99 }) {
  const [internalQuantity, setInternalQuantity] = useState(min);
  const isControlled = typeof value === 'number';
  const quantity = isControlled ? value : internalQuantity;

  const update = (next) => {
    if (isControlled) {
      if (onChange) onChange(next);
    } else {
      setInternalQuantity(next);
    }
  };

  return (
    <div className="d-flex align-items-center gap-2">
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm fw-bold px-2"
        onClick={() => update(Math.max(min, quantity - 1))}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
      >
        -
      </button>
      <span className="fw-bold px-2">{quantity}</span>
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm fw-bold px-2"
        onClick={() => update(Math.min(max, quantity + 1))}
        disabled={quantity >= max}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}

export default QuantityTracker;
