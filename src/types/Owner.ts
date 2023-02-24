export interface IOwners {
  id?: string;
  creation_date?: string;
  modified_date?: string;

  application_type: string;
  name: string;
  document_number: string;
  identity_document: string;
  ssp: string;
  email: string;
  birth_date: string;
  mobile_number: string;
  nationality: string;
  marital_status: string;
  nativity: string;
  address_type: string;
  postal_code: string;
  address: string;
  number: string;
  neighborhood: string;
  complement?: string;
  state: string;
  city: string;
  property: string;
  owner_documents?: string[];

  file?: string[];
}
