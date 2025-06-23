<script lang="ts">
import {
  CoalitionMemberDto,
  HomeDto,
  OverviewDto,
  ProjectPortfolioDto,
  TestimonialDto,
} from "~/models/cms/home.dto";
import { LayerDto } from "~/models/cms/interactive-map/layer.dto";
import { CookieDto } from "~/models/cms/cookie.dto";
import { DataAnalyzerDto } from "~/models/cms/interactive-map/data-analyzer.dto";
import { InteractiveMapDto } from "~/models/cms/interactive-map/interactive-map.dto";
import { ProjectManagementDto } from "~/models/cms/interactive-map/project-management.dto";
import { HeaderFooterDto } from "~/models/cms/interactive-map/header-footer.dto";
import { AuthDto } from "~/models/cms/interactive-map/auth.dto";
import { InformationDto } from "~/models/cms/interactive-map/information.dto";

export default defineNuxtComponent({
  setup() {
    useHead({
      title: "NbS Tools: CMS",
    });
  },
  data() {
    return {
      isLoading: false,
      locales: [
        { code: "en", name: "English" },
        { code: "id", name: "Bahasa Indonesia" },
        { code: "th", name: "Thailand" },
        { code: "km", name: "Cambodia" },
        { code: "tl", name: "Philippines" },
        { code: "vi", name: "Vietnam" },
      ],
    };
  },
  methods: {
    changeLocale(e: Event) {
      if (process.client) {
        const el = e.target as HTMLInputElement;
        localStorage.setItem("selectedLocale", el.value);
      }
    },
    handleHome(data: object[] | object[][]) {
      return {
        ...(data[0] as object[])[0],
        overviews: (data[1] as object[]).map((x) => ({
          ...x,
          features: (data[2] as object[]).filter(
            (d) => "overviewId" in d && "id" in x && d.overviewId === x.id,
          ),
        })) as OverviewDto[],
        projects: data[3] as ProjectPortfolioDto[],
        testimonials: data[4] as TestimonialDto[],
        coalitionMembers: data[5] as CoalitionMemberDto[],
      } as HomeDto;
    },
    handleCookie(data: object[] | object[][]) {
      return {
        ...(data[0] as object[])[0],
      } as CookieDto;
    },
    handleLayers(data: object[] | object[][]) {
      return {
        layers: (data[0] as object[]).map((x) => ({
          ...x,
          items: (data[1] as object[]).filter(
            (d) => "groupId" in d && "id" in x && d.groupId === x.id,
          ),
        })),
      } as LayerDto;
    },
    handleDataAnalyzer(data: object[] | object[][]) {
      return {
        initial: (data[0] as object[])[0],
        drawPolygon: (data[1] as object[])[0],
        uploadShp: (data[2] as object[])[0],
        analyzing: (data[3] as object[])[0],
        currentCondition: (data[4] as object[])[0],
        currentConditionDetail: (data[5] as object[])[0],
        inputBenefit: (data[6] as object[])[0],
        benefit: (data[7] as object[])[0],
        benefitDetail: (data[8] as object[])[0],
        documentStandardModal: (data[9] as object[])[0],
        generateDocumentSuccess: (data[10] as object[])[0],
      } as DataAnalyzerDto;
    },
    handleInteractiveMap(data: object[] | object[][]) {
      return {
        ...(data[0] as object[])[0],
      } as InteractiveMapDto;
    },
    handleProjectManagement(data: object[] | object[][]) {
      return {
        landing: (data[0] as object[])[0],
        detail: (data[1] as object[])[0],
        deleteProjectModal: (data[2] as object[])[0],
        editProjectModal: (data[3] as object[])[0],
      } as ProjectManagementDto;
    },
    handleAuth(data: object[] | object[][]) {
      return {
        login: (data[0] as object[])[0],
        signUp: (data[1] as object[])[0],
        forgetPassword: (data[2] as object[])[0],
        resetPassword: (data[3] as object[])[0],
        activate: (data[4] as object[])[0],
        verifyAccount: (data[5] as object[])[0],
      } as AuthDto;
    },
    handleHeaderFooter(data: object[] | object[][]) {
      return {
        ...(data[0] as object[])[0],
      } as HeaderFooterDto;
    },
    handleInformation(data: object[] | object[][]) {
      return {
        ...(data[0] as object[])[0],
      } as InformationDto;
    },
  },
  computed: {
    formList() {
      return [
        {
          cmsUrl: "home",
          onChange: this.handleHome,
          title: "Home",
          sampleUrl: `/api/cms/home/excel/${this.$i18n.locale}`,
        },
        {
          cmsUrl: "cookie",
          onChange: this.handleCookie,
          title: "Cookie",
          sampleUrl: `/api/cms/cookie/excel/${this.$i18n.locale}`,
        },
        {
          cmsUrl: "interactive-map/layer",
          onChange: this.handleLayers,
          title: "Interactive Map - Layer",
          sampleUrl: `/api/cms/interactive-map/layer/excel/${this.$i18n.locale}`,
        },
        {
          cmsUrl: "interactive-map/data-analyzer",
          onChange: this.handleDataAnalyzer,
          title: "Interactive Map - Data Analyzer",
          sampleUrl: `/api/cms/interactive-map/data-analyzer/excel/${this.$i18n.locale}`,
        },
        {
          cmsUrl: "interactive-map",
          onChange: this.handleInteractiveMap,
          title: "Interactive Map - Other",
          sampleUrl: `/api/cms/interactive-map/excel/${this.$i18n.locale}`,
        },
        {
          cmsUrl: "project-management",
          onChange: this.handleProjectManagement,
          title: "Project Management",
          sampleUrl: `/api/cms/project-management/excel/${this.$i18n.locale}`,
        },
        {
          cmsUrl: "auth",
          onChange: this.handleAuth,
          title: "Auth",
          sampleUrl: `/api/cms/auth/excel/${this.$i18n.locale}`,
        },
        {
          cmsUrl: "header-footer",
          onChange: this.handleHeaderFooter,
          title: "Header & Footer",
          sampleUrl: `/api/cms/header-footer/excel/${this.$i18n.locale}`,
        },
        {
          cmsUrl: "information",
          onChange: this.handleInformation,
          title: "Information",
          sampleUrl: `/api/cms/information/excel/${this.$i18n.locale}`,
        },
      ];
    },
  },
});
</script>

<template>
  <section class="min-vh-100 pt-6 pb-4 px-md-4 px-3 max-w-lg mx-auto">
    <div
      class="d-flex justify-content-between gap-3 mb-4 align-items-center pt-3"
    >
      <h3>Content Management System</h3>
      <select
        v-model="$i18n.locale"
        class="border rounded-pill border-1 btn btn-sm btn-transparent px-2 py-1"
        @change="changeLocale"
      >
        <option value="en">EN&nbsp;🇺🇸</option>
        <option value="id">ID&nbsp;🇮🇩</option>
        <option value="th">TH&nbsp;🇹🇭</option>
        <option value="km">KM&nbsp;🇰🇭</option>
        <option value="tl">TL&nbsp;🇵🇭</option>
        <option value="vi">VI&nbsp;🇻🇳</option>
      </select>
    </div>
    <div v-for="form in formList" :key="form.cmsUrl">
      <CmsForm
        :cms-url="form.cmsUrl"
        :title="form.title"
        :on-change="form.onChange"
        :sample-url="form.sampleUrl"
      />
    </div>
  </section>
</template>
