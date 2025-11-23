const formatPhoneNumber = (value: string, oldValue?: string) => {
  const digitValue = value.replace(/\D/g, '');

  if (digitValue.length > 0) {
    if (oldValue?.startsWith(value)) {
      // If user deletes something from the end of the phone number, we allow
      // to do so, and just remove deleted substring
      return value;
    }

    return `+${digitValue}`;
  } else if (value === '+') {
    return value;
  }

  return '';
};

export default formatPhoneNumber;
