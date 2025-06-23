export const configArr = [
  {
    question: "What is the name of your project?",
    // required: true,
    type: "input",
    id: "project_name",
    placeholder: "Type your project name here",
  },
  {
    question: "What is the version number of this document?",
    // required: true,
    type: "input",
    id: "doc_version",
    placeholder: "Example : V 1.2",
  },
  {
    question: "What is the date of the document created?",
    // required: true,
    type: "date",
    id: "doc_issued",
    placeholder: "Enter issued date",
  },
  {
    question: "Where is the location of the project?",
    // required: true,
    type: "region-picker",
    country_id: "project_country",
    province_id: "project_province",
  },
  {
    id: "project_proponent",
    question: "Who is the project proponent? (Can be more than one)",
    type: "iterable",
    addButtonText: "Add Project Proponent",
    // required: true,
    itemWrapperClass: "mb-3",
    org_id: "org_name",
    contact_id: "contact_name",
    email_id: "email",
    phone_id: "phone",
    extension_id: "extension",
  },
  {
    id: "valid",
    fieldWrapperClass: "d-flex flex-row flex-wrap gap-2",
    org_id: "validation_org_name",
    contact_id: "validation_contact_name",
    email_id: "validation_email",
    phone_id: "validation_phone",
    extension_id: "validation_extension",
  },
  {
    question: "Please indicate the time period of project implementation",
    // required: true,
    type: "date-range",
    start: {
      id: "project_start",
      placeholder: "22/04/2023",
      label: "Start date",
    },
    end: {
      id: "project_end",
      placeholder: "22/04/2023",
      label: "End date",
    },
  },
  {
    question:
      "Please indicate the timeframe of monitoring for GHG emission reduction and/or removals from project activities",
    // required: true,
    type: "date-range",
    start: {
      id: "ghg_start",
      placeholder: "22/04/2023",
      label: "Start date",
    },
    end: {
      id: "ghg_end",
      placeholder: "22/04/2023",
      label: "End date",
    },
  },
];

