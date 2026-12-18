import { useCallback, useState } from "react";

const useToggle = (initialValue = false) => {
  const [value, setValue] = useState(initialValue);

  const toggle = useCallback(() => setValue((prev) => !prev), []);
  const onOpen = useCallback(() => setValue(true), []);
  const onClose = useCallback(() => setValue(false), []);

  return { value, toggle, onOpen, onClose } as const;
};

export default useToggle;
