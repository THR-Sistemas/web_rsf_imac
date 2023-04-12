import React, { useState } from 'react';
import Flex from '../../../styled/Containers/Flex';

import { fromLonLat, get } from 'ol/proj';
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

const geojsonObject = mapConfig.geojsonObject;

const SpatialData = () => {
  const [file, setFile] = useState<File | null>(null);
  const center = mapConfig.center;
  const zoom = 12;

  return (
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
      style={{ columnGap: '4rem' }}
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
        cursor="pointer"
        onClick={async () => {
          const tempInput = document.createElement('input');
          tempInput.type = 'file';
          tempInput.onchange = () => {
            if (!tempInput.files) {
              return;
            }

            const newFile = tempInput.files[0];
            setFile(newFile);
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
          cursor="pointer"
          style={{ wordBreak: 'break-word' }}
        >
          <Img
            src="/icons/file_upload_icon.svg"
            height="65px"
            width="65px"
            cursor="pointer"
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
                ou arraste o arquivo do <br /> documento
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

            <VectorLayer
              source={vector({
                features: new GeoJSON().readFeatures(geojsonObject, {
                  featureProjection: get('EPSG:3857') as any,
                }),
              })}
              style={FeatureStyles.MultiPolygon}
            />
          </Layers>

          <Controls>
            <FullScreenControl />
          </Controls>
        </Map>
      </Flex>
    </Flex>
  );
};

export default SpatialData;
