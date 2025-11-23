const getNumbersFromPhone = (phone: string) => {
  return phone.replace(/\D/g, '');
};

export default getNumbersFromPhone;
