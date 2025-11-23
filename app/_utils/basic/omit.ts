const omit = <T, K extends Array<string>>(
  obj: T,
  keys: K
): Omit<T, K[number]> => {
  const result = { ...obj };

  keys.forEach((key) => {
    delete (result as any)[key];
  });

  return result;
};

export default omit;
