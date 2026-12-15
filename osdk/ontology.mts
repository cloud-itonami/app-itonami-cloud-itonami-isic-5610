import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-5610 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFoodServiceOperator = defineObject({
  apiName: "FoodServiceOperator",
  displayName: "Food Service Operator",
  pluralDisplayName: "Food Service Operators",
  description: "A qualified human operator who holds authority over food service activities and signs off on safety-critical actions.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    displayName: str(),
    certificationLevel: str(),
    activeSince: ts(),
    isActive: bool(),
    missionId: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHygieneCertification = defineObject({
  apiName: "HygieneCertification",
  displayName: "Hygiene Certification",
  pluralDisplayName: "Hygiene Certifications",
  description: "A certification record verifying that a food service operation meets required hygiene standards.",
  primaryKeyPropertyApiName: "certificationId",
  titlePropertyApiName: "certificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    certificationId: str(),
    certificationType: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    isCompliant: bool(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFoodPrepMission = defineObject({
  apiName: "FoodPrepMission",
  displayName: "Food Preparation Mission",
  pluralDisplayName: "Food Preparation Missions",
  description: "A robotics-assisted food preparation mission dispatched to a robot actor under governor oversight.",
  primaryKeyPropertyApiName: "missionId",
  titlePropertyApiName: "missionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    missionId: str(),
    missionType: str(),
    robotActorId: str(),
    startedAt: ts(),
    completedAt: ts(),
    isSafetyCritical: bool(),
    deliveryId: str(),
    incidentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryMission = defineObject({
  apiName: "DeliveryMission",
  displayName: "Delivery Mission",
  pluralDisplayName: "Delivery Missions",
  description: "An in-restaurant or last-mile delivery mission executed by a robotics actor.",
  primaryKeyPropertyApiName: "deliveryId",
  titlePropertyApiName: "deliveryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    deliveryId: str(),
    deliveryZone: str(),
    robotActorId: str(),
    dispatchedAt: ts(),
    deliveredAt: ts(),
    temperatureControlled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIncidentReport = defineObject({
  apiName: "IncidentReport",
  displayName: "Incident Report",
  pluralDisplayName: "Incident Reports",
  description: "A record of a food safety or operational incident requiring investigation and resolution.",
  primaryKeyPropertyApiName: "incidentId",
  titlePropertyApiName: "incidentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    incidentId: str(),
    incidentType: str(),
    severity: str(),
    reportedAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFoodServiceGovernor = defineObject({
  apiName: "FoodServiceGovernor",
  displayName: "Food Service Governor",
  pluralDisplayName: "Food Service Governors",
  description: "An independent governance actor that gates proposed actions from the Food Service Advisor, enforcing safety-critical sign-off requirements.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorName: str(),
    governanceScope: str(),
    lastGateCheck: ts(),
    isEnforcing: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorHoldsCertification = defineLink({
  apiName: "operatorHoldsCertification",
  one: {
    object: objFoodServiceOperator,
    metadata: {
      apiName: "certifications",
      displayName: "certifications",
      pluralDisplayName: "certifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHygieneCertification,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkMissionAssignedToOperator = defineLink({
  apiName: "missionAssignedToOperator",
  one: {
    object: objFoodPrepMission,
    metadata: {
      apiName: "missions",
      displayName: "missions",
      pluralDisplayName: "missions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFoodServiceOperator,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "missionId",
});

export const linkDeliveryLinkedToMission = defineLink({
  apiName: "deliveryLinkedToMission",
  one: {
    object: objDeliveryMission,
    metadata: {
      apiName: "deliveries",
      displayName: "deliveries",
      pluralDisplayName: "deliveries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFoodPrepMission,
    metadata: {
      apiName: "mission",
      displayName: "mission",
      pluralDisplayName: "mission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "deliveryId",
});

export const linkIncidentReportedOnMission = defineLink({
  apiName: "incidentReportedOnMission",
  one: {
    object: objIncidentReport,
    metadata: {
      apiName: "incidents",
      displayName: "incidents",
      pluralDisplayName: "incidents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFoodPrepMission,
    metadata: {
      apiName: "missionRef4",
      displayName: "missionRef4",
      pluralDisplayName: "missionRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "incidentId",
});

export const linkGovernorOverseesOperator = defineLink({
  apiName: "governorOverseesOperator",
  one: {
    object: objFoodServiceGovernor,
    metadata: {
      apiName: "governedOperators",
      displayName: "governedOperators",
      pluralDisplayName: "governedOperators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFoodServiceOperator,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const actionIssueHygieneCertification = defineCreateObjectAction({
  objectType: objHygieneCertification,
  apiName: "issue-hygiene-certification",
  displayName: "Issue Hygiene Certification",
  description: "Issues a new hygiene certification for a food service operation, setting compliance status and expiration.",
  status: "active",
  parameterConfiguration: {
    certificationId: reqStr(),
    certificationType: reqStr(),
    issuedAt: reqTs(),
    expiresAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchFoodPrepMission = defineCreateObjectAction({
  objectType: objFoodPrepMission,
  apiName: "dispatch-food-prep-mission",
  displayName: "Dispatch Food Prep Mission",
  description: "Dispatches a robotics-assisted food preparation mission to a designated robot actor.",
  status: "active",
  parameterConfiguration: {
    missionId: reqStr(),
    missionType: reqStr(),
    robotActorId: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveSafetyCriticalAction = defineCreateObjectAction({
  objectType: objFoodPrepMission,
  apiName: "approve-safety-critical-action",
  displayName: "Approve Safety-Critical Action",
  description: "Provides human sign-off for a safety-critical action within a food preparation mission.",
  status: "active",
  parameterConfiguration: {
    missionId: reqStr(),
    missionType: reqStr(),
    robotActorId: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReportIncident = defineCreateObjectAction({
  objectType: objIncidentReport,
  apiName: "report-incident",
  displayName: "Report Incident",
  description: "Creates a new incident report for a food safety or operational event.",
  status: "active",
  parameterConfiguration: {
    incidentId: reqStr(),
    incidentType: reqStr(),
    severity: reqStr(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveIncident = defineCreateObjectAction({
  objectType: objIncidentReport,
  apiName: "resolve-incident",
  displayName: "Resolve Incident",
  description: "Marks an incident report as resolved and records the resolution timestamp.",
  status: "active",
  parameterConfiguration: {
    incidentId: reqStr(),
    incidentType: reqStr(),
    severity: reqStr(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
