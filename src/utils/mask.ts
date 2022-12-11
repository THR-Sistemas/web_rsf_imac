export const unmaskValue = (value: string) => {
  return value?.replace(/\D/g, '');
};
