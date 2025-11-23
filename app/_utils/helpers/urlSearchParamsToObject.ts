const urlSearchParamsToObject = (
  params: URLSearchParams
): { [key: string]: string } => {
  const result: { [key: string]: string } = {};

  params.forEach((value, key) => {
    result[key] = value;
  });

  return result;
};

export default urlSearchParamsToObject;
