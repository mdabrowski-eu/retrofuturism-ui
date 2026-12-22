import { useCallback, useState } from "react";

interface ControllableStateOptions<Value> {
  value: Value | undefined;
  defaultValue: Value;
  onChange?: (nextValue: Value) => void;
}

export function useControllableState<Value>({
  value,
  defaultValue,
  onChange,
}: ControllableStateOptions<Value>): [Value, (nextValue: Value) => void] {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const isControlled = value !== undefined;

  const setValue = useCallback(
    (nextValue: Value) => {
      if (!isControlled) setUncontrolledValue(nextValue);
      onChange?.(nextValue);
    },
    [isControlled, onChange],
  );

  return [isControlled ? value : uncontrolledValue, setValue];
}
