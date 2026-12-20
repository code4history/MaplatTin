import { MeshModel } from "./model.js";
/** この網の中継点を、旧方式（許容幅 1 つ）でしか再現できないと覚える。 */
export declare function markLegacyMethod(model: MeshModel): void;
/** この網が旧方式でしか再現できないか。 */
export declare function usesLegacyMethod(model: MeshModel | undefined): boolean;
