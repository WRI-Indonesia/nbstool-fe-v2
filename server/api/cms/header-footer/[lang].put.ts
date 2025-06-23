import { useValidatedBody } from "h3-zod";
import { z } from "zod";
import { Prisma } from ".prisma/client";
import type { ApiResponseDto } from "~/models/api/api-response.dto";
import { translationCodeHandler } from "~/utils/error-handler";
import { prisma } from "~/prisma/db";
import { HeaderFooterDto } from "~/models/cms/interactive-map/header-footer.dto";

export default defineEventHandler(
  async (event): Promise<ApiResponseDto<HeaderFooterDto | null>> => {
    try {
      const translationCode = (
        getRouterParam(event, "lang") as string
      ).toLowerCase();
      translationCodeHandler(translationCode);

      const body: HeaderFooterDto = await useValidatedBody(event, {
        H1: z.string(),
        H2: z.string(),
        H3: z.string(),
        H4: z.string(),
        H5: z.string(),
        H6: z.string(),
        H7: z.string(),
        H8: z.string(),
        H9: z.string(),
        H10: z.string(),
        F1: z.string(),
        F2: z.string(),
        F3: z.string(),
        F4: z.string(),
        F5: z.string(),
        F6: z.string(),
        F7: z.string(),
        F8: z.string(),
      });

      const cms = await prisma.cms.upsert({
        where: { lang: translationCode },
        create: {
          lang: translationCode,
          headerFooter: body as unknown as Prisma.JsonObject,
        },
        update: {
          headerFooter: body as unknown as Prisma.JsonObject,
        },
      });
      const headerFooter: HeaderFooterDto =
        cms.headerFooter as unknown as HeaderFooterDto;

      return {
        status: "success",
        message: "success",
        result: { ...headerFooter },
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
