export interface InstitutionProps {
  id: string;
  creation_date: string;
  modified_date: string;
  corporate_name: string;
  label?: string;
  cnpj: string;
  responsible: string;
  mobile_number: string;
  postal_code: string;
  address: string;
  number: string;
  neighborhood: string;
  complement: string;
  state: string;
  city: string;
  is_active: boolean;
}
