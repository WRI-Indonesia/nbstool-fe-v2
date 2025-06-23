interface OverviewFeatureDto {
  id: number;
  title: string;
  description: string;
  tag: string;
  imgUrl: string;
  imgAlt: string;
  overviewId: number;
}

interface OverviewDto {
  id: number;
  title: string;
  description: string;
  features: OverviewFeatureDto[];
}

interface ProjectPortfolioDto {
  id: number;
  title: string;
  startDate: string;
  endDate: string;
  about: string;
  description: string;
  organizer: string;
  imgUrl: string;
  imgAlt: string;
}

interface TestimonialDto {
  id: number;
  name: string;
  title: string;
  testimony: string;
  imgUrl: string;
  imgAlt: string;
}

interface CoalitionMemberDto {
  id: number;
  imgUrl: string;
  imgAlt: string;
}

interface HomeDto {
  // landing
  landingTitle: string;
  landingDesc: string;
  landingPrimaryBtn: string;
  // overview
  overviewTitle: string;
  // walkthroughBtnTitle: string;
  overviews: OverviewDto[];
  // project
  projectPortfolioTitle: string;
  projectPortfolioDesc: string;
  projects: ProjectPortfolioDto[];
  // testimonial
  testimonialTitle: string;
  testimonialSubTitle: string;
  testimonialDesc: string;
  testimonials: TestimonialDto[];
  // coalition
  coalitionTitle: string;
  coalitionDesc: string;
  coalitionMembers: CoalitionMemberDto[];
  supportFrom: string;
  strategicAdvisor: string;
}

export type {
  HomeDto,
  CoalitionMemberDto,
  OverviewDto,
  TestimonialDto,
  OverviewFeatureDto,
  ProjectPortfolioDto,
};
