import type { InjectionKey } from "vue";

type TCCBDataProvider = { get: () => Object; set: (data: Object) => void };

const ccbProvider = Symbol() as InjectionKey<TCCBDataProvider>;

export { ccbProvider };
export type { TCCBDataProvider };