export const config2Arr = [
  {
    // 1
    type: "section",
    question:
      "Please describe summary of the project by answering the points below.",
    fields: [
      {
        id: "proj_location_textarea",
        type: "textarea",
        text: "Where is the location of the project? sub-district? district? province?*",
        config: {
          fieldOnly: true,
          id: "proj_location_textarea",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
        },
      },
      {
        id: "proj_license_textarea",
        type: "textarea",
        text: "What types of shceme or license of the proposed project areas?*",
        footnote:
          "Please also mention the number of decree or license of the proposed project areas!  such as social forestry, restoration ecosystem, etc; how many of them",
        config: {
          fieldOnly: true,
          id: "proj_license_textarea",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
        },
      },
      {
        id: "proj_prior_condition_textarea",
        type: "textarea",
        text: "Describe the condition of project areas prior to the project implementation*",
        footnote:
          "Such as illegal logging, drought, wildlife trade, still pristine thus need to be protected, etc (Max 500 words)",
        config: {
          fieldOnly: true,
          id: "proj_prior_condition_textarea",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
        },
      },
      // {
      //   id: "proj_objective_textarea",
      //   type: "textarea",
      //   text: "What is the objective of having the project implemented in the proposed areas",
      //   config: {
      //     fieldOnly: true,
      //     id: "proj_objective_textarea",
      //     type: "textarea",
      //     fieldWrapperClass: "w-100",
      //     placeholder: "input your descriptive answer here",
      //   },
      // },
      {
        id: "proj_basis_regulation_textarea",
        type: "textarea",
        text: "What is the most important regulation as the basis of the project implementation? Mention one or two the most relevant regulation.",
        footnote:
          "such as Law no 41 of 1999 concerning on Forestry; Ministrial decree no. XX of YYYY, etc",
        config: {
          fieldOnly: true,
          id: "proj_basis_regulation_textarea",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
        },
      },
      {
        id: "proj_emission_reduction_number",
        type: "number",
        text: "How many GHG emission reductions estimated by implementing this project?",
        config: {
          fieldOnly: true,
          id: "proj_emission_reduction_number",
          type: "number",
          fieldWrapperClass: "w-100",
          placeholder: "Number only",
        },
      },
      {
        type: "title",
        id: "proj_objective",
        text: "Project Objective",
      },
      {
        id: "proj_climate_objective",
        type: "textarea",
        text: "Climate Objective*",
        footnote: "Max 150 words.",
        required: true,
        config: {
          required: true,
          fieldOnly: true,
          id: "proj_climate_objective",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
        },
      },
      {
        id: "proj_community_objective",
        type: "textarea",
        text: "Community Objective*",
        footnote: "Max 150 words.",
        required: true,
        config: {
          required: true,
          fieldOnly: true,
          id: "proj_community_objective",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
        },
      },
      {
        id: "proj_biodiversity_objective",
        type: "textarea",
        text: "Biodiversity Objective*",
        footnote: "Max 150 words.",
        required: true,
        config: {
          required: true,
          fieldOnly: true,
          id: "proj_biodiversity_objective",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
        },
      },
    ],
  },
  {
    // 2
    id: "proj_scale",
    type: "radio",
    options: [
      {
        label: "Project",
        value: "project",
      },
      {
        label: "Large Project",
        value: "large-project",
      },
    ],
    question: "What is your project scale*",
  },
  {
    // 3
    id: "entities",
    question: "Who is the other entities? (Can be more than one)",
    type: "iterable",
    addButtonText: "Add Other Entities",
    itemWrapperClass: "mb-3",
    org_id: "entities_org_name",
    contact_id: "entities_contact_name",
    email_id: "entities_email",
    phone_id: "entities_phone",
    extension_id: "entities_extension",
  },
  {
    // 4
    type: "section",
    question: "Physical Parameters",
    fields: [
      // {
      //   type: "title",
      //   id: "location_title",
      //   text: "What is the administration of project location? How large the protected areas within the designated polygon?",
      // },
      {
        id: "location_description_textarea",
        type: "textarea",
        text: "Describe the topography, including slope, aspect, and geological features*",
        footnote:
          "This narration field is generated automatically based on selected project area, however you can edit based on scenario of your condition (max 200 words)",
        label_class: "fs-8 fw-medium text-neutral-900 lh-145",
        config: {
          fieldOnly: true,
          id: "location_description_textarea",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
        },
      },
      {
        id: "climate_description_textarea",
        type: "textarea",
        text: "Describe the climate, including temperature, rainfall, seasonality, and hydrology*",
        footnote:
          "This narration field is generated automatically based on selected project area, however you can edit based on scenario of your condition (max 200 words)",
        label_class: "fs-8 fw-medium text-neutral-900 lh-145",
        config: {
          fieldOnly: true,
          id: "climate_description_textarea",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
        },
      },
      {
        id: "plant_description_textarea",
        type: "textarea",
        text: "Describe the types of vegetation*",
        footnote:
          "This narration field is generated automatically based on selected project area, however you can edit based on scenario of your condition (max 200 words)",
        label_class: "fs-8 fw-medium text-neutral-900 lh-145",
        required: true,
        config: {
          fieldOnly: true,
          id: "plant_description_textarea",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
          required: true,
        },
      },
      // {
      //   id: "proj_forest_type",
      //   type: "iterable-forest",
      //   text: "Forest types in project site*",
      //   label_class: "fs-8 fw-medium text-neutral-900 lh-145",
      //   required: true,
      //   config: {
      //     fieldOnly: true,
      //     id: "proj_forest_type",
      //     type: "iterable-forest",
      //     fieldWrapperClass: "w-100",
      //     required: true,
      //     addButtonText: "Add Another Forest",
      //     area_id: "forest_area",
      //     coverage_id: "forest_coverage",
      //   },
      // },
    ],
  },
  {
    // 5
    type: "section",
    question: "Social Parameters",
    fields: [
      {
        type: "title",
        id: "legal_title",
        text: "What is the legal status of the submitted area or polygon?*",
      },
      {
        id: "legal",
        type: "legal",
        text: "Legal Type",
        config: {
          fieldWrapperClass: "w-100",
          fieldOnly: true,
          type: "legal",
          legal_type_id: "legal_type",
          legal_permission_id: "legal_permission",
          legal_other_id: "legal_other",
          custom_input_index: 0,
        },
      },
      {
        id: "household",
        type: "number",
        text: "How many households registered? (people)*",
        label_class: "fs-8 fw-medium text-neutral-900 lh-145",
        footnote: "for the submitted area or polygon as direct beneficiaries",
        config: {
          id: "household",
          fieldWrapperClass: "w-100",
          fieldOnly: true,
          type: "number",
          placeholder: "Enter number",
        },
      },
      {
        id: "proj_age_group",
        type: "age-group",
        text: "Age Group (people)*",
        label_class: "fs-8 fw-medium text-neutral-900 lh-145",
        config: {
          id: "proj_age_group",
          fieldWrapperClass: "w-100 d-flex flex-column gap-2",
          fieldOnly: true,
          type: "age-group",
          children_male_id: "children_male_id",
          children_female_id: "children_female_id",
          teenager_male_id: "teenager_male_id",
          teenager_female_id: "teenager_female_id",
          adult_male_id: "adult_male_id",
          adult_female_id: "adult_female_id",
          elder_male_id: "elder_male_id",
          elder_female_id: "elder_female_id",
        },
      },
      // {
      //   id: "ethnicity_checkbox",
      //   type: "badge-checkbox",
      //   text: "What is the three (3) dominant ethnicity of the members?*",
      //   label_class: "fs-8 fw-medium text-neutral-900 lh-145",
      //   config: {
      //     id: "ethnicity_checkbox",
      //     fieldWrapperClass: "w-100 d-flex flex-row gap-2 flex-wrap",
      //     fieldOnly: true,
      //     type: "badge-checkbox",
      //     options: [
      //       {
      //         label: "Aceh",
      //         value: "Aceh",
      //       },
      //       {
      //         label: "Batak",
      //         value: "Batak",
      //       },
      //       {
      //         label: "Banjar",
      //         value: "Banjar",
      //       },
      //       {
      //         label: "Jawa",
      //         value: "Jawa",
      //       },
      //       {
      //         label: "Madura",
      //         value: "Madura",
      //       },
      //       {
      //         label: "Melayu",
      //         value: "Melayu",
      //       },
      //       {
      //         label: "Minang",
      //         value: "Minang",
      //       },
      //     ],
      //   },
      // },
      {
        id: "ethnicity_description_textarea",
        type: "textarea",
        text: "What are the list of ethnicity that live within the project area?*",
        footnote:
          "This narration field is generated automatically based on selected project area, however you can edit based on scenario of your condition (max 200 words)",
        label_class: "fs-8 fw-medium text-neutral-900 lh-145",
        required: true,
        config: {
          fieldOnly: true,
          id: "ethnicity_description_textarea",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
          required: true,
        },
      },
    ],
  },
  {
    // 6
    type: "section",
    question: "Project Zone Map",
    fields: [
      {
        id: "project_zone",
        type: "file-upload",
        text: "Upload zone map",
        footnote: "Supported file format .shpzip",
        label_class: "fs-8 fw-medium text-neutral-900 lh-145",
        required: true,
        config: {
          id: "project_zone",
          fieldWrapperClass: "w-100",
          fieldOnly: true,
          type: "file-upload",
          fileType: ".zip",
          required: true,
        },
      },
      {
        id: "project_zone_description_textarea",
        type: "textarea",
        text: "Description*",
        footnote:
          "This narration field is generated automatically based on selected project area, however you can edit based on scenario of your condition (max 200 words)",
        label_class: "fs-8 fw-medium text-neutral-900 lh-145",
        required: true,
        config: {
          fieldOnly: true,
          id: "project_zone_description_textarea",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
          required: true,
        },
      },
    ],
  },
  {
    // 7
    id: "stakeholder_iterable",
    itemWrapperClass: "mb-3",
    question: "Please map the stakeholder's rights, interests, and roles",
    type: "iterable-stakeholder",
    stakeholder_id: "stakeholder_id",
    actor_id: "actor_id",
    right_id: "right_id",
    interest_id: "interest_id",
    role_id: "role_id",
    addButtonText: "Add Stakeholder",
    option_list: [
      { label: "Local Community", value: "Local Community" },
      { label: "Indigenous People", value: "Indigenous People" },
      { label: "Policy Maker", value: "Policy Maker" },
      { label: "Private Sector", value: "Private Sector" },
      { label: "NGO/CSO", value: "NGO/CSO" },
      { label: "Other Stakeholders", value: "Other Stakeholders" },
    ],
  },
  {
    // 8
    type: "section",
    question: "How much the estimated GHG Emission Reduction or Removals?*",
    fields: [
      {
        type: "caption",
        id: "emission_caption",
        text: "*At least user required to fill two upcoming years from the baseline year.",
      },
      {
        id: "emission_reduction",
        type: "emission-reduction",
        config: {
          id: "emission_reduction",
          type: "emission-reduction",
          fieldOnly: true,
          fieldWrapperClass: "w-100",
          addButtonText: "Add another year",
          custom_input_index: 1,
          placeholder: "Estimated GHG emission reductions or removals",
        },
      },
    ],
  },
  {
    // 9
    id: "without_project_textarea",
    type: "textarea",
    required: true,
    question: "How is the land use scenario without the project?",
    footnote:
      "This narration field is generated automatically based on selected project area, however you can edit based on scenario of your condition (max 500 words)",
  },
  {
    // 10
    type: "section",
    question: "Informational Meetings with Stakeholders*",
    fields: [
      {
        id: "stakeholder_meetings",
        type: "meetings-stakeholder",
        config: {
          meeting_id: "meetings_type",
          tools_id: "tools_type",
          type: "meetings-stakeholder",
          fieldOnly: true,
          fieldWrapperClass: "w-100",
          meetings_list: [
            {
              label: "Focus Group Discussion",
              value: "Focus Group Discussion",
            },
            {
              label: "Informal Meeting",
              value: "Informal Meeting",
            },
            {
              label: "Interview",
              value: "Interview",
            },
            {
              label: "Formal Meeting",
              value: "Formal Meeting",
            },
            {
              label: "Training",
              value: "Training",
            },
            {
              label: "Other",
              value: "Other",
            },
          ],
          tools_list: [
            {
              label: "Questionaire",
              value: "Questionaire",
            },
            {
              label: "Mind Map",
              value: "Mind Map",
            },
            {
              label: "Video / Image",
              value: "Video / Image",
            },
            {
              label:
                "Communication Tools (such as zoom, teams, google meet, etc)",
              value:
                "Communication Tools (such as zoom, teams, google meet, etc)",
            },
            {
              label: "Presentation Slide",
              value: "Presentation Slide",
            },
            {
              label: "Other",
              value: "Other",
            },
          ],
        },
      },
    ],
  },
  {
    // 11
    id: "team_member_iterable",
    itemWrapperClass: "mb-3",
    question:
      "Please fill the table below the information of team member of project developer.",
    type: "iterable-team-member",
    name_id: "name_id",
    position_id: "position_id",
    organization_id: "organization_id",
    role_id: "member_role_id",
    addButtonText: "Add Team Member",
  },
  {
    // 12
    id: "regulation_iterable",
    itemWrapperClass: "mb-3",
    question: "What is the legal recognition of the proposed project sites?*",
    type: "iterable-regulation",
    regulation_id: "regulation_id",
    title_id: "title_id",
    description_id: "description_id",
    approval: true,
    approval_id: "approval_id",
    date_id: "date_id",
    addButtonText: "Add Legal Status",
  },
  {
    // 13
    id: "indigenous_rights_textarea",
    type: "textarea",
    question:
      "What is the property rights protection of local or indigenous community?",
    placeholder: "input your descriptive answer here",
    footnote:
      "This narration field is generated automatically based on selected project area, however you can edit based on scenario of your condition (max 200 words)",
  },
  {
    // 14
    type: "section",
    question: "Please identify illegal activities in the project sites?",
    fields: [
      {
        id: "illegal_iterable",
        type: "iterable-illegal",
        config: {
          id: "illegal_iterable",
          illegal_id: "illegal_id",
          fieldOnly: true,
          type: "iterable-illegal",
          itemWrapperClass: "mb-3",
          fieldWrapperClass: "w-100",
          addButtonText: "Add Illegal Activities +",
          option_list: [
            { label: "Illegal Logging", value: "Illegal Logging" },
            { label: "Forest Fire", value: "Forest Fire" },
            { label: "Forest Conversion", value: "Forest Conversion" },
            { label: "Forest Encroachment", value: "Forest Encroachment" },
            { label: "Illegal Hunting", value: "Illegal Hunting" },
            { label: "Illegal Fishing", value: "Illegal Fishing" },
            { label: "Illegal Mining", value: "Illegal Mining" },
          ],
        },
      },
    ],
  },
  {
    // 15
    id: "ongoing_dispute_textarea",
    type: "textarea",
    question: "Please provide statement on ongoing disputes of the project?",
    placeholder: "input your descriptive answer here",
    footnote:
      "This narration field is generated automatically based on selected project area, however you can edit based on scenario of your condition (max 200 words)",
  },
  {
    // 16
    type: "section",
    question:
      "Please list the regulations at national and sub national level which are relevant to the project implementation?",
    fields: [
      {
        type: "title",
        id: "national_regulation_title",
        text: "National Regulations",
      },
      {
        id: "national_regulation_iterable",
        type: "iterable-regulation",
        config: {
          id: "national_regulation_iterable",
          fieldOnly: true,
          itemWrapperClass: "mb-3",
          type: "iterable-regulation",
          regulation_id: "national_regulation_id",
          title_id: "national_title_id",
          description_id: "national_description_id",
          date_id: "national_date_id",
          addButtonText: "Add Regulation",
          fieldWrapperClass: "w-100",
        },
      },
    ],
  },
  {
    // 17
    type: "section",
    question: "",
    fields: [
      {
        type: "title",
        id: "provincial_regulation_title",
        text: "Provincial Regulations",
      },
      {
        id: "provincial_regulation_iterable",
        type: "iterable-regulation",
        config: {
          id: "provincial_regulation_iterable",
          fieldOnly: true,
          itemWrapperClass: "mb-3",
          type: "iterable-regulation",
          regulation_id: "provincial_regulation_id",
          title_id: "provincial_title_id",
          description_id: "provincial_description_id",
          date_id: "provincial_date_id",
          addButtonText: "Add Regulation",
          fieldWrapperClass: "w-100",
        },
      },
    ],
  },
  {
    // 18
    type: "section",
    question: "",
    fields: [
      {
        type: "title",
        id: "district_regulation_title",
        text: "District Regulations",
      },
      {
        id: "district_regulation_iterable",
        type: "iterable-regulation",
        config: {
          id: "district_regulation_iterable",
          fieldOnly: true,
          itemWrapperClass: "mb-3",
          type: "iterable-regulation",
          regulation_id: "district_regulation_id",
          title_id: "district_title_id",
          description_id: "district_description_id",
          date_id: "district_date_id",
          addButtonText: "Add Regulation",
          fieldWrapperClass: "w-100",
        },
      },
    ],
  },
];

