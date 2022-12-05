import { IpageCustom } from '../../reducers/page';

const mergeValidationSchemas = (pages: Array<IpageCustom>) => {
  const validationSchemas: Array<any> = [];

  pages.forEach((page) => {
    if (page.validationsSchema) {
      validationSchemas.push(page.validationsSchema);
    }
  });

  const merge = (...schemas: any) => {
    const [first, ...rest] = schemas;

    const merged = rest.reduce(
      (mergedSchemas: any, schema: any) => mergedSchemas.concat(schema),
      first,
    );

    return merged;
  };

  return merge(...validationSchemas);
};

export { mergeValidationSchemas };
