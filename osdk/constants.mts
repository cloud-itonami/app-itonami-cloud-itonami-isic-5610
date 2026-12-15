export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5610" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-561-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityfoodserviceoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5610" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Food Service Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 5610 food service operations covering hygiene certification, robotics-assisted food preparation and delivery missions, and incident reporting governed by an independent Food Se" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-food-service-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FoodServiceOperator": "operatorId",
  "HygieneCertification": "certificationId",
  "FoodPrepMission": "missionId",
  "DeliveryMission": "deliveryId",
  "IncidentReport": "incidentId",
  "FoodServiceGovernor": "governorId"
} as const;
export const ACTION_BINDINGS = {
  "issue-hygiene-certification": {
    "objectType": "HygieneCertification",
    "primaryKey": "certificationId"
  },
  "dispatch-food-prep-mission": {
    "objectType": "FoodPrepMission",
    "primaryKey": "missionId"
  },
  "approve-safety-critical-action": {
    "objectType": "FoodPrepMission",
    "primaryKey": "missionId"
  },
  "report-incident": {
    "objectType": "IncidentReport",
    "primaryKey": "incidentId"
  },
  "resolve-incident": {
    "objectType": "IncidentReport",
    "primaryKey": "incidentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