export const config3Arr = [
  {
    // 1
    type: "section",
    question: "Project Boundary",
    fields: [
      {
        type: "title",
        id: "proj_spatial_boundaries_title",
        text: "Spatial Boundaries",
      },
      {
        id: "proj_boundary",
        type: "textarea",
        text: "What is the project boundary?",
        footnote:
          "This narration field is generated automatically based on selected project area, however you can edit based on scenario of your condition (max 200 words)",
        config: {
          fieldOnly: true,
          id: "proj_location_textarea",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
        },
      },
      {
        id: "project_spatial_boundaries",
        type: "file-upload",
        text: "Please upload the map of project area with spatial boundaries such as leakage belt anda reference region.",
        footnote:
          "Max file size is 1 MB., Supported file format ..jpeg / .jpg / .png",
        // label_class: "fs-8 fw-medium text-neutral-900 lh-145",
        required: true,
        config: {
          id: "project_spatial_boundaries",
          type: "file-upload",
          fieldOnly: true,
          fieldWrapperClass: "w-100",
          fileType: ".jpeg,.jpg,.png",
          required: true,
        },
      },
    ],
  },
  {
    // 2
    type: "section",
    question: "",
    fields: [
      {
        type: "title",
        id: "proj_area_title",
        text: "Project Area",
      },
      {
        id: "proj_general_information",
        type: "textarea",
        text: "What is the general infromation of project area?",
        footnote: "Max 300 words",
        config: {
          fieldOnly: true,
          id: "proj_general_information",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
        },
      },
      {
        id: "proj_reference_region_rate",
        type: "textarea",
        text: "What is the reference region for projecting rate of deforestation?",
        footnote: "Max 300 words",
        config: {
          fieldOnly: true,
          id: "proj_reference_region_rate",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
        },
      },
      {
        id: "proj_reference_region_location",
        type: "textarea",
        text: "What is the reference region for projecting location of deforestation?",
        footnote: "Max 300 words",
        config: {
          fieldOnly: true,
          id: "proj_reference_region_location",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
        },
      },
      {
        id: "proj_leakage_belt",
        type: "textarea",
        text: "What is the leakage belt of project area?",
        footnote: "Max 300 words",
        config: {
          fieldOnly: true,
          id: "proj_leakage_belt",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
        },
      },
    ],
  },
  {
    // 3
    type: "section",
    question: "",
    fields: [
      {
        id: "year_historical_reference",
        type: "inline-range",
        text: "Temporal Boundaries",
        label_class: "fs-8 fw-medium text-neutral-900 lh-145",
        config: {
          fieldOnly: true,
          id: "year_historical_reference",
          type: "inline-range",
          text: "Start and End Year of the Historical Reference Period:",
          fieldWrapperClass: "col-8 d-flex flex-row gap-2 w-100 pr-2",
          start: {
            type: "number",
            id: "year_historical_reference_start",
            placeholder: "2012",
            label: "Year Started",
          },
          end: {
            type: "number",
            id: "year_historical_reference_end",
            placeholder: "2032",
            label: "Year Ended",
          },
        },
      },
      {
        id: "proj_crediting_period",
        type: "date-range",
        config: {
          fieldOnly: true,
          id: "proj_crediting_period",
          type: "date-range",
          text: "Start and End Dates of the Project Crediting Period:",
          fieldWrapperClass: "col-8 d-flex flex-row gap-2 w-100 pr-2",
          start: {
            id: "proj_crediting_period_start",
            placeholder: "12/03/2012",
            label: "Date Started",
          },
          end: {
            id: "proj_crediting_period_end",
            placeholder: "12/03/2032",
            label: "Date Ended",
          },
        },
      },
      {
        id: "ghg_info_redd",
        type: "information",
        text: "What is GHG sources from REDD",
        title: "REDD applicable during the following conditions:",
        text_items: [
          "Land in the project area has qualified as forests at least 10 years before the project start date.",
          "If land within the project area is peatland and emission from the soil carbon pool",
        ],
      },
      {
        id: "redd_gas",
        type: "gas-section",
        configs: [
          {
            no: 1,
            id: "redd_gas_site1",
            name: "Site Name",
          },
        ],
      },
      {
        id: "ghg_info_arr",
        type: "information",
        text: "What is GHG sources from ARR",
        title:
          "The methodology applies to afforestation, reforestation, and revegetation (ARR) activities and provides two quantification approaches:",
        text_items: [
          "Area-based approach uses traditional plot-based sampling methods that scale biomass estimates per unit area to the project level using project area as the multiplier (i.e., the area within the project boundary). Uses a dynamic performance benchmark to demonstrate additionality and determine the crediting baseline at every verification. The performance benchmark is calculated from ex-post observations of business-as-usual changes in vegetative cover in matched control areas. Projects may include direct (e.g., manual planting, broadcast seeding) and indirect activities (e.g., activities that permit or facilitate natural regeneration, like herbivory exclosures).",
          "Census-based approach is applicable where the project activity does not result in a change in land use and where a complete census of plantings is practical (e.g., urban forestry, agroforestry, forest shelterbelts, plantings directed to rural homesteads, revegetation not meeting the forest definition). ARR project activities must be direct plantings. Scales biomass by planting unit to the project level using a complete census of planting units (i.e., the project boundary is defined by the individual planting units). Uses a project method to demonstrate additionality and determine the crediting baseline.",
        ],
      },
      {
        id: "arr_gas",
        type: "gas-section",
        configs: [
          {
            no: 1,
            id: "arr_gas_site1",
            name: "Site Name",
          },
        ],
      },
      {
        id: "ghg_info_wrc",
        type: "information",
        text: "What is GHG sources from WRC",
        title: "WRC activities are applicable under the following conditions:",
        text_items: [
          "This methodology is applicable to rewetting drained peatland (RDP) and conservation of undrained and partially drained peatland (CUPP) activities on project areas that meet the VCS definition for peatland. The scope of this methodology is limited to domed peatlands in the tropical climate zone.",
          "Fire reduction projects on peatland that exclude rewetting as part of the project activity are not eligible.",
          "Rewetting of drained peatland and conservation",
        ],
      },
      {
        id: "wrc_gas",
        type: "gas-section",
        configs: [
          {
            no: 1,
            id: "wrc_gas_site1",
            name: "Site Name",
          },
        ],
      },
    ],
  },
  {
    // 4
    id: "proj_baseline_scenario",
    type: "textarea",
    question: "What is the baseline scenario?",
    required: true,
    footnote:
      "This narration field is generated automatically based on selected project area, however you can edit based on scenario of your condition (max 1500 words)",
  },
  {
    // 5
    type: "section",
    question: "Baseline Emissions",
    fields: [
      {
        id: "proj_definition_boundaries",
        type: "textarea",
        text: "Definition of Boundaries",
        footnote:
          "This narration field is generated automatically based on selected project area, however you can edit based on scenario of your condition (max 200 words)",
        label_class: "fs-8 fw-medium text-neutral-900 lh-145",
        config: {
          fieldOnly: true,
          id: "proj_definition_boundaries",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
        },
      },
      {
        id: "proj_area_sizes",
        type: "inlines",
        text: "What is the size of the areas",
        label_class: "fs-8 fw-medium text-neutral-900 lh-145",
        config: {
          fieldOnly: true,
          id: "proj_area_sizes",
          type: "inlines",
          configs: [
            {
              id: "unplanned_def_area",
              text: "Unplanned Deforestation Project Area (in ha)",
              placeholder: "input number",
              type: "number",
            },
            {
              id: "reference_region_rate_area",
              text: "Reference Region for Projecting Rate of Deforestation (in ha)",
              placeholder: "input number",
              type: "number",
            },
            {
              id: "reference_region_location_area",
              text: "Reference Region for Projecting Location of Deforestation (in ha)",
              placeholder: "input number",
              type: "number",
            },
            {
              id: "leakage_belt_area",
              text: "Leakage Belt (in ha)",
              placeholder: "input number",
              type: "number",
            },
          ],
        },
      },
    ],
  },
  {
    // 6
    type: "section",
    question: "",
    fields: [
      {
        id: "estimation_annual_title",
        type: "title",
        text: "Estimation of annual areas of unplanned deforestation",
      },
      {
        id: "proj_historical_deforestation_analysis",
        type: "textarea",
        text: "How do you conduct analysis of historical deforestation?",
        footnote: "max 200 words",
        config: {
          fieldOnly: true,
          id: "proj_historical_deforestation_analysis",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
        },
      },
      {
        id: "proj_data_collection",
        type: "textarea",
        text: "How do you collect appropriate data source?",
        footnote: "max 200 words",
        config: {
          fieldOnly: true,
          id: "proj_data_collection",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
        },
      },
      // {
      //   id: "proj_historical_def_by_year",
      //   type: "historical-def",
      //   text: "Historical Deforestation by year",
      //   config: {
      //     fieldOnly: true,
      //     id: "proj_historical_def_by_year",
      //     type: "historical-def",
      //     fieldWrapperClass: "w-100",
      //     years: [2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014],
      //   },
      // },
      {
        id: "proj_map_accuracy",
        type: "textarea",
        text: "How do you ensure the accuracy of map? please explain",
        footnote: "max 150 words",
        config: {
          fieldOnly: true,
          id: "proj_map_accuracy",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
        },
      },
    ],
  },
  {
    // 7
    type: "section",
    question:
      "Location and qualification of the threat of unplanned deforestation",
    fields: [
      {
        id: "annual_deforestation_how_to",
        type: "how-to",
        text: "How-to fill this field",
        steps: [
          {
            no: 1,
            title: "Determination of whether location analysis is required",
            description:
              "All the location analysis and quantification of the unplanned deforestation threat in this part of the module is performed using the reference region for the deforestation location (RRL) previously defined. The basic steps needed to perform the analysis described above are as follows: Considering that the historical deforestation in the reference region and PA have a frontier configuration, therefore the location analysis is required.",
          },
          {
            no: 2,
            title: "Define the location of deforestation by stratum",
            description:
              "The modeling was carried out with the Dynamic EGO V5 program that allows modeling of environmental dynamics from the generation of future scenarios to understand their evolution over time. The simulation sought to determine changes in forest coverage based on geographic information (raster files) from the years 2006 and 2016, identifying variables associated and factors related to changing forest to non-forest",
          },
        ],
      },
      {
        id: "proj_annual_projected_def_by_year",
        type: "annual-projected-def",
        text: "Annual projected deforestation by stratum (%)",
        config: {
          fieldOnly: true,
          id: "proj_annual_projected_def_by_year",
          type: "annual-projected-def",
          fieldWrapperClass: "w-100",
          years: [2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014],
        },
      },
    ],
  },
  {
    // 8
    type: "section",
    question: "Estimation of carbon stick changes and GHG emissions",
    fields: [
      {
        id: "estimate_carbon_ghg_how_to",
        type: "how-to",
        text: "How-to fill this field",
        steps: [
          {
            no: 1,
            title: "Stratification of the total area subject to deforestation",
            description:
              "In case of REDD, the stratification is done considering the carbon content in the above-ground biomass of the forest prior to the deforestation event. The strata are the same in the baseline and in the project scenario; land uses after deforestation (post-deforestation scenario) are not stratified. The stratification was performed following one of the approaches explained in module 'VMD0016-X-STR v1.2', corresponding to the stratification of aerial biomass using remote sensing (RS). Based on the information, the forests present in the PA were selected, corresponding to: \nsecondary dryland forest without peatland \nsecondary dryland forest with peat \nsecondary mangrove forest without peatland \nsecondary mangrove forest with peat \nsecondary swamp forest without peatland \nsecondary swamp forest with peat",
          },
          {
            no: 2,
            title:
              "Estimation of carbon stocks and carbon stock changes per stratum",
            description: "",
          },
        ],
      },
      {
        id: "proj_estimate_agb_soc",
        type: "agb-soc-estimate",
        text: "",
        config: {
          fieldOnly: true,
          id: "proj_estimate_agb_soc",
          type: "agb-soc-estimate",
          fieldWrapperClass: "w-100",
          placeholder: "input number",
        },
      },
    ],
  },
];

