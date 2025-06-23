import { useValidatedBody } from "h3-zod";
import { z } from "zod";
import { Prisma } from ".prisma/client";
import type { ApiResponseDto } from "~/models/api/api-response.dto";
import { translationCodeHandler } from "~/utils/error-handler";
import { prisma } from "~/prisma/db";
import { CookieDto } from "~/models/cms/cookie.dto";

export default defineEventHandler(
  async (event): Promise<ApiResponseDto<CookieDto | null>> => {
    try {
      const translationCode = (
        getRouterParam(event, "lang") as string
      ).toLowerCase();
      translationCodeHandler(translationCode);

      const body: CookieDto = await useValidatedBody(event, {
        title: z.string(),
        description: z.string(),
        allowBtn: z.string(),
        rejectBtn: z.string(),
      });

      const cms = await prisma.cms.upsert({
        where: { lang: translationCode },
        create: {
          lang: translationCode,
          cookie: body as unknown as Prisma.JsonObject,
        },
        update: {
          cookie: body as unknown as Prisma.JsonObject,
        },
      });
      const cookieData: CookieDto = cms.cookie as unknown as CookieDto;

      return {
        status: "success",
        message: "success",
        result: { ...cookieData },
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
