import { Feature } from "ol";
import { SimpleGeometry, MultiPoint } from "ol/geom";
import { Style, Stroke, Fill } from "ol/style";
import CircleStyle from "ol/style/Circle";
import { GeometryFunction } from "ol/style/Style";

export const styles = (strokeWidth: number) => [
  new Style({
    stroke: new Stroke({
      color: "rgba(7, 127, 104, 1)",
      width: strokeWidth,
    }),
    fill: undefined,
  }),
  new Style({
    image: new CircleStyle({
      radius: 0,
      fill: new Fill({
        color: "rgba(255, 255, 255)",
      }),
      stroke: new Stroke({
        color: "rgba(7, 127, 104, 1)",
        width: strokeWidth,
      }),
    }),
    geometry: function (feature: Feature) {
      let coordinates;
      const geometry = feature.getGeometry();
      if (geometry instanceof SimpleGeometry) {
        coordinates = geometry.getCoordinates();
        if (coordinates?.length) coordinates = coordinates[0];
      }
      return new MultiPoint(coordinates);
    } as GeometryFunction,
  }),
];