export const config4Arr = [
  {
    // 1
    type: "section",
    question: "Descriptions of Communities at Project Start*",
    fields: [
      {
        id: "proj_community_information",
        type: "textarea",
        text: "General information of the community*",
        footnote: "max 300 words",
        config: {
          fieldOnly: true,
          id: "proj_community_information",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
        },
      },
      {
        id: "proj_village_population",
        type: "village-population",
        text: "What is the population in the project areas?*",
        config: {
          fieldOnly: true,
          id: "proj_village_population",
          type: "village-population",
          fieldWrapperClass: "w-100",
          addButtonText: "Add New Row",
        },
      },
      {
        id: "proj_population_ethnicity",
        type: "textarea",
        text: "What is the ethnicity of the population near the project areas?*",
        footnote:
          "This narration field is generated automatically based on selected project area, however you can edit based on scenario of your condition (max 300 words)",
        config: {
          fieldOnly: true,
          id: "proj_population_ethnicity",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
        },
      },
      {
        id: "proj_population_livelihood",
        type: "textarea",
        text: "What is the livelihood of the population near the project areas?*",
        footnote:
          "This narration field is generated automatically based on selected project area, however you can edit based on scenario of your condition (max 300 words)",
        config: {
          fieldOnly: true,
          id: "proj_population_livelihood",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
        },
      },
      {
        id: "proj_deforestation_threat",
        type: "textarea",
        text: "What is the threats to deforestation?*",
        footnote:
          "This narration field is generated automatically based on selected project area, however you can edit based on scenario of your condition (max 300 words)",
        config: {
          fieldOnly: true,
          id: "proj_deforestation_threat",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
        },
      },
    ],
  },
  {
    // 2
    id: "proj_developer_community_interaction",
    type: "textarea",
    question:
      "What is the interaction between project developer and community groups?",
    placeholder: "Type the answer here",
    footnote: "Max 300 words",
  },
  {
    // 3
    id: "proj_community_condition",
    type: "textarea",
    question: "What is the current condition of the community of the project?",
    required: true,
    placeholder: "Type the answer here",
    footnote: "Max 300 words",
  },
  {
    // 4
    type: "section",
    question: "What is the current condition of the community of the project?",
    fields: [
      {
        id: "proj_community_monitoring",
        type: "community-monitoring",
        text: "Community Monitoring Plan",
        config: {
          fieldOnly: true,
          id: "proj_community_monitoring",
          type: "community-monitoring",
          fieldWrapperClass: "w-100 pr-3",
          addButtonText: "Add New Row",
          threat_id: "proj_community_monitoring_threat",
          output_id: "proj_community_monitoring_output",
          itemWrapperClass: "mb-1",
        },
      },
    ],
  },
];

