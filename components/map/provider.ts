import type { InjectionKey } from "vue";
import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";
import { Geometry } from "ol/geom";
import { Draw } from "ol/interaction";
import Polygon from "ol/geom/Polygon";
import OlMap from "ol/Map";
import type {
  LayerDto,
  LayerLegendDto,
  LayerTitle,
} from "~/components/map/sidebar/layer";
import type { ClimateDto } from "~/components/map/data-analyzer/3-current-condition/climate";
import type { PeopleDto } from "~/components/map/data-analyzer/3-current-condition/people";
import type { SiteInformationDto } from "~/components/map/data-analyzer/3-current-condition/site-information";
import type { NatureDto } from "~/components/map/data-analyzer/3-current-condition/nature";
import type { BenefitDto } from "~/components/map/data-analyzer/4-benefit";

type TMapProvider = { get: () => OlMap | null };
type TStageProvider = { get: () => number; set: (stage: number) => void };
type THistoryProvider = { get: () => number; set: (history: number) => void };
type TVectorLayerProvider = {
  get: () => VectorLayer<VectorSource<Geometry>>;
  set: (vectorLayer: VectorLayer<VectorSource<Geometry>>) => void;
};
type TDrawInteractionProvider = {
  get: () => Draw | null;
  set: (interaction: Draw | null) => void;
};
type TPolygonProvider = {
  get: () => Polygon | null;
  set: (polygon: Polygon | null) => void;
};
type TLayerListProvider = {
  get: () => Map<LayerTitle, LayerDto>;
  set: (layerList: Map<LayerTitle, LayerDto>) => void;
};
type TLegendListProvider = {
  get: () => LayerLegendDto[];
  set: (legendList: LayerLegendDto[]) => void;
};
type TCurrentLayerProvider = {
  get: () => LayerDto | null;
  set: (layer: LayerDto | null) => void;
};
type TIdsLoadingProvider = {
  get: () => number[];
  set: (ids: number[]) => void;
};
type TIsShowLayerListProvider = {
  get: () => boolean;
  set: (show: boolean) => void;
};
type TReselectLocationProvider = () => void;
type TGoBackProvider = () => void;
type TClimateProvider = {
  get: () => ClimateDto | null;
  set: (climate: ClimateDto | null) => void;
};
type TPeopleProvider<T> = {
  get: () => T | null;
  set: (people: T | null) => void;
};
type TSiteInformationProvider = {
  get: () => SiteInformationDto | null;
  set: (siteInformation: SiteInformationDto | null) => void;
};
type TNatureProvider = {
  get: () => NatureDto | null;
  set: (nature: NatureDto | null) => void;
};
type TBenefitProvider = {
  get: () => BenefitDto | null;
  set: (benefit: BenefitDto | null) => void;
};
type TIsShowDataAnalyzerProvider = {
  get: () => boolean;
  set: (show: boolean) => void;
};
type TCurrentBasemap = {
  get: () => string;
  set: (basemap: string) => void;
};
type TInterventionTypeArr = {
  get: () => ("Avoided Deforestation" | "Ecosystem Restoration")[];
  set: (arr: ("Avoided Deforestation" | "Ecosystem Restoration")[]) => void;
};
type TPolygonProviderNew = {
  get: () => Polygon | null;
  set: (polygon: Polygon | null) => void;
};

const mapProvider = Symbol() as InjectionKey<TMapProvider>;
const stageProvider = Symbol() as InjectionKey<TStageProvider>;
const historyProvider = Symbol() as InjectionKey<THistoryProvider>;
const vectorLayerProvider = Symbol() as InjectionKey<TVectorLayerProvider>;
const drawInteractionProvider =
  Symbol() as InjectionKey<TDrawInteractionProvider>;
const polygonProvider = Symbol() as InjectionKey<TPolygonProvider>;
const layerListProvider = Symbol() as InjectionKey<TLayerListProvider>;
const legendListProvider = Symbol() as InjectionKey<TLayerListProvider>;
const currentLayerProvider = Symbol() as InjectionKey<TCurrentLayerProvider>;
const idsLoadingProvider = Symbol() as InjectionKey<TIdsLoadingProvider>;
const isShowLayerListProvider =
  Symbol() as InjectionKey<TIsShowLayerListProvider>;
const reselectLocationProvider =
  Symbol() as InjectionKey<TReselectLocationProvider>;
const goBackProvider = Symbol() as InjectionKey<TGoBackProvider>;
const climateProvider = Symbol() as InjectionKey<TClimateProvider>;
const peopleProvider = Symbol() as InjectionKey<TPeopleProvider<PeopleDto>>;
const natureProvider = Symbol() as InjectionKey<TNatureProvider>;
const siteInformationProvider =
  Symbol() as InjectionKey<TSiteInformationProvider>;
const benefitProvider = Symbol() as InjectionKey<TBenefitProvider>;
const isShowDataAnalyzerProvider =
  Symbol() as InjectionKey<TIsShowDataAnalyzerProvider>;
const currentBasemapProvider = Symbol() as InjectionKey<TCurrentBasemap>;
const interventionTypeProvider = Symbol() as InjectionKey<TInterventionTypeArr>;
const newPolygonProvider = Symbol() as InjectionKey<TPolygonProviderNew>;

export {
  mapProvider,
  stageProvider,
  vectorLayerProvider,
  drawInteractionProvider,
  polygonProvider,
  layerListProvider,
  legendListProvider,
  currentLayerProvider,
  idsLoadingProvider,
  isShowLayerListProvider,
  reselectLocationProvider,
  goBackProvider,
  climateProvider,
  peopleProvider,
  natureProvider,
  siteInformationProvider,
  benefitProvider,
  isShowDataAnalyzerProvider,
  currentBasemapProvider,
  interventionTypeProvider,
  newPolygonProvider,
  historyProvider,
};
export type {
  TMapProvider,
  TStageProvider,
  TVectorLayerProvider,
  TDrawInteractionProvider,
  TPolygonProvider,
  TLayerListProvider,
  TLegendListProvider,
  TCurrentLayerProvider,
  TIdsLoadingProvider,
  TIsShowLayerListProvider,
  TReselectLocationProvider,
  TGoBackProvider,
  TClimateProvider,
  TPeopleProvider,
  TNatureProvider,
  TSiteInformationProvider,
  TBenefitProvider,
  TIsShowDataAnalyzerProvider,
  TCurrentBasemap,
  TInterventionTypeArr,
  TPolygonProviderNew,
  THistoryProvider,
};
