type RestoreCaretPositionParams = {
  input: EventTarget & HTMLInputElement;
  oldValue: string;
  newValue: string;
  selectionStart: number;
  selectionEnd: number;
};

const restoreCaretPosition = (params: RestoreCaretPositionParams) => {
  const { input, oldValue, newValue, selectionStart, selectionEnd } = params;

  let newSelectionStart = selectionStart;
  let newSelectionEnd = selectionEnd;

  const oldValueDigits = oldValue.replace(/\D/g, '');
  const newValueDigits = newValue.replace(/\D/g, '');

  const unformattedValuesDifference = Math.abs(
    oldValueDigits.length - newValueDigits.length
  );
  const formattedValuesDifference = Math.abs(oldValue.length - newValue.length);

  if (formattedValuesDifference > unformattedValuesDifference) {
    if (newValueDigits.length > oldValueDigits.length) {
      newSelectionStart +=
        formattedValuesDifference - unformattedValuesDifference;
      newSelectionEnd +=
        formattedValuesDifference - unformattedValuesDifference;
    } else {
      newSelectionStart -=
        formattedValuesDifference - unformattedValuesDifference;
      newSelectionEnd -=
        formattedValuesDifference - unformattedValuesDifference;
    }
  }

  requestAnimationFrame(() => {
    input.setSelectionRange(newSelectionStart, newSelectionEnd);
  });
};

export default restoreCaretPosition;
