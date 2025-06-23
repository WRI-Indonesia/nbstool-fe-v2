import { useValidatedBody } from "h3-zod";
import { z } from "zod";
import { Prisma } from ".prisma/client";
import type { ApiResponseDto } from "~/models/api/api-response.dto";
import { translationCodeHandler } from "~/utils/error-handler";
import { prisma } from "~/prisma/db";
import { AuthDto } from "~/models/cms/interactive-map/auth.dto";

export default defineEventHandler(
  async (event): Promise<ApiResponseDto<AuthDto | null>> => {
    try {
      const translationCode = (
        getRouterParam(event, "lang") as string
      ).toLowerCase();
      translationCodeHandler(translationCode);

      const body: AuthDto = await useValidatedBody(event, {
        login: z.object({
          L1: z.string(),
          L2: z.string(),
          L3: z.string(),
          L4: z.string(),
          L5: z.string(),
          L6: z.string(),
          L7: z.string(),
          L8: z.string(),
          L9: z.string(),
          L10: z.string(),
          V1: z.string(),
          V2: z.string(),
          V3: z.string(),
          V4: z.string(),
        }),
        signUp: z.object({
          SU1: z.string(),
          SU2: z.string(),
          SU3: z.string(),
          SU4: z.string(),
          SU5: z.string(),
          SU6: z.string(),
          SU7: z.string(),
          SU8: z.string(),
          SU9: z.string(),
          SU10: z.string(),
          SU11: z.string(),
          SU12: z.string(),
          SU13: z.string(),
          SU14: z.string(),
          SU15: z.string(),
          SU16: z.string(),
          SU17: z.string(),
          SU18: z.string(),
          SU19: z.string(),
          SU20: z.string(),
          SU21: z.string(),
          SU22: z.string(),
          SU23: z.string(),
          SU24: z.string(),
          SU25: z.string(),
          SU26: z.string(),
          SU27: z.string(),
          SU28: z.string(),
        }),
        forgetPassword: z.object({
          FP1: z.string(),
          FP2: z.string(),
          FP3: z.string(),
          FP4: z.string(),
          FP5: z.string(),
          FP6: z.string(),
          FP7: z.string(),
          FP8: z.string(),
          FP9: z.string(),
        }),
        resetPassword: z.object({
          RP1: z.string(),
          RP2: z.string(),
          RP3: z.string(),
          RP4: z.string(),
          RP5: z.string(),
          RP6: z.string(),
        }),
        activate: z.object({
          A1: z.string(),
          A2: z.string(),
          A3: z.string(),
          A4: z.string(),
          A5: z.string(),
        }),
        verifyAccount: z.object({
          VA1: z.string(),
          VA2: z.string(),
        }),
      });

      const cms = await prisma.cms.upsert({
        where: { lang: translationCode },
        create: {
          lang: translationCode,
          auth: body as unknown as Prisma.JsonObject,
        },
        update: {
          auth: body as unknown as Prisma.JsonObject,
        },
      });
      const auth: AuthDto = cms.auth as unknown as AuthDto;

      return {
        status: "success",
        message: "success",
        result: { ...auth },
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
