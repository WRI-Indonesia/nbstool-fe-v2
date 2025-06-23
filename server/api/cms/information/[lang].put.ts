import { useValidatedBody } from "h3-zod";
import { z } from "zod";
import { Prisma } from ".prisma/client";
import type { ApiResponseDto } from "~/models/api/api-response.dto";
import { translationCodeHandler } from "~/utils/error-handler";
import { prisma } from "~/prisma/db";
import { InformationDto } from "~/models/cms/interactive-map/information.dto";

export default defineEventHandler(
  async (event): Promise<ApiResponseDto<InformationDto | null>> => {
    try {
      const translationCode = (
        getRouterParam(event, "lang") as string
      ).toLowerCase();
      translationCodeHandler(translationCode);

      const body: InformationDto = await useValidatedBody(event, {
        SI1: z.string(),
        SI2: z.string(),
        SI3: z.string(),
        SI4: z.string(),
        SI5: z.string(),
        SI6: z.string(),
        SI7: z.string(),
        SI8: z.string(),
        SI9: z.string(),
        N1: z.string(),
        N2: z.string(),
        N3: z.string(),
        N4: z.string(),
        C1: z.string(),
        C2: z.string(),
        C3: z.string(),
        C4: z.string(),
      });

      const cms = await prisma.cms.upsert({
        where: { lang: translationCode },
        create: {
          lang: translationCode,
          information: body as unknown as Prisma.JsonObject,
        },
        update: {
          information: body as unknown as Prisma.JsonObject,
        },
      });
      const informationData: InformationDto =
        cms.information as unknown as InformationDto;

      return {
        status: "success",
        message: "success",
        result: { ...informationData },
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
