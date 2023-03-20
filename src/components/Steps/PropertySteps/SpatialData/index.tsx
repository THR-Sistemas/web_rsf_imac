import React from 'react';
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

const geojsonObject = mapConfig.geojsonObject;

const SpatialData = () => {
  const center = mapConfig.center;
  const zoom = 12;

  return (
    <Flex width="100%" height="100%" flexDirection="column" alignItems="center">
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
  );
};

export default SpatialData;
