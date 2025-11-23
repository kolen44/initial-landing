const prepareCookieValue = (value: string | undefined) => {
  let item: string | undefined | null;

  if (value) {
    if (value === 'undefined') {
      item = undefined;
    } else if (value === 'null') {
      item = null;
    } else {
      item = value;
    }
  }

  return item;
};

export default prepareCookieValue;
