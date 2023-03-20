import React, { useRef, useState, useEffect } from 'react';
import './Map.css';
import MapContext from './MapContext';
import * as ol from 'ol';
import { Coordinate } from 'ol/coordinate';
import Div from 'components/styled/Containers/Div';

interface MapProps {
  children: React.ReactFragment;
  center: Coordinate;
  zoom: number;
}

const Map: React.FC<MapProps> = ({ children, zoom, center }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<any>(null);

  // on component mount
  useEffect(() => {
    let options = {
      view: new ol.View({ zoom, center }),
      layers: [],
      controls: [],
      overlays: [],
    };

    let mapObject = new ol.Map(options);

    mapObject.setTarget(mapRef.current!);

    setMap(mapObject);

    return () => mapObject.setTarget(undefined);
  }, []);

  // zoom change handler
  useEffect(() => {
    if (!map) return;

    map.getView().setZoom(zoom);
  }, [zoom]);

  // center change handler
  useEffect(() => {
    if (!map) return;

    map.getView().setCenter(center);
  }, [center]);

  return (
    <MapContext.Provider value={{ map }}>
      <Div ref={mapRef} className="ol-map">
        {children}
      </Div>
    </MapContext.Provider>
  );
};
export default Map;
