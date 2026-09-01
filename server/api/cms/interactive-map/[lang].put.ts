import { useValidatedBody } from "h3-zod";
import { z } from "zod";
import { Prisma } from ".prisma/client";
import type { ApiResponseDto } from "~/models/api/api-response.dto";
import { translationCodeHandler } from "~/utils/error-handler";
import { prisma } from "~/prisma/db";
import { InteractiveMapDto } from "~/models/cms/interactive-map/interactive-map.dto";

export default defineEventHandler(
  async (event): Promise<ApiResponseDto<InteractiveMapDto | null>> => {
    try {
      const translationCode = (
        getRouterParam(event, "lang") as string
      ).toLowerCase();
      translationCodeHandler(translationCode);

      const body: InteractiveMapDto = await useValidatedBody(event, {
        O1: z.string(),
        O2: z.string(),
        O3: z.string(),
        L1: z.string(),
        L2: z.string(),
        L3: z.string(),
        BM1: z.string(),
        BM2: z.string(),
        E1: z.string(),
        E2: z.string(),
        E3: z.string(),
        E4: z.string(),
        E5: z.string(),
        E6: z.string(),
        LD1: z.string(),
        LD2: z.string(),
        LD3: z.string(),
        LD4: z.string(),
        LD5: z.string(),
        BC1: z.string(),
        BC2: z.string(),
        BC3: z.string(),
        BC4: z.string(),
        BC5: z.string(),
        BC6: z.string(),
        U1: z.string(),
        U2: z.string(),
        U3: z.string(),
      });

      const cms = await prisma.cms.upsert({
        where: { lang: translationCode },
        create: {
          lang: translationCode,
          interactiveMap: body as unknown as Prisma.JsonObject,
        },
        update: {
          interactiveMap: body as unknown as Prisma.JsonObject,
        },
      });
      const interactiveMap: InteractiveMapDto =
        cms.interactiveMap as unknown as InteractiveMapDto;

      return {
        status: "success",
        message: "success",
        result: { ...interactiveMap },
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
