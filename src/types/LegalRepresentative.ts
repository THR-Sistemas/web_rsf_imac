export interface ILegalRepresentative {
  id?: string;
  creation_date?: string;
  modified_date?: string;

  name: string;
  document_number: string;
  identity_document: string;
  ssp: string;
  representation_function: string;
  mobile_number: string;
  email: string;
  postal_code: string;
  address: string;
  number: string;
  neighborhood: string;
  complement: string;
  state: string;
  city: string;
  property: string;

  file?: string[];
  local_representative_documents?: string[];
}

export interface ILegalRepresentativeDocument {
  name: string;
  file: string;
  format?: string;
  active?: boolean;
  local_representative: string;
}
