describe("Sidebar", () => {
  const COOKIES_PERMISSION = "cookies-permission-nbs-tool";
  // site information
  const siteInformationLayers = [
    "Topography (elevation)",
    "Protected areas",
    "Historical Deforestation",
    "Topography (slope)",
    "Administrative Boundaries",
  ];
  const siteInformationJoinLayers = siteInformationLayers.join(", ");
  // nature
  const natureLayers = [
    "Forest Integrity",
    "Endangered trees species richness",
    "Key Biodiversity Area",
    "Mangrove",
    "Peatlands",
    "Future deforestation risk",
    "Current land cover",
  ];
  const natureJoinLayers = natureLayers.join(", ");
  // people
  const peopleLayers = [
    "Indigenous territory (Point)",
    "Indigenous territory (Polygon)",
    "Human Population",
  ];
  const peopleJoinLayers = peopleLayers.join(", ");
  // climate
  const climateLayers = [
    "Annual Precipitation",
    "Annual Mean Temperature",
    "Historical forest and land fires",
    "Current carbon stock",
  ];
  const climateJoinLayers = climateLayers.join(", ");

  beforeEach(() => {
    // cy.visit("https://staging-tool-v1.scenecoalition.org/interactive-map");
    cy.visit("http://localhost:3000/interactive-map");
    cy.setCookie(COOKIES_PERMISSION, "true");
    cy.intercept("GET", "/nbstool-api/geoapi/layers", {
      fixture: "sidebar/layers.json",
    }).as("getAllLayers");
    cy.wait("@getAllLayers");
  });

  it(`able to show layers ${siteInformationJoinLayers} when click 'Site Infomartion'`, () => {
    cy.get("section[id='sidebar-layer']")
      .find("button")
      .contains("Site Information")
      .click();
    siteInformationLayers.forEach((layer) => {
      cy.get("section[id='layer-list']").contains(layer);
    });
  });

  it(`able to show layers ${natureJoinLayers} when click 'Nature'`, () => {
    cy.get("section[id='sidebar-layer']")
      .find("button")
      .contains("Nature")
      .click();
    natureLayers.forEach((layer) => {
      cy.get("section[id='layer-list']").contains(layer);
    });
  });

  it(`able to show layers ${peopleJoinLayers} when click 'People'`, () => {
    cy.get("section[id='sidebar-layer']")
      .find("button")
      .contains("People")
      .click();
    peopleLayers.forEach((layer) => {
      cy.get("section[id='layer-list']").contains(layer);
    });
  });

  it(`able to show layers ${climateJoinLayers} when click 'Climate'`, () => {
    cy.get("section[id='sidebar-layer']")
      .find("button")
      .contains("Climate")
      .click();
    climateLayers.forEach((layer) => {
      cy.get("section[id='layer-list']").contains(layer);
    });
  });
});
