export const removeEmptyValuesFromObject = (obj: { [key: string]: any }) => {
  if (!obj) return;
  Object.keys(obj).forEach((key: any) => {
    if (!obj[key]) {
      delete obj[key];
    }
  });
};
