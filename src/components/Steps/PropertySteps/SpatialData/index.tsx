import React, { useEffect, useState } from 'react';
import Flex from '../../../styled/Containers/Flex';
import { Projection, fromLonLat, get } from 'ol/proj';
import GeoJSON from 'ol/format/GeoJSON';
import Map from 'components/Map';
import Layers from 'components/Layers/Layers';
import TileLayer from 'components/Layers/TileLayer';
import VectorLayer from 'components/Layers/VectorLayer';
import Controls from 'components/Controls/Controls';
import FullScreenControl from 'components/Controls/FullScreenControl';
import { mapConfig } from 'utils/SpatialData/config';
import { osm, vector } from 'utils/SpatialData';
import { FeatureStyles } from 'components/Features/Styles';
import Text from 'components/styled/Texts/Text';
import Img from 'components/styled/Images/Img';
import { toast } from 'react-toastify';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { geoUpload } from 'services/http/spatialData';
import { IGeoArea, IUploadFile } from 'types/SpatialData';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';
import { Coordinate } from 'ol/coordinate';

interface Props {
  methods: any;
  isDisabled: boolean;
}

const SpatialData = ({ methods, isDisabled }: Props) => {
  const [geoData, setGeoData] = useState<IGeoArea[] | null>();
  const [file, setFile] = useState<File | null>(null);
  const [center, setCenter] = useState<Coordinate>(mapConfig.center);
  const [zoom, setZoom] = useState(12);

  const geoAreaFromApi = methods.getValues('geoAreaFromApi');

  const { mutateAsync: uploadFile, isLoading: uploading } = useMutation<
    IGeoArea[],
    AxiosError<ResponseErrors>,
    IUploadFile
  >((zipFile) => geoUpload(zipFile), {
    onSuccess: (res) => {
      if (!res) return;

      setGeoData(res);
      setCenter(res[0]?.geometry?.coordinates?.[0]?.[1]);
    },
    onError: (error) => {
      parseErrors(error);
    },
  });

  const onSubmit = async (uploadedfile: File) => {
    if (!uploadedfile) return;

    const formattedDataForAPI = {
      file_uploaded: uploadedfile,
    };

    await uploadFile(formattedDataForAPI);
  };

  useEffect(() => {
    methods.register('uploadedZipFile');

    if (geoAreaFromApi?.results?.features[0]) {
      setGeoData(geoAreaFromApi);
      setCenter(
        geoAreaFromApi?.results?.features[0]?.geometry?.coordinates?.[0]?.[1],
      );
      setZoom(15);
    }
  }, []);

  return (
    <>
      {uploading && <LoadingModal />}
      <form>
        <Flex
          width="100%"
          height="100%"
          flexDirection={{
            xxsm: 'column',
            xsm: 'column',
            sm: 'column',
            md: 'column',
            lg: 'row',
          }}
          alignItems="center"
          style={{ columnGap: '5rem' }}
        >
          <Flex
            height="225px"
            width={{
              xxsm: '10rem',
              xsm: '18rem',
              md: '27.5rem',
              lg: '40%',
            }}
            bg="white"
            borderRadius="0.75rem"
            justifyContent="center"
            alignItems="center"
            className="shadow_lg"
            cursor={isDisabled ? 'not-allowed' : 'pointer'}
            onClick={async () => {
              if (isDisabled) return;

              const tempInput = document.createElement('input');
              tempInput.type = 'file';
              tempInput.onchange = () => {
                if (!tempInput.files) {
                  return;
                }

                const newFile = tempInput.files[0];

                setFile(newFile);

                if (newFile?.type !== 'application/x-zip-compressed') {
                  setFile(null);
                  setGeoData(null);
                  setCenter(mapConfig.center);
                  setZoom(12);
                  return toast.error('O arquivo deve ser um zip');
                }

                methods.setValue('uploadedZipFile', newFile);

                onSubmit(newFile);

                setZoom(15);
              };

              tempInput.click();
            }}
          >
            <Flex
              width="90%"
              height="80%"
              flexDirection="column"
              alignItems="center"
              justifyContent="center"
              bg="dark-primary-50"
              borderRadius="0.625rem"
              border="2px dotted #ced4db"
              cursor={isDisabled ? 'not-allowed' : 'pointer'}
              style={{ wordBreak: 'break-word' }}
            >
              <Img
                src="/icons/file_upload_icon.svg"
                height="65px"
                width="65px"
                cursor={isDisabled ? 'not-allowed' : 'pointer'}
              />
              {file ? (
                <Text
                  width="100%"
                  textAlign="center"
                  mt="1rem"
                  color="blue-positive"
                  fontWeight="bolder"
                  fontSize={{
                    md: '1.2rem',
                    lg: '1rem',
                    xl: '1.2rem',
                  }}
                >
                  {file.name}
                </Text>
              ) : (
                <>
                  <Text
                    mt="1rem"
                    color="blue-positive"
                    fontWeight="bolder"
                    fontSize="1.2rem"
                  >
                    Clique aqui
                  </Text>
                  <Text textAlign="center">
                    ou arraste o arquivo <br /> Shapefile
                  </Text>
                </>
              )}
            </Flex>
          </Flex>

          <Flex
            width="60%"
            height="100%"
            alignItems="center"
            justifyContent="center"
          >
            <Map center={fromLonLat(center)} zoom={zoom}>
              <Layers>
                <TileLayer source={osm()} zIndex={0} />

                {geoAreaFromApi?.results?.features[0] ? (
                  <>
                    {geoAreaFromApi?.results?.features?.map(
                      (geoJsonMap: IGeoArea) => {
                        return (
                          <>
                            <VectorLayer
                              key={Math.random()}
                              source={vector({
                                features: new GeoJSON().readFeatures(
                                  geoJsonMap.geometry,
                                  {
                                    featureProjection: get(
                                      'EPSG:3857',
                                    ) as Projection,
                                  },
                                ),
                              })}
                              style={
                                geoJsonMap.geometry.type === 'Polygon'
                                  ? FeatureStyles.Polygon
                                  : FeatureStyles.MultiPolygon
                              }
                            />
                          </>
                        );
                      },
                    )}
                  </>
                ) : (
                  <>
                    {geoData?.map((geoJsonMap: IGeoArea) => {
                      return (
                        <>
                          <VectorLayer
                            key={Math.random()}
                            source={vector({
                              features: new GeoJSON().readFeatures(
                                geoJsonMap.geometry,
                                {
                                  featureProjection: get(
                                    'EPSG:3857',
                                  ) as Projection,
                                },
                              ),
                            })}
                            style={
                              geoJsonMap.geometry.type === 'Polygon'
                                ? FeatureStyles.Polygon
                                : FeatureStyles.MultiPolygon
                            }
                          />
                        </>
                      );
                    })}
                  </>
                )}
              </Layers>

              <Controls>
                <FullScreenControl />
              </Controls>
            </Map>
          </Flex>
        </Flex>
      </form>
    </>
  );
};

export default SpatialData;
