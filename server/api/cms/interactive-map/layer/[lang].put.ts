import { useValidatedBody } from "h3-zod";
import { z } from "zod";
import { Prisma } from ".prisma/client";
import type { ApiResponseDto } from "~/models/api/api-response.dto";
import { translationCodeHandler } from "~/utils/error-handler";
import { prisma } from "~/prisma/db";
import { LayerDto } from "~/models/cms/interactive-map/layer.dto";

export default defineEventHandler(
  async (event): Promise<ApiResponseDto<LayerDto | null>> => {
    try {
      const translationCode = (
        getRouterParam(event, "lang") as string
      ).toLowerCase();
      translationCodeHandler(translationCode);

      const body: LayerDto = await useValidatedBody(event, {
        layers: z.array(
          z.object({
            id: z.number(),
            group_image: z.string(),
            order_no: z.number(),
            title: z.string(),
            items: z.array(
              z.object({
                citation: z.string().optional().default(""),
                content_date: z.string().optional().default(""),
                data_format: z.string().optional().default(""),
                description: z.string().optional().default(""),
                disclaimer: z.string().optional().default(""),
                format: z.string().optional().default(""),
                id: z.number(),
                layers: z.string().optional().default(""),
                matrix_set: z.string().optional().default(""),
                name: z.string().optional().default(""),
                service: z.string().optional().default(""),
                source: z.string().optional().default(""),
                source_link: z.string().optional().default(""),
                spatial_resolution: z.string().optional().default(""),
                srs: z.string().optional().default(""),
                styles: z.string().optional().default(""),
                url: z.string().optional().default(""),
                version: z.string().optional().default(""),
                groupId: z.number(),
                short_description: z.string(),
              }),
            ),
          }),
        ),
      });

      const cms = await prisma.cms.upsert({
        where: { lang: translationCode },
        create: {
          lang: translationCode,
          layer: body as unknown as Prisma.JsonObject,
        },
        update: {
          layer: body as unknown as Prisma.JsonObject,
        },
      });
      const layerData: LayerDto = cms.layer as unknown as LayerDto;

      return {
        status: "success",
        message: "success",
        result: { ...layerData },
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
  },
);
