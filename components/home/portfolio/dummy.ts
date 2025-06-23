export interface ProjectPortfolioDto {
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

export const projectPortfolios: ProjectPortfolioDto[] = [
  {
    id: 1,
    title: "Project Title 1",
    startDate: "2021-11-20",
    endDate: "2031-11-20",
    about:
      "Lorem ipsum dolor sit amet consectetur. Elit tortor tortor quam volutpat diam.",
    description:
      "Lorem ipsum dolor sit amet consectetur. Nisi adipiscing in cursus sed tellus leo sit vestibulum. Arcu commodo non pellentesque feugiat pulvinar. Semper consequat eget sagittis vulputate a duis. Morbi posuere id molestie at ultrices risus bibendum orci. Vel massa tempus interdum dis fames porta elementum ac. ",
    organizer: "Lorem ipsum dolor sir amet",
    imgUrl: "",
    imgAlt: "",
  },
  {
    id: 2,
    title: "Project Title 2",
    startDate: "2021-11-20",
    endDate: "2031-11-20",
    about:
      "Lorem ipsum dolor sit amet consectetur. Elit tortor tortor quam volutpat diam.",
    description:
      "Lorem ipsum dolor sit amet consectetur. Nisi adipiscing in cursus sed tellus leo sit vestibulum. Arcu commodo non pellentesque feugiat pulvinar. Semper consequat eget sagittis vulputate a duis. Morbi posuere id molestie at ultrices risus bibendum orci. Vel massa tempus interdum dis fames porta elementum ac. ",
    organizer: "Lorem ipsum dolor sir amet",
    imgUrl: "",
    imgAlt: "",
  },
  {
    id: 3,
    title: "Project Title 3",
    startDate: "2021-11-20",
    endDate: "2031-11-20",
    about:
      "Lorem ipsum dolor sit amet consectetur. Elit tortor tortor quam volutpat diam.",
    description:
      "Lorem ipsum dolor sit amet consectetur. Nisi adipiscing in cursus sed tellus leo sit vestibulum. Arcu commodo non pellentesque feugiat pulvinar. Semper consequat eget sagittis vulputate a duis. Morbi posuere id molestie at ultrices risus bibendum orci. Vel massa tempus interdum dis fames porta elementum ac. ",
    organizer: "Lorem ipsum dolor sir amet",
    imgUrl: "",
    imgAlt: "",
  },
];