export const config5Arr = [
  {
    // 1
    type: "section",
    question: "Descriptions of Communities at Project Start*",
    fields: [
      {
        id: "proj_existing_biodiversity_condition",
        type: "textarea",
        text: "What is the existing condition of biodiversity in project areas?",
        footnote:
          "This narration field is generated automatically based on selected project area, however you can edit based on scenario of your condition (Max 500 words)",
        config: {
          fieldOnly: true,
          id: "proj_existing_biodiversity_condition",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "input your descriptive answer here",
        },
      },
      {
        id: "proj_flora",
        type: "iterable-species",
        text: "Flora",
        label_class: "fs-8 fw-medium text-neutral-900 lh-145",
        required: true,
        config: {
          fieldOnly: true,
          id: "proj_flora",
          type: "iterable-species",
          fieldWrapperClass: "w-100",
          required: true,
          addButtonText: "Add New Flora",
          itemWrapperClass: "mb-3",
        },
      },
      {
        type: "title",
        id: "proj_fauna_title",
        text: "Fauna",
      },
      {
        id: "proj_birds",
        type: "iterable-species",
        text: "Birds",
        label_class:
          "fs-8 fw-medium text-neutral-900 lh-145 text-decoration-underline",
        required: true,
        config: {
          fieldOnly: true,
          id: "proj_birds",
          type: "iterable-species",
          fieldWrapperClass: "w-100",
          required: true,
          addButtonText: "Add New Bird",
          itemWrapperClass: "mb-3",
        },
      },
      {
        id: "proj_mammals",
        type: "iterable-species",
        text: "Mammals",
        label_class:
          "fs-8 fw-medium text-neutral-900 lh-145 text-decoration-underline",
        required: true,
        config: {
          fieldOnly: true,
          id: "proj_mammals",
          type: "iterable-species",
          fieldWrapperClass: "w-100",
          required: true,
          addButtonText: "Add New Mammal",
          itemWrapperClass: "mb-3",
        },
      },
      {
        id: "proj_amphibians",
        type: "iterable-species",
        text: "Amphibians",
        label_class:
          "fs-8 fw-medium text-neutral-900 lh-145 text-decoration-underline",
        required: true,
        config: {
          fieldOnly: true,
          id: "proj_amphibians",
          type: "iterable-species",
          fieldWrapperClass: "w-100",
          required: true,
          addButtonText: "Add New Amphibian",
          itemWrapperClass: "mb-3",
        },
      },
      {
        id: "proj_reptiles",
        type: "iterable-species",
        text: "Reptiles",
        label_class:
          "fs-8 fw-medium text-neutral-900 lh-145 text-decoration-underline",
        required: true,
        config: {
          fieldOnly: true,
          id: "proj_reptiles",
          type: "iterable-species",
          fieldWrapperClass: "w-100",
          required: true,
          addButtonText: "Add New Reptile",
          itemWrapperClass: "mb-3",
        },
      },
      {
        id: "proj_biodiversity_threat",
        type: "textarea",
        text: "What is the biodiversity threats?",
        footnote: "Max 500 words.",
        config: {
          fieldOnly: true,
          id: "proj_biodiversity_threat",
          type: "textarea",
          fieldWrapperClass: "w-100",
          placeholder: "type your answer here",
        },
      },
    ],
  },
  {
    // 2
    id: "proj_biodiversity_current_condition",
    type: "textarea",
    question: "What is the current condition of the biodiversity?",
    placeholder: "Type the answer here",
    footnote:
      "This narration field is generated automatically based on selected project area, however you can edit based on scenario of your condition",
  },
  {
    // 3
    id: "proj_optional_criteria",
    type: "textarea",
    question: "What is the optional criterion?",
    placeholder:
      "This is default answer. However, you may edit the information given.",
    footnote: "Max 300 words",
  },
];
