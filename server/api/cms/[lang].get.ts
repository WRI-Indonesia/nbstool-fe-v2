import { translationCodeHandler } from "~/utils/error-handler";
import { prisma } from "~/prisma/db";
import { LayerDto } from "~/models/cms/interactive-map/layer.dto";

export default defineEventHandler(async (event) => {
  try {
    const translationCode = (
      getRouterParam(event, "lang") as string
    ).toLowerCase();
    translationCodeHandler(translationCode);

    const cms = await prisma.cms.findFirstOrThrow({
      where: { lang: translationCode },
    });

    // layer configuration
    const layer = cms.layer as unknown as LayerDto;

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const layerGroups = layer.layers.map(({ items, ...x }) => x);
    const layerItems = layer.layers.flatMap((x) => x.items);

    // result handler
    return {
      status: "success",
      message: "success",
      result: { ...cms, layer: { layerGroups, layerItems } },
    };
    // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  } catch (e: any) {
    setResponseStatus(event, e.statusCode ?? 500);
    return {
      status: "error",
      message: e.data?.errors ?? e.message ?? "Internal Server Error",
      result: null,
    };
  }
});
