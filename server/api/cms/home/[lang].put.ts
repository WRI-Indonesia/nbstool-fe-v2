import { z } from "zod";
import { useValidatedBody } from "h3-zod";
import { Prisma } from "@prisma/client";
import { prisma } from "~/prisma/db";
import { translationCodeHandler } from "~/utils/error-handler";
import type { ApiResponseDto } from "~/models/api/api-response.dto";
import type { HomeDto } from "~/models/cms/home.dto";

export default defineEventHandler(
  async (event): Promise<ApiResponseDto<HomeDto | null>> => {
    try {
      const translationCode = (
        getRouterParam(event, "lang") as string
      ).toLowerCase();
      translationCodeHandler(translationCode);

      const body: HomeDto = await useValidatedBody(event, {
        // landing
        landingTitle: z.string(),
        landingDesc: z.string(),
        landingPrimaryBtn: z.string(),
        // overview
        overviewTitle: z.string(),
        // walkthroughBtnTitle: z.string(),
        overviews: z.array(
          z.object({
            id: z.number(),
            title: z.string(),
            description: z.string(),
            features: z.array(
              z.object({
                id: z.number(),
                title: z.string(),
                description: z.string(),
                tag: z.string(),
                imgUrl: z.string(),
                imgAlt: z.string(),
                overviewId: z.number(),
              }),
            ),
          }),
        ),
        // project
        projectPortfolioTitle: z.string(),
        projectPortfolioDesc: z.string(),
        projects: z.array(
          z.object({
            id: z.number(),
            title: z.string(),
            startDate: z.string(),
            endDate: z.string(),
            about: z.string(),
            description: z.string(),
            organizer: z.string(),
            imgUrl: z.string(),
            imgAlt: z.string(),
          }),
        ),
        // testimonial
        testimonialTitle: z.string(),
        testimonialSubTitle: z.string(),
        testimonialDesc: z.string(),
        testimonials: z.array(
          z.object({
            id: z.number(),
            name: z.string(),
            title: z.string(),
            testimony: z.string(),
            imgUrl: z.string(),
            imgAlt: z.string(),
          }),
        ),
        // coalition
        coalitionTitle: z.string(),
        coalitionDesc: z.string(),
        coalitionMembers: z.array(
          z.object({
            id: z.number(),
            imgUrl: z.string(),
            imgAlt: z.string(),
          }),
        ),
        supportFrom: z.string(),
        strategicAdvisor: z.string(),
      });

      const cms = await prisma.cms.upsert({
        where: { lang: translationCode },
        create: {
          lang: translationCode,
          home: body as unknown as Prisma.JsonObject,
        },
        update: {
          home: body as unknown as Prisma.JsonObject,
        },
      });
      const homeData: HomeDto = cms.home as unknown as HomeDto;

      return {
        status: "success",
        message: "success",
        result: {
          ...homeData,
        },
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
