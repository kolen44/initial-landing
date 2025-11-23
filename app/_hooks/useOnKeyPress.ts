import { useEffect } from 'react';

const useOnKeyPress = (
  keysArray: Array<string>,
  callback: (event: KeyboardEvent) => void
) => {
  const onKeyPress = (event: KeyboardEvent) => {
    if (keysArray.includes(event.key)) {
      callback(event);
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', onKeyPress);

    return () => {
      document.removeEventListener('keydown', onKeyPress);
    };
  }, [callback]);
};

export default useOnKeyPress;
