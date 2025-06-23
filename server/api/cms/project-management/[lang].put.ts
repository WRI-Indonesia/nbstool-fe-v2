import { useValidatedBody } from "h3-zod";
import { z } from "zod";
import { Prisma } from ".prisma/client";
import type { ApiResponseDto } from "~/models/api/api-response.dto";
import { translationCodeHandler } from "~/utils/error-handler";
import { prisma } from "~/prisma/db";
import { ProjectManagementDto } from "~/models/cms/interactive-map/project-management.dto";

export default defineEventHandler(
  async (event): Promise<ApiResponseDto<ProjectManagementDto | null>> => {
    try {
      const translationCode = (
        getRouterParam(event, "lang") as string
      ).toLowerCase();
      translationCodeHandler(translationCode);

      const body: ProjectManagementDto = await useValidatedBody(event, {
        landing: z.object({
          PM1: z.string(),
          PM2: z.string(),
          PM3: z.string(),
          PM4: z.string(),
          PM5: z.string(),
          PM6: z.string(),
          PM7: z.string(),
          PM8: z.string(),
          PM9: z.string(),
          PM10: z.string(),
          PM11: z.string(),
          PM12: z.string(),
          PM13: z.string(),
        }),
        detail: z.object({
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
          H11: z.string(),
          H12: z.string(),
          H13: z.string(),
          B1: z.string(),
          B2: z.string(),
        }),
        deleteProjectModal: z.object({
          DPM1: z.string(),
          DPM2: z.string(),
          DPM3: z.string(),
          DPM4: z.string(),
        }),
        editProjectModal: z.object({
          EDM1: z.string(),
          EDM2: z.string(),
          EDM3: z.string(),
          EDM4: z.string(),
        }),
      });

      const cms = await prisma.cms.upsert({
        where: { lang: translationCode },
        create: {
          lang: translationCode,
          projectManagement: body as unknown as Prisma.JsonObject,
        },
        update: {
          projectManagement: body as unknown as Prisma.JsonObject,
        },
      });
      const projectManagement: ProjectManagementDto =
        cms.projectManagement as unknown as ProjectManagementDto;

      return {
        status: "success",
        message: "success",
        result: { ...projectManagement },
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
