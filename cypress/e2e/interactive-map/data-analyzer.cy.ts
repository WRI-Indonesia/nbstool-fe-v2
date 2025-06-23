import { IInputPolygonReq } from "~/components/map/data-analyzer/2-confirm-polygon/models";
import { ClimateResDto } from "~/components/map/data-analyzer/3-current-condition/climate";
import { NatureResDto } from "~/components/map/data-analyzer/3-current-condition/nature";
import { PeopleResDto } from "~/components/map/data-analyzer/3-current-condition/people";
import { SiteInformationResDto } from "~/components/map/data-analyzer/3-current-condition/site-information";

describe("Data Analyzer", () => {
  const COOKIES_PERMISSION = "cookies-permission-nbs-tool";
  let inputPolygonMockReq: IInputPolygonReq | null = null;
  let currentConditionSiteInformationMockRes: SiteInformationResDto | null =
    null;
  let currentConditionNatureMockRes: NatureResDto | null = null;
  let currentConditionPeopleMockRes: PeopleResDto | null = null;
  let currentConditionClimateMockRes: ClimateResDto | null = null;

  beforeEach(() => {
    cy.fixture("data-analyzer/input-polygon-mock-req.json").then(
      (x: IInputPolygonReq) => (inputPolygonMockReq = x),
    );
    cy.fixture("data-analyzer/current-condition-site-information.json").then(
      (x: SiteInformationResDto) =>
        (currentConditionSiteInformationMockRes = x),
    );
    cy.fixture("data-analyzer/current-condition-climate.json").then(
      (x: ClimateResDto) => (currentConditionClimateMockRes = x),
    );
    cy.fixture("data-analyzer/current-condition-people.json").then(
      (x: PeopleResDto) => (currentConditionPeopleMockRes = x),
    );
    cy.fixture("data-analyzer/current-condition-nature.json").then(
      (x: NatureResDto) => (currentConditionNatureMockRes = x),
    );

    cy.intercept("GET", "/api/home/en").as("getCms");
    cy.intercept("GET", "/api/cookie/en").as("getCookie");
    cy.intercept("GET", "/nbstool-api/geoapi/layers", {
      fixture: "sidebar/layers.json",
    }).as("getAllLayers");
    cy.intercept("POST", "/nbstool-api/geoapi/handler/input_polygon", (req) => {
      req.body = inputPolygonMockReq;
    }).as("inputPolygon");
    cy.intercept(
      "GET",
      "/nbstool-api/geos/feature/current-condition",
      (req) => {
        if (req.query.section_type === "site_information") {
          req.alias = "currentConditionSiteInformation";
          req.reply({
            statusCode: 200,
            body: currentConditionSiteInformationMockRes,
          });
        } else if (req.query.section_type === "nature") {
          req.alias = "currentConditionNature";
          req.reply({
            statusCode: 200,
            body: currentConditionNatureMockRes,
          });
        } else if (req.query.section_type === "climate") {
          req.alias = "currentConditionClimate";
          req.reply({
            statusCode: 200,
            body: currentConditionClimateMockRes,
          });
        } else if (req.query.section_type === "people") {
          req.alias = "currentConditionPeople";
          req.reply({
            statusCode: 200,
            body: currentConditionPeopleMockRes,
          });
        }
      },
    );

    cy.visit("http://localhost:3000/interactive-map");
    cy.setCookie(COOKIES_PERMISSION, "true");

    cy.wait(["@getCms", "@getCookie", "@getAllLayers"]);
  });

  describe("Draw Polygon", () => {
    it("should able to draw polygon and get error area is too big more than 100,000 ha and able to reselect area", () => {
      cy.dataAnalyzerModal().find("button").contains("Draw Polygon").click();
      cy.dataAnalyzerModal().contains("Draw the Polygon");
      cy.dataAnalyzerModal().contains(
        "Select any location to start draw polygon. Double click to finish it",
      );
      cy.get("#map-root")
        .click(500, 500)
        .click(600, 400)
        .click(600, 300)
        .click(500, 500);
      cy.dataAnalyzerModal()
        .contains("The area is too big")
        .next()
        .contains(
          "Your project area currently exceeds 100,000 ha. Please adjust it accordingly!",
        );
      cy.dataAnalyzerModal().find("button").contains("Reselect area").click();
    });

    it("should able to draw polygon less than 100,000 ha and see current condition with detail", () => {
      cy.drawPolygon();
      cy.wait("@inputPolygon");
    });
  });

  describe("Current Condition", () => {
    it("should be able to see and open Site Information, Nature, People, Climate accordion in data analyzer modal and see 'Show Detailed Condition' button", () => {
      cy.drawPolygon();
      cy.wait("@inputPolygon");

      cy.wait("@currentConditionSiteInformation");
      cy.wait("@currentConditionNature");
      cy.wait("@currentConditionPeople");
      cy.wait("@currentConditionClimate");

      cy.dataAnalyzerModal()
        .find(
          "button[data-bs-target='#accordionCurrentConditionSiteInformation']",
        )
        .contains("Site Information")
        .click();

      cy.dataAnalyzerModal()
        .find("button[data-bs-target='#accordionCurrentConditionNature']")
        .contains("Nature")
        .click();

      cy.dataAnalyzerModal()
        .find("button[data-bs-target='#accordionCurrentConditionPeople']")
        .contains("People")
        .click();

      cy.dataAnalyzerModal()
        .find("button[data-bs-target='#accordionCurrentConditionClimate']")
        .contains("Climate")
        .click();
    });
  });

  describe("Current Condition Detail Modal", () => {
    it("should be able to click 'Show Detailed Condition' button and see current condition detail modal section Site Information, Nature, People, Climate", () => {
      cy.drawPolygon();
      cy.wait("@inputPolygon");

      cy.wait("@currentConditionSiteInformation");
      cy.wait("@currentConditionNature");
      cy.wait("@currentConditionPeople");
      cy.wait("@currentConditionClimate");

      cy.dataAnalyzerModal()
        .find("button")
        .contains("Show Detailed Condition")
        .click();

      cy.currentConditionDetailModal()
        .find("div[id='currentConditionDetailSiteInformation']")
        .contains("Site Information");

      cy.currentConditionDetailModal()
        .find("div[id='currentConditionDetailNature']")
        .contains("Nature");

      cy.currentConditionDetailModal()
        .find("div[id='currentConditionDetailClimate']")
        .contains("Climate");

      cy.currentConditionDetailModal()
        .find("div[id='currentConditionDetailPeople']")
        .contains("People");
    });
  });

  describe("Benefit", () => {
    it("should be able input intervention type and see benefit", () => {
      cy.drawPolygon();
      cy.wait("@inputPolygon");

      cy.wait("@currentConditionSiteInformation");
      cy.wait("@currentConditionNature");
      cy.wait("@currentConditionPeople");
      cy.wait("@currentConditionClimate");

      cy.dataAnalyzerModal()
        .find("button")
        .contains("Select Intervention Type")
        .click();

      cy.dataAnalyzerModal()
        .find("section[id='benefit']")
        .contains("Select the Intervention Type")
        .next()
        .contains(
          "Select one or both of the intervention types that will influence the benefit information.",
        );

      cy.dataAnalyzerModal()
        .find("button")
        .contains("Avoided Deforestation")
        .click();
      cy.dataAnalyzerModal()
        .find("button")
        .contains("Ecosystem Restoration")
        .click();
      cy.dataAnalyzerModal()
        .find("input[id='projectDurationSlider']")
        .invoke("val", 50)
        .trigger("input");
      cy.dataAnalyzerModal()
        .find("input[id='estimatedUnplannedDeforestationSlider']")
        .invoke("val", 50)
        .trigger("input");
      cy.dataAnalyzerModal().find("button").contains("Cropland").click();
      cy.dataAnalyzerModal()
        .find("button")
        .contains("Other land with tree cover")
        .click();
      cy.dataAnalyzerModal().find("button").contains("Plantation").click();
      cy.dataAnalyzerModal()
        .find("button")
        .contains("Short vegetation")
        .click();
      cy.dataAnalyzerModal()
        .find("button")
        .contains("Sparse vegetation")
        .click();

      cy.dataAnalyzerModal().find("button").contains("Calculate").click();
    });
  });
});
