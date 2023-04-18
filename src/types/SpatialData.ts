export interface IUploadFile {
  property_id?: string;
  file_uploaded: File;
}

interface IProperties {
  recibo: string;
  modfiscais: number;
  tema: string;
  area: number;
  municipio: string;
  estado: string;
  property: string;
}

interface IGeometry {
  center: number[];
  type: string;
  coordinates: number[][][];
}

export interface IGeoArea {
  id: string;
  type: string;
  properties: IProperties;
  geometry: IGeometry;
}
