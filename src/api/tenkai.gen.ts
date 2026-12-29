// Generated from Sannrox/tenkai commit ea60b4ab1013a20516eed8aa38eea00c21170d0d tenkai-http-v1.schema.json (sha256 768ed4f91c153b3937d13dab6eb10de6557f4369b321f243253ed8618fb530a5, contract tenkai.http.v1).
// Do not edit: run `pnpm api:gen`.
import { contract } from "./decode";

/**
 * Ordered advisory severities. Higher values are more severe.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "Severity".
 */
export type Severity = ("info" | "low" | "medium" | "high" | "critical")
/**
 * Why the operator waived the finding.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "WaiverCategory".
 */
export type WaiverCategory = ("false_positive" | "mitigated" | "upstream_dependency")
/**
 * How broadly a waiver applies. Narrower ranks higher.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "WaiverScopeKind".
 */
export type WaiverScopeKind = ("global" | "product" | "component" | "release")
/**
 * Whether a cancel named the live apply.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ApplyCancelMatch".
 */
export type ApplyCancelMatch = ("matched" | "stale")
/**
 * Closed deploy-failure kind the executor already distinguishes (#1055).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DeploymentCauseKind".
 */
export type DeploymentCauseKind = ("probe_failed" | "gate_breached" | "command_exited" | "not_ready" | "target_unavailable" | "compatibility_blocked" | "placement_refused" | "cleanup_failed" | "restore_failed" | "restored" | "executor_failed" | "host_not_restored" | "drain_wait")
/**
 * Closed deploy-failure phase recorded on an attempt (#1055).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DeploymentCausePhase".
 */
export type DeploymentCausePhase = ("admission" | "pull" | "activate" | "health_probe" | "slo_gate" | "cleanup" | "restore")
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ArtifactState".
 */
export type ArtifactState = ("available" | "missing" | "unverifiable")
/**
 * Which stored signed artifact an [`ArtifactRunway`] grades.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ArtifactKind".
 */
export type ArtifactKind = ("revocation_list" | "backup_manifest" | "audit_export")
/**
 * Status ordering: `ok` < `warning` < `critical` < `expired`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "TrustStatus".
 */
export type TrustStatus = ("ok" | "warning" | "critical" | "expired")
/**
 * Whether an entry shows material the server loaded and uses, or a file as
 * it is on disk now, which a client that read it at startup adopts only
 * once restarted.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "TrustSource".
 */
export type TrustSource = ("loaded" | "file")
/**
 * Closed set of change-event kinds advertised on the HTTP contract.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ChangeEventKind".
 */
export type ChangeEventKind = ("plan_created" | "plan_approved" | "plan_applied" | "target_failed" | "target_held" | "target_retried" | "hold_set" | "hold_released" | "release_published" | "release_promoted" | "release_recalled" | "channel_head_removed" | "promotion_soak_reset" | "compatibility_result_recorded" | "trust_threshold_crossed")
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "CheckpointClass".
 */
export type CheckpointClass = ("reversible" | "compensating" | "irreversible")
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "CompatibilityStatus".
 */
export type CompatibilityStatus = ("compatible" | "incompatible")
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ComponentPin".
 */
export type ComponentPin = ({
kind: "revision"
value: string
} | {
kind: "digest"
value: string
})
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "MigrationState".
 */
export type MigrationState = ("stable" | "pending")
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "CompatibilityFailure".
 */
export type CompatibilityFailure = ({
reason: "missing_evidence"
} | {
reason: "invalid_evidence"
} | {
reason: "ambiguous_evidence"
} | {
reason: "preflight_unavailable"
} | {
component: string
reason: "ambiguous_component"
} | {
reason: "release_binding"
} | {
reason: "environment_binding"
} | {
reason: "stale_evidence"
} | {
component: string
reason: "missing_component"
} | {
component: string
reason: "component_changed"
} | {
capability: string
reason: "missing_capability"
} | {
fact: string
reason: "unsatisfied_fact"
} | {
contract: string
reason: "missing_contract"
} | {
candidates?: string[]
contract: string
reason: "ambiguous_contract"
} | {
contract: string
reason: "incompatible_contract"
} | {
reason: "unsupported_schema"
} | {
reason: "migration_state"
})
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ConnectivityClass".
 */
export type ConnectivityClass = ("connected" | "intermittent" | "isolated")
/**
 * Ordered operator-facing criticality. Higher values matter more.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "CriticalityLevel".
 */
export type CriticalityLevel = ("low" | "medium" | "high" | "critical")
/**
 * Where an elevation stands.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DebugElevationState".
 */
export type DebugElevationState = ("pending" | "active" | "ended")
/**
 * Access a session grants. Write needs a live elevation (#1560).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DebugSessionMode".
 */
export type DebugSessionMode = "read"
/**
 * Lifecycle of a session. `closed` and `expired` are final.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DebugSessionState".
 */
export type DebugSessionState = ("open" | "closed" | "expired")
/**
 * Debug sessions an environment allows (ADR 0061 §3).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DebugSessions".
 */
export type DebugSessions = ("forbid" | "read" | "elevate")
/**
 * Configuration that caused a delivery: an environment's or a product's
 * endpoint list. A URL on both is one delivery with both sources.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DeliverySource".
 */
export type DeliverySource = ({
kind: "environment"
name: string
} | {
kind: "product"
name: string
})
/**
 * Whether an owner or one endpoint receives notifications.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ReachabilityVerdict".
 */
export type ReachabilityVerdict = ("unconfigured" | "unreachable" | "reachable" | "unknown")
/**
 * Purpose a quorum rule applies to. Derived from the plan and apply flags;
 * the v1 envelope purpose stays `execute_plan`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "QuorumPurpose".
 */
export type QuorumPurpose = ("execute_plan" | "rollback" | "skip_gates" | "downgrade" | "debug_elevate")
/**
 * One configuration change. The variant decides the route: its resource
 * path and whether it is a `PUT` or a `DELETE`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentConfigChange".
 */
export type EnvironmentConfigChange = ({
key: string
kind: "set_fact"
value: string
} | {
key: string
kind: "clear_fact"
} | {
key: string
kind: "set_label"
value: string
} | {
key: string
kind: "clear_label"
} | {
constraint: string
kind: "set_constraint"
name: string
value: string
} | {
constraint: string
kind: "clear_constraint"
name: string
} | {
duration_minutes: number
kind: "set_maintenance_window"
name: string
start: string
timezone: string
weekdays: number[]
} | {
kind: "remove_maintenance_window"
name: string
} | {
events?: WebhookEvent[]
/**
 * Captured feedback observations the endpoint also receives (#1102).
 */
feedback?: FeedbackEvent[]
kind: "set_webhook"
/**
 * Operational events the endpoint also receives (#724).
 */
operational?: OperationalEvent[]
secret_env: string
url: string
} | {
kind: "clear_webhooks"
url?: (string | null)
} | {
contact: string
kind: "set_owner"
} | {
kind: "clear_owner"
} | {
kind: "set_approval_policy"
path: string
} | {
kind: "clear_approval_policy"
} | {
kind: "set_runner_attestation"
max_age_ms: number
require_hardware_key?: boolean
} | {
kind: "clear_runner_attestation"
} | {
kind: "set_criticality"
level: CriticalityLevel
owner: string
reason: string
} | {
kind: "clear_criticality"
} | {
contract: string
dependent: string
kind: "bind"
provider: string
} | {
contract: string
dependent: string
kind: "unbind"
} | {
instance: string
key: string
kind: "set_sealed_secret"
sealed: SealedValue
secret: string
} | {
kind: "set_sealed_recovery_key"
public_key: string
} | {
instance: string
key: string
kind: "delete_sealed_secret"
present_in_target?: boolean
secret: string
} | {
kind: "set_cluster_namespace"
name: string
spec: ClusterNamespaceSpec
} | {
kind: "clear_cluster_namespace"
name: string
} | {
kind: "delete_cluster_namespace"
name: string
} | {
instance: string
kind: "bind_cluster_namespace"
name: string
} | {
instance: string
kind: "unbind_cluster_namespace"
})
/**
 * Stable apply-lifecycle events a webhook endpoint may subscribe to.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "WebhookEvent".
 */
export type WebhookEvent = ("apply.succeeded" | "apply.failed" | "apply.rolled_back")
/**
 * Captured-observation webhook events (#1102). They live in their own
 * endpoint field, `feedback`, so a version that does not know them ignores
 * the field and keeps the endpoint's apply and operational subscriptions.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "FeedbackEvent".
 */
export type FeedbackEvent = "feedback.observation"
/**
 * Operational events of [`crate::operational_events`] (#724). They live in
 * their own endpoint field, `operational`, so a version that does not know
 * them ignores the field and keeps the endpoint's apply subscriptions.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "OperationalEvent".
 */
export type OperationalEvent = (("plan.held" | "plan.awaiting_approval" | "import.failed" | "backup.stale" | "clock.drift") | "trust.expiring" | "runner.attestation_refused" | "release.recalled" | "hold.automatic" | "health.stale")
/**
 * How a contract is satisfied in the deployed set.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ProviderView".
 */
export type ProviderView = ({
contract: string
/**
 * The edge is a peer grant (ADR 0046 §5): the dependent or the
 * provider holds a workload certificate, so its peer document
 * names the other side. Tenkai cannot see whether the product
 * enforces it.
 */
granted?: boolean
instance?: string
product: string
release: string
state: "unique"
} | {
state: "absent"
} | {
products: string[]
state: "ambiguous"
})
/**
 * How current an environment's deployed release observation is.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "Freshness".
 */
export type Freshness = ({
kind: "hub"
} | {
imported_at: number
kind: "as_of_last_bundle_import"
} | {
kind: "unknown"
})
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentStatus".
 */
export type EnvironmentStatus = ({
state: "current"
} | {
plan_id: string
state: "applied"
steps: number
} | {
plan_id: string
state: "awaiting_runtime"
steps: number
} | {
plan_id: string
state: "awaiting_approval"
steps: number
} | {
plan_id: string
reason: string
scope: string
state: "held"
steps: number
} | {
error: string
state: "failed"
} | {
retry_at: number
state: "deferred"
} | {
state: "busy"
})
/**
 * Which kind of process a [`ProcessExecutors`] describes.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ProcessKind".
 */
export type ProcessKind = ("replica" | "runtime" | "local")
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EvaluationOutcome".
 */
export type EvaluationOutcome = ("passed" | "failed")
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ExportAction".
 */
export type ExportAction = ("created" | "downloaded")
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ExportKind".
 */
export type ExportKind = ("support-bundle" | "audit-export" | "recovery-bundle" | "offline-receipt")
/**
 * Whether a first administrator is configured: a `[grants]` rule that gives
 * fleet management (#631). Without one, only the management token can
 * administer the server. Reported unauthenticated on `/healthz` (#815), so
 * it is one coarse status and never names a rule or an identity.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "FirstAdministrator".
 */
export type FirstAdministrator = ("configured" | "missing")
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "HealthCheckState".
 */
export type HealthCheckState = ("healthy" | "repairing" | "warning" | "failing")
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ImportState".
 */
export type ImportState = (("running" | "succeeded" | "failed") | "previewed")
/**
 * `set` or `clear`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "LabelAction".
 */
export type LabelAction = ("set" | "clear")
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "MigrationStatus".
 */
export type MigrationStatus = ("admitted" | "running" | "succeeded" | "failed" | "rolled_back" | "recovery_required")
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "PaceInstanceState".
 */
export type PaceInstanceState = ("started" | "admitted" | "waiting" | "paused")
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "PublishInputKind".
 */
export type PublishInputKind = ("file" | "dir")
/**
 * How a runner authenticates (#809), from what the server issued it, not
 * from what a request presented.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RunnerAuth".
 */
export type RunnerAuth = ("client_certificate" | "bearer")
/**
 * Whether a trust root's format records when each signer is valid.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "SignerValidity".
 */
export type SignerValidity = ("not_recorded" | "recorded")
/**
 * What an environment's executing processes can run for model engines.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "SupportedEngines".
 */
export type SupportedEngines = ({
engines: string[]
processes: ProcessExecutors[]
state: "known"
} | {
processes?: ProcessExecutors[]
reason: string
state: "unknown"
})
/**
 * What an environment's executing processes can run.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "SupportedExecutors".
 */
export type SupportedExecutors = ({
executors: string[]
processes: ProcessExecutors[]
state: "known"
} | {
processes?: ProcessExecutors[]
reason: string
state: "unknown"
})

export interface TenkaiHttpV1 {
AdoptRequest?: AdoptRequest
AdvisoryFeedStatus?: AdvisoryFeedStatus
ApplyCancelMatch?: ApplyCancelMatch
ApplyCancelResult?: ApplyCancelResult
ApplyRequest?: ApplyRequest
ApplyStepResult?: ApplyStepResult
ApprovalBrief?: ApprovalBrief
ApprovalBriefActor?: ApprovalBriefActor
ApprovalBriefBlast?: ApprovalBriefBlast
ApprovalBriefChanges?: ApprovalBriefChanges
ApprovalBriefPolicy?: ApprovalBriefPolicy
ApprovalStatement?: ApprovalStatement
ApprovalStatementEnvelope?: ApprovalStatementEnvelope
ApproveRequest?: ApproveRequest
ArtifactAvailability?: ArtifactAvailability
ArtifactKind?: ArtifactKind
ArtifactRunway?: ArtifactRunway
ArtifactState?: ArtifactState
AuditSequences?: AuditSequences
AuthSession?: AuthSession
BackupFailure?: BackupFailure
BackupHealth?: BackupHealth
BackupManifest?: BackupManifest
BackupStatus?: BackupStatus
BindPreview?: BindPreview
BranchPin?: BranchPin
CanaryCohort?: CanaryCohort
CanaryDesignation?: CanaryDesignation
CanaryDesignationRequest?: CanaryDesignationRequest
CanaryDesignationResult?: CanaryDesignationResult
CertificateEntry?: CertificateEntry
CertificateStatus?: CertificateStatus
ChangeEvent?: ChangeEvent
ChangeEventKind?: ChangeEventKind
ChangeEventPage?: ChangeEventPage
ChannelAdmitRequest?: ChannelAdmitRequest
ChannelConfigureRequest?: ChannelConfigureRequest
ChannelExposureGraceRequest?: ChannelExposureGraceRequest
ChannelHoldRequest?: ChannelHoldRequest
ChannelListEntry?: ChannelListEntry
ChannelPage?: ChannelPage
ChannelPolicyPauseRequest?: ChannelPolicyPauseRequest
ChannelPromotionEvidence?: ChannelPromotionEvidence
ChannelPromotionPolicyStatus?: ChannelPromotionPolicyStatus
ChannelPromotionPolicyView?: ChannelPromotionPolicyView
ChannelRecallRuleRequest?: ChannelRecallRuleRequest
ChannelRemoveRequest?: ChannelRemoveRequest
CheckpointClass?: CheckpointClass
CheckpointDecl?: CheckpointDecl
CheckpointReceipt?: CheckpointReceipt
ClearProductWebhooksQuery?: ClearProductWebhooksQuery
ClockHealth?: ClockHealth
ClosePreviewRequest?: ClosePreviewRequest
ClusterNamespaceSpec?: ClusterNamespaceSpec
ClusterNamespaceStatus?: ClusterNamespaceStatus
CollectedApproval?: CollectedApproval
CommandRefusalReason?: CommandRefusalReason
CompatibilityEvidence?: CompatibilityEvidence
CompatibilityEvidence2?: CompatibilityEvidence2
CompatibilityFailure?: CompatibilityFailure
CompatibilityReport?: CompatibilityReport
CompatibilityStatus?: CompatibilityStatus
ComponentObservation?: ComponentObservation
ComponentPin?: ComponentPin
ConfigPresetView?: ConfigPresetView
ConnectivityClass?: ConnectivityClass
ContentChunk?: ContentChunk
ContentInventory?: ContentInventory
ContentItem?: ContentItem
CreateGrantRuleRequest?: CreateGrantRuleRequest
CredentialRunway?: CredentialRunway
CriticalityLevel?: CriticalityLevel
DebugElevation?: DebugElevation
DebugElevationApproval?: DebugElevationApproval
DebugElevationApproveRequest?: DebugElevationApproveRequest
DebugElevationList?: DebugElevationList
DebugElevationOpenRequest?: DebugElevationOpenRequest
DebugElevationRevokeRequest?: DebugElevationRevokeRequest
DebugElevationState?: DebugElevationState
DebugElevationStatement?: DebugElevationStatement
DebugElevationStatementEnvelope?: DebugElevationStatementEnvelope
DebugSession?: DebugSession
DebugSessionCloseRequest?: DebugSessionCloseRequest
DebugSessionList?: DebugSessionList
DebugSessionMode?: DebugSessionMode
DebugSessionOpenRequest?: DebugSessionOpenRequest
DebugSessionRuntime?: DebugSessionRuntime1
DebugSessionState?: DebugSessionState
DebugSessions?: DebugSessions
DeclaredCriticality?: DeclaredCriticality
DeliveryFailureThresholdRequest?: DeliveryFailureThresholdRequest
DeliveryFreeze?: DeliveryFreeze
DeliveryFreezeRequest?: DeliveryFreezeRequest
DeliveryHold?: DeliveryHold
DeliveryHoldRequest?: DeliveryHoldRequest
DeliveryHoldView?: DeliveryHoldView
DeliveryMetrics?: DeliveryMetrics
DeliveryReport?: DeliveryReport
DeliveryReportQuery?: DeliveryReportQuery
DeliverySource?: DeliverySource
DependencyHoldView?: DependencyHoldView
DeploymentAttemptView?: DeploymentAttemptView
DeploymentCause?: DeploymentCause
DeploymentCauseKind?: DeploymentCauseKind
DeploymentCausePhase?: DeploymentCausePhase
DeploymentHistoryPage?: DeploymentHistoryPage
DeploymentHistoryQuery?: DeploymentHistoryQuery
DerivedCriticality?: DerivedCriticality
DerivedEnvelope?: DerivedEnvelope
DerivedImportResult?: DerivedImportResult
DrillEvidence?: DrillEvidence
EffectiveApprovalPolicy?: EffectiveApprovalPolicy
EffectiveCriticality?: EffectiveCriticality
EligibleApprover?: EligibleApprover
EndpointReachability?: EndpointReachability
EntryProgress?: EntryProgress
EnvironmentConfigChange?: EnvironmentConfigChange
EnvironmentConfigRequest?: EnvironmentConfigRequest
EnvironmentConstraint?: EnvironmentConstraint
EnvironmentCriticality?: EnvironmentCriticality
EnvironmentDeclaredCriticality?: EnvironmentDeclaredCriticality
EnvironmentDependencies?: EnvironmentDependencies
EnvironmentDerivedCriticality?: EnvironmentDerivedCriticality
EnvironmentExposure?: EnvironmentExposure
EnvironmentGrace?: EnvironmentGrace
EnvironmentInspectReport?: EnvironmentInspectReport
EnvironmentLeaseInspect?: EnvironmentLeaseInspect
EnvironmentListEntry?: EnvironmentListEntry
EnvironmentListQuery?: EnvironmentListQuery
EnvironmentMaintenanceInspect?: EnvironmentMaintenanceInspect1
EnvironmentMaintenanceWindow?: EnvironmentMaintenanceWindow
EnvironmentPlanStepSummary?: EnvironmentPlanStepSummary
EnvironmentPlanSummary?: EnvironmentPlanSummary
EnvironmentProductConfig?: EnvironmentProductConfig
EnvironmentRecipient?: EnvironmentRecipient
EnvironmentRecipients?: EnvironmentRecipients
EnvironmentResult?: EnvironmentResult
EnvironmentRetirement?: EnvironmentRetirement1
EnvironmentRuntimeReport?: EnvironmentRuntimeReport
EnvironmentStatus?: EnvironmentStatus
EnvironmentSubscriptionView?: EnvironmentSubscriptionView
ErrorBody?: ErrorBody
EvaluationOutcome?: EvaluationOutcome
EvidenceSigner?: EvidenceSigner
ExportAction?: ExportAction
ExportEntry?: ExportEntry
ExportEvent?: ExportEvent
ExportKind?: ExportKind
ExportList?: ExportList
ExportRequest?: ExportRequest
ExposureGraceRequest?: ExposureGraceRequest
ExposureQueryRequest?: ExposureQueryRequest
ExposureQueryResult?: ExposureQueryResult
ExposureWaiver?: ExposureWaiver
ExposureWaiverClearRequest?: ExposureWaiverClearRequest
ExposureWaiverList?: ExposureWaiverList
ExposureWaiverListQuery?: ExposureWaiverListQuery
ExposureWaiverRequest?: ExposureWaiverRequest
FailureThreshold?: FailureThreshold1
FeedbackEvent?: FeedbackEvent
FirstAdministrator?: FirstAdministrator
FleetCertificateSummary?: FleetCertificateSummary
FleetEnvironmentRow?: FleetEnvironmentRow
FleetStatusReport?: FleetStatusReport
Freshness?: Freshness
GrantRuleList?: GrantRuleList
GrantRuleView?: GrantRuleView
GroupApprovers?: GroupApprovers
HealthCheck?: HealthCheck
HealthCheckState?: HealthCheckState
HoldAuditEvent?: HoldAuditEvent
HoldSelector?: HoldSelector5
ImpactRefusal?: ImpactRefusal
ImportJob?: ImportJob
ImportJobList?: ImportJobList
ImportRequest?: ImportRequest
ImportState?: ImportState
InstalledRevocations?: InstalledRevocations
InstanceExplainBlocker?: InstanceExplainBlocker
InstanceExplainReport?: InstanceExplainReport
InstanceNextChange?: InstanceNextChange
IssuerStatus?: IssuerStatus1
IssuerSummary?: IssuerSummary
LabelAction?: LabelAction
LabelChange?: LabelChange
LabelView?: LabelView
LimitRangeItem?: LimitRangeItem
LiveWorkload?: LiveWorkload
ManagementLifecycleResult?: ManagementLifecycleResult
MatchedExposure?: MatchedExposure
MigrationApprovalStatement?: MigrationApprovalStatement
MigrationApprovalStatementEnvelope?: MigrationApprovalStatementEnvelope
MigrationDeclaration?: MigrationDeclaration
MigrationListEntry?: MigrationListEntry
MigrationPage?: MigrationPage
MigrationRecord?: MigrationRecord
MigrationState?: MigrationState
MigrationStatus?: MigrationStatus
ModelEvaluationEvidence?: ModelEvaluationEvidence
ModelReleaseIdentity?: ModelReleaseIdentity
ModuleActivationReceipt?: ModuleActivationReceipt
ObservedInitJob?: ObservedInitJob
ObservedModelRuntime?: ObservedModelRuntime
ObservedRuntimeComponent?: ObservedRuntimeComponent
ObservedRuntimeUnit?: ObservedRuntimeUnit
OidcClientDiscovery?: OidcClientDiscovery
OidcGrantRule?: OidcGrantRule
OpenEnvironmentExposure?: OpenEnvironmentExposure
OperationalEvent?: OperationalEvent
OwnerReachability?: OwnerReachability1
OwnerView?: OwnerView2
PaceAdmitAudit?: PaceAdmitAudit
PaceInstanceProgress?: PaceInstanceProgress
PaceInstanceState?: PaceInstanceState
PaceProgress?: PaceProgress
PackageMigrationApplyRequest?: PackageMigrationApplyRequest
PackageMigrationMutateRequest?: PackageMigrationMutateRequest
PackageMigrationPreviewRequest?: PackageMigrationPreviewRequest
PackageMigrationResult?: PackageMigrationResult
PackagePin?: PackagePin
PageQuery?: PageQuery
PendingPlanContent?: PendingPlanContent
PlanApprovalView?: PlanApprovalView1
PlanApprovalsView?: PlanApprovalsView
PlanRequest?: PlanRequest
PlanRunway?: PlanRunway
PlanRunways?: PlanRunways
PreviewInspect?: PreviewInspect1
ProcessExecutors?: ProcessExecutors
ProcessKind?: ProcessKind
ProductDependencyView?: ProductDependencyView
ProductImpact?: ProductImpact
PromoteRequest?: PromoteRequest
Provenance?: Provenance
ProviderView?: ProviderView
ProvisionPreviewRequest?: ProvisionPreviewRequest
PublishInputEntry?: PublishInputEntry
PublishInputKind?: PublishInputKind
PublishRequest?: PublishRequest
QuorumPurpose?: QuorumPurpose
QuorumRule?: QuorumRule
ReachabilityVerdict?: ReachabilityVerdict
RecallEnvironmentRemoval?: RecallEnvironmentRemoval
RecallOutOfScopeHolder?: RecallOutOfScopeHolder
RecallRangeCloseRequest?: RecallRangeCloseRequest
RecallRangeExcludeRemoveRequest?: RecallRangeExcludeRemoveRequest
RecallRangeExcludeRequest?: RecallRangeExcludeRequest
RecallRangeExclusionView?: RecallRangeExclusionView
RecallRangePage?: RecallRangePage
RecallRangeRequest?: RecallRangeRequest
RecallRangeView?: RecallRangeView
RecallRemovalProgress?: RecallRemovalProgress
RecallRequest?: RecallRequest
RecallView?: RecallView
RecallWidenRequest?: RecallWidenRequest
RecallWidening?: RecallWidening
RecipientWrap?: RecipientWrap
ReconcileDeploymentRequest?: ReconcileDeploymentRequest
RegisterEnvironmentRequest?: RegisterEnvironmentRequest
ReleaseContent?: ReleaseContent
ReleaseExposure?: ReleaseExposure
ReleaseLabelRequest?: ReleaseLabelRequest
ReleaseListEntry?: ReleaseListEntry
ReleasePage?: ReleasePage
ReleaseStatement?: ReleaseStatement
RemoveGrantRuleRequest?: RemoveGrantRuleRequest
RequirementView?: RequirementView
RetireEnvironmentRequest?: RetireEnvironmentRequest
RetryFailedTargetRequest?: RetryFailedTargetRequest
RollbackRequest?: RollbackRequest
RunnerAuth?: RunnerAuth
RuntimeCredentialRevoked?: RuntimeCredentialRevoked
RuntimeEnrollmentIssued?: RuntimeEnrollmentIssued
RuntimeEnrollmentRequest?: RuntimeEnrollmentRequest
RuntimeRevokeRequest?: RuntimeRevokeRequest
RuntimeRunner?: RuntimeRunner
RuntimeRunnerAttestation?: RuntimeRunnerAttestation1
RuntimeRunnerInstance?: RuntimeRunnerInstance
RuntimeRunnerList?: RuntimeRunnerList
ScanEvidence?: ScanEvidence1
SealedRewrapRequest?: SealedRewrapRequest
SealedSecretEntry?: SealedSecretEntry
SealedSecretList?: SealedSecretList
SealedValue?: SealedValue
SealedWrap?: SealedWrap
ServiceStatus?: ServiceStatus
SetCriticalityRequest?: SetCriticalityRequest
SetOwnerRequest?: SetOwnerRequest
Severity?: Severity
SignatureEnvelope?: SignatureEnvelope
SignerValidity?: SignerValidity
SigningRoot?: SigningRoot
SpecDriftObject?: SpecDriftObject
SpecDriftView?: SpecDriftView1
StagedBundle?: StagedBundle
StaleTarget?: StaleTarget1
StartRequest?: StartRequest
StatusDependencyHold?: StatusDependencyHold
StatusRow?: StatusRow
StopRequest?: StopRequest
SubscribeRequest?: SubscribeRequest
SupportedEngines?: SupportedEngines
SupportedExecutors?: SupportedExecutors
TargetChange?: TargetChange
TargetFieldChange?: TargetFieldChange
TerminalOutcomeProjection?: TerminalOutcomeProjection
TickReport?: TickReport
TrustPosture?: TrustPosture
TrustRoots?: TrustRoots
TrustSource?: TrustSource
TrustStatus?: TrustStatus
TrustedSigner?: TrustedSigner
TrustedSignerView?: TrustedSignerView
UnmetContract?: UnmetContract
UnreadableGrantRule?: UnreadableGrantRule
UnsubscribeRequest?: UnsubscribeRequest
WaiverCategory?: WaiverCategory
WaiverScopeKind?: WaiverScopeKind
WebhookDelivery?: WebhookDelivery
WebhookDeliveryPage?: WebhookDeliveryPage
WebhookEndpoint?: WebhookEndpoint
WebhookEvent?: WebhookEvent
WithdrawRequest?: WithdrawRequest
}
/**
 * Plan recording a matching live workload as deployed without mutating it (#1082).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "AdoptRequest".
 */
export interface AdoptRequest {
environment: string
expected_generation: number
operation: string
/**
 * Catalog pin as `product@version`.
 */
release: string
version: number
}
/**
 * Imported feed age and the releases it currently flags.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "AdvisoryFeedStatus".
 */
export interface AdvisoryFeedStatus {
advisory_count: number
age_ms: number
generated_at: number
imported: boolean
imported_at: number
matches: MatchedExposure[]
}
/**
 * A release component that matches an advisory.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "MatchedExposure".
 */
export interface MatchedExposure {
advisory_id: string
component: string
component_version: string
/**
 * Grace per environment that runs or subscribes to this release, for
 * findings with a first-seen stamp. Omitted when no grace applies.
 */
grace?: EnvironmentGrace[]
release: string
release_id: string
severity: Severity
waiver?: ExposureWaiver
}
/**
 * Grace on one open finding in one environment. `grace_ends_at` is the
 * first-seen stamp plus the environment's (or its channel's) grace window.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentGrace".
 */
export interface EnvironmentGrace {
environment: string
grace_ends_at: number
in_grace: boolean
}
/**
 * Active waiver plus the fields query and inspect show.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ExposureWaiver".
 */
export interface ExposureWaiver {
actor: string
advisory_id: string
category: WaiverCategory
component?: string
expires_at: number
product?: string
reason: string
release_id?: string
scope: WaiverScopeKind
}
/**
 * Typed outcome of `POST /v1/environments/{environment}/apply/cancel`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ApplyCancelResult".
 */
export interface ApplyCancelResult {
/**
 * True when this cancel set the environment hold.
 */
hold_set: boolean
/**
 * Generation of the live apply lease, read from the lease, never the
 * caller's `expected_generation`. A cancel with no live apply is refused
 * rather than answered with this result.
 */
live_generation: number
outcome: ApplyCancelMatch
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ApplyRequest".
 */
export interface ApplyRequest {
approval: ApprovalStatementEnvelope
approvals?: ApprovalStatementEnvelope[]
emergency_reason?: (string | null)
environment: string
expected_generation: number
/**
 * Skip the hold a rollback-only plan sets when it succeeds (#1274), as
 * embedded `rollback --no-hold` does. Refused on other plans.
 */
no_hold_reason?: (string | null)
operation: string
skip_gates?: boolean
trust_roots: TrustRoots
version: number
}
/**
 * A signed approval: a statement, the key that signed it and the
 * signature. Plan approvals use [`ApprovalStatement`]; package migration
 * approvals sign their own statement in the same envelope, under their own
 * schema, purpose and domain ([`SignedApproval`]).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ApprovalStatementEnvelope".
 */
export interface ApprovalStatementEnvelope {
key_id: string
schema: string
signature: string
statement: ApprovalStatement
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ApprovalStatement".
 */
export interface ApprovalStatement {
environment: string
expires_at: number
issued_at: number
plan_digest: string
policy_digest: string
policy_evidence_id: string
policy_provider: string
purpose: string
skip_gates: boolean
}
/**
 * Signer keys an operator pins for one [`TrustRootKind`], as read from its
 * TOML file or a request body.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "TrustRoots".
 */
export interface TrustRoots {
signers: TrustedSigner[]
version: number
}
/**
 * One pinned Ed25519 signer key.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "TrustedSigner".
 */
export interface TrustedSigner {
/**
 * Plan approval only: environments this signer may approve for.
 */
environments?: string[]
/**
 * Plan approval only: approver groups it counts toward.
 */
groups?: string[]
/**
 * Who holds the key. Empty only for model evaluation signers.
 */
identity?: string
/**
 * `sha256:<hex>` of the public key.
 */
key_id: string
/**
 * Unix milliseconds. Absent: validity is not recorded (#812).
 */
not_after?: number
/**
 * Unix milliseconds. Absent: validity is not recorded (#812).
 */
not_before?: number
/**
 * Plan approval only: approval policy providers it may sign for.
 */
providers?: string[]
/**
 * Standard base64 of the 32-byte Ed25519 public key.
 */
public_key: string
}
/**
 * The result of one step of a remote apply (#1076): the same facts an
 * embedded apply prints and records. Readers ignore fields they do not know.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ApplyStepResult".
 */
export interface ApplyStepResult {
action: string
/**
 * The recorded deployment attempt (#1054), when one was recorded.
 */
attempt_id?: string
cause?: DeploymentCause
/**
 * The step's detail, cut to [`STEP_DETAIL_CHARS`].
 */
detail?: string
detail_truncated?: boolean
instance: string
product: string
/**
 * The version running after a restore: the previous version of a step
 * rolled back on failure, or the target of a rollback step.
 */
restored_version?: string
stale_target?: StaleTarget
/**
 * `succeeded`, `blocked`, `failed`, `rolled_back`, or `skipped` for a
 * step a cancel stopped before it ran (#1274).
 */
status: string
to_version: string
}
/**
 * Bounded, redacted structured cause of one failed or rolled-back attempt.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DeploymentCause".
 */
export interface DeploymentCause {
gate?: string
gate_value?: string
kind: DeploymentCauseKind
phase: DeploymentCausePhase
raw?: string
resources?: string[]
summary: string
truncated?: boolean
}
/**
 * The live object that moved since planning, when apply refused the step.
 */
export interface StaleTarget {
kind: string
name: string
}
/**
 * Bounded facts an approver reads before the full step list.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ApprovalBrief".
 */
export interface ApprovalBrief {
actor_chain?: ApprovalBriefActor[]
blast_radius: ApprovalBriefBlast
changes: ApprovalBriefChanges
evidence?: string[]
policy: ApprovalBriefPolicy
proposer: string
}
/**
 * One actor that called on behalf of the proposer, outermost first.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ApprovalBriefActor".
 */
export interface ApprovalBriefActor {
id: string
/**
 * `human` or `agent`.
 */
kind: string
}
/**
 * Environments, instances, criticality, and whether a restore pin exists.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ApprovalBriefBlast".
 */
export interface ApprovalBriefBlast {
criticality?: string
environment: string
instances: string[]
rollback_available: boolean
}
/**
 * Counts of rendered target-change kinds plus flagged risky changes.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ApprovalBriefChanges".
 */
export interface ApprovalBriefChanges {
counts?: {
[k: string]: number
}
risky?: string[]
}
/**
 * What the live approval policy would do without a human, and the agent budget.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ApprovalBriefPolicy".
 */
export interface ApprovalBriefPolicy {
/**
 * `inside`, `over`, or `not_configured`.
 */
budget: string
reason?: string
/**
 * `auto` or `require_human`.
 */
without_human: string
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ApproveRequest".
 */
export interface ApproveRequest {
approval: ApprovalStatementEnvelope
environment: string
expected_generation: number
operation: string
trust_roots: TrustRoots
version: number
}
/**
 * What planning found for one artifact digest in the registry the
 * environment pulls from (the mirror when one is configured).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ArtifactAvailability".
 */
export interface ArtifactAvailability {
digest: string
registry: string
state: ArtifactState
}
/**
 * A stored signed artifact and how close its signer's window is to
 * lapsing, graded with the certificate thresholds (#920). None of these
 * artifacts carries an expiry of its own, so the signer's `not_after` is
 * the only clock. A signer without a recorded window grades `ok`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ArtifactRunway".
 */
export interface ArtifactRunway {
artifact: ArtifactKind
/**
 * Why the artifact could not be read; it then grades `critical`.
 */
error?: string
/**
 * The artifact's file name, never its host path.
 */
file: string
/**
 * Absent for an unsigned backup or an unreadable artifact.
 */
signer_key_id?: string
/**
 * Unix milliseconds: the earliest `not_after` any configured trust
 * root records for the signer. Absent when none records one.
 */
signer_not_after?: number
status: TrustStatus
}
/**
 * Inclusive chain sequences.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "AuditSequences".
 */
export interface AuditSequences {
from: number
to: number
}
/**
 * Authenticated session as returned by `GET /v1/auth/me`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "AuthSession".
 */
export interface AuthSession {
capabilities: string[]
groups?: string[]
kind: string
principal: string
source?: string
user?: string
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "BackupFailure".
 */
export interface BackupFailure {
at_ms: number
error: string
}
/**
 * Backup age as health reports it.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "BackupHealth".
 */
export interface BackupHealth {
age_seconds?: number
max_age_seconds: number
/**
 * `ok`, `stale` (older than the threshold), `missing` (none taken yet)
 * or `unreadable` (the status file cannot be read).
 */
state: string
}
/**
 * One completed backup, as its manifest records it.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "BackupManifest".
 */
export interface BackupManifest {
/**
 * File name inside the backup directory.
 */
file: string
schema: string
sha256: string
size_bytes: number
taken_at_ms: number
/**
 * The tool that took a recorded database-native backup. Absent on
 * backups this module takes, so their manifests are unchanged.
 */
tool?: string
}
/**
 * `GET /v1/backups`: `status.json` plus the newest drill and the drill
 * history.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "BackupStatus".
 */
export interface BackupStatus {
/**
 * The kept restore drills, newest first, at most [`DRILL_HISTORY`]
 * (#818). Never written to `status.json`, so older versions read it.
 */
drills?: DrillEvidence[]
last_drill?: DrillEvidence
last_failure?: BackupFailure
last_success?: BackupManifest
schema: string
}
/**
 * Evidence that one backup restored into a scratch store and opened.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DrillEvidence".
 */
export interface DrillEvidence {
environments: number
file: string
/**
 * `PRAGMA integrity_check` of the restored store.
 */
integrity: string
plans: number
releases: number
restored_at_ms: number
schema: string
sha256: string
}
/**
 * What binding a bundle would do, without writing anything.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "BindPreview".
 */
export interface BindPreview {
/**
 * True when the environment already has this bundle bound (a replay).
 */
already_bound: boolean
bundle_digest: string
/**
 * True when the bundle carries a key revocation list to install.
 */
carries_revocations: boolean
plan_id: string
release_ids: string[]
scan?: ScanEvidence
}
/**
 * The import scanner's outcome, when one is configured.
 */
export interface ScanEvidence {
exit_code: number
scanned_at_ms: number
scanner: string
stderr_sha256: string
/**
 * SHA-256 of the scanner's standard output and standard error, so the
 * full report can be matched to the scanner's own logs.
 */
stdout_sha256: string
/**
 * The first line of output (standard output, else standard error), at
 * most 200 bytes.
 */
summary: string
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "BranchPin".
 */
export interface BranchPin {
branch_id: string
contract: string
head_revision: string
namespace: string
pin_digest: string
}
/**
 * The cohort of the active canary policy for one release and target
 * channel, and the selector it was configured by.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "CanaryCohort".
 */
export interface CanaryCohort {
environments: string[]
policy_digest: string
selector?: HoldSelector
}
/**
 * Omitted for a cohort configured by environment name.
 */
export interface HoldSelector {
environments: string[]
selector: string
}
/**
 * One designated canary environment: who designated it, when, and the
 * selector that chose it, when one did. Designations written before this
 * provenance existed read back with only the environment.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "CanaryDesignation".
 */
export interface CanaryDesignation {
environment: string
selector?: HoldSelector1
set_at?: number
set_by?: string
}
/**
 * The selector and the environments it resolved to at write time.
 */
export interface HoldSelector1 {
environments: string[]
selector: string
}
/**
 * `POST /v1/canaries`: designate or undesignate canary environments named
 * by `environments`, or every environment `selector` matches now. Exactly
 * one of the two is given.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "CanaryDesignationRequest".
 */
export interface CanaryDesignationRequest {
designated: boolean
environments?: string[]
selector?: string
}
/**
 * The environments a designation request changed, by name.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "CanaryDesignationResult".
 */
export interface CanaryDesignationResult {
designated: boolean
environments: string[]
selector?: HoldSelector2
}
/**
 * The selector record kept on each designation, when one was given.
 */
export interface HoldSelector2 {
environments: string[]
selector: string
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "CertificateEntry".
 */
export interface CertificateEntry {
days_left?: number
error?: string
file: string
/**
 * Unix seconds.
 */
not_after?: number
purpose: string
/**
 * SHA-256 of the certificate's DER, as `openssl x509 -fingerprint
 * -sha256` prints it: uppercase hex pairs joined by colons (#809).
 */
sha256_fingerprint?: string
source: TrustSource
/**
 * Status ordering: `ok` < `warning` < `critical` < `expired`.
 */
status: ("ok" | "warning" | "critical" | "expired")
subject?: string
}
/**
 * What `status` shows of an instance's workload certificate.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "CertificateStatus".
 */
export interface CertificateStatus {
/**
 * When the certificate expires, in Unix seconds.
 */
expires_at: number
/**
 * In the last sixth of its lifetime, so renewal is late.
 */
near_expiry: boolean
/**
 * Why the last renewal attempt failed, while it is the latest.
 */
renewal_failure?: string
}
/**
 * One durable change. `cursor` is the opaque resume token (monotonic sequence).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ChangeEvent".
 */
export interface ChangeEvent {
cursor: string
environment?: string
kind: ChangeEventKind
occurred_at: number
resource: string
}
/**
 * Bounded page of change events plus the cursor to resume from.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ChangeEventPage".
 */
export interface ChangeEventPage {
events: ChangeEvent[]
next_cursor: string
}
/**
 * Body of `POST /v1/products/{product}/channels/{channel}/admit`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ChannelAdmitRequest".
 */
export interface ChannelAdmitRequest {
environment: string
instance: string
operation: string
reason: string
version: number
}
/**
 * Body of `POST /v1/products/{product}/channels/{channel}/pace`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ChannelConfigureRequest".
 */
export interface ChannelConfigureRequest {
operation: string
/**
 * Duration (`30`, `250ms`, `2m`, `3h`) or `off`. A bare number is seconds.
 */
upgrade_pace: string
version: number
}
/**
 * Body of `POST /v1/products/{product}/channels/{channel}/exposure-grace`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ChannelExposureGraceRequest".
 */
export interface ChannelExposureGraceRequest {
/**
 * Duration (`30`, `250ms`, `2m`, `24h`) or `off`. A bare number is seconds.
 */
grace: string
operation: string
version: number
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ChannelHoldRequest".
 */
export interface ChannelHoldRequest {
operation: string
reason?: (string | null)
version: number
}
/**
 * Identifying fields, current head, and active hold for one channel.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ChannelListEntry".
 */
export interface ChannelListEntry {
/**
 * Exposure grace window declared on this channel, in milliseconds.
 * An environment's own grace takes precedence. Omitted when unset.
 */
exposure_grace_ms?: number
head: string
hold?: DeliveryHold
id: string
name: string
product: string
/**
 * Configured upgrade pace in milliseconds. Omitted means pacing is off.
 * A changed duration applies from the next promotion.
 */
upgrade_pace_ms?: number
}
/**
 * Durable evidence that delivery is paused for a scope.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DeliveryHold".
 */
export interface DeliveryHold {
actor: string
held_at: number
reason: string
selector?: HoldSelector3
}
/**
 * The selector this hold was placed by, when it was. Omitted for a hold
 * placed on the environment by name.
 */
export interface HoldSelector3 {
environments: string[]
selector: string
}
/**
 * One page of [`ChannelListEntry`] values.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ChannelPage".
 */
export interface ChannelPage {
items: ChannelListEntry[]
next_cursor?: string
}
/**
 * Body of `POST /v1/products/{product}/channels/{channel}/policy/pause`
 * and `.../policy/resume`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ChannelPolicyPauseRequest".
 */
export interface ChannelPolicyPauseRequest {
operation: string
version: number
}
/**
 * Evidence the soak must keep true.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ChannelPromotionEvidence".
 */
export interface ChannelPromotionEvidence {
canary?: boolean
evaluation?: boolean
/**
 * Optional maximum currently failing instances during soak. Absent
 * means the rule uses only `failing_max_share`.
 */
failing_max_instances?: number
/**
 * Maximum share of soak time with any replica failing (0.0–1.0).
 */
failing_max_share?: number
health_slo?: boolean
/**
 * Minimum share of soak time with every replica healthy (0.0–1.0).
 */
healthy_min_share?: number
/**
 * When true, exceeding `failing_max_share` or reaching
 * `failing_max_instances` recalls the soaking source release instead of
 * only resetting the soak.
 */
recall_on_failing?: boolean
}
/**
 * Operator-visible soak row for `fleet status`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ChannelPromotionPolicyStatus".
 */
export interface ChannelPromotionPolicyStatus {
instances_without_evidence?: string[]
paused: boolean
policy_id: string
policy_version: number
product: string
reason?: string
source_channel: string
/**
 * `waiting` | `soaking` | `ready` | `reset` | `refused` | `promoted` | `recalled`.
 */
state: string
target_channel: string
}
/**
 * Policy rules, pause actor, and soak progress for `GET /v1/products/{product}/channels/{channel}/policy`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ChannelPromotionPolicyView".
 */
export interface ChannelPromotionPolicyView {
canary?: CanaryCohort1
elapsed_ms?: number
evidence: ChannelPromotionEvidence
failing_share?: number
healthy_share?: number
instances_without_evidence?: string[]
last_reset_at?: number
last_reset_cause?: string
paused: boolean
paused_at?: number
paused_by?: string
policy_id: string
policy_version: number
product: string
promoted_by?: string
promoted_by_kind?: string
reason?: string
soak_duration_ms: number
soaking_release?: string
source_channel: string
/**
 * `waiting` | `soaking` | `ready` | `reset` | `refused` | `promoted` | `recalled`.
 */
state: string
target_channel: string
}
/**
 * The cohort of the active canary policy for one release and target
 * channel, and the selector it was configured by.
 */
export interface CanaryCohort1 {
environments: string[]
policy_digest: string
selector?: HoldSelector
}
/**
 * Body of `PUT /v1/products/{product}/channels/{channel}/policy`: replace the
 * active promotion policy's recall rule. `expected_generation` is the policy
 * version the caller read; another version is refused.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ChannelRecallRuleRequest".
 */
export interface ChannelRecallRuleRequest {
expected_generation: number
/**
 * Optional maximum currently failing instances during soak. Absent
 * means the rule uses only `failing_max_share`.
 */
failing_max_instances?: number
/**
 * Maximum share of soak time with any replica failing (0.0–1.0).
 */
failing_max_share: number
operation: string
/**
 * When true, exceeding `failing_max_share` or reaching
 * `failing_max_instances` recalls the soaking release.
 */
recall_on_failing: boolean
soak_duration_ms: number
version: number
}
/**
 * Body of `POST /v1/products/{product}/channels/{channel}/remove`.
 * `expected_head` (`<product>@<version>`) refuses the removal when another
 * release heads the channel.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ChannelRemoveRequest".
 */
export interface ChannelRemoveRequest {
expected_head?: (string | null)
operation: string
version: number
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "CheckpointDecl".
 */
export interface CheckpointDecl {
class: CheckpointClass
id: string
pre_admission?: (string | null)
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "CheckpointReceipt".
 */
export interface CheckpointReceipt {
checkpoint_id: string
class: CheckpointClass
effect: string
fence_generation: number
plan_id?: string
result: string
}
/**
 * Query of `DELETE /v1/products/{product}/webhooks`: one endpoint by `url`,
 * or every endpoint when omitted.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ClearProductWebhooksQuery".
 */
export interface ClearProductWebhooksQuery {
url?: string
}
/**
 * The last clock reading, as health reports it.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ClockHealth".
 */
export interface ClockHealth {
measured_at_ms?: number
refuse_ms: number
/**
 * Time-source time minus local time, from the last successful reading.
 */
skew_ms?: number
/**
 * `ok`, `warn`, `refuse`, or `unknown` (no successful reading yet, or the
 * last measurement failed).
 */
state: string
warn_ms: number
}
/**
 * Body of `POST /v1/environments/{environment}/close-preview`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ClosePreviewRequest".
 */
export interface ClosePreviewRequest {
operation: string
version: number
}
/**
 * Labels, quota, and limit range of one declared cluster namespace.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ClusterNamespaceSpec".
 */
export interface ClusterNamespaceSpec {
annotations?: {
[k: string]: string
}
labels?: {
[k: string]: string
}
limit_range?: LimitRangeItem[]
/**
 * ResourceQuota `.spec.hard` quantities, for example `cpu` or `pods`.
 */
quota?: {
[k: string]: string
}
}
/**
 * One LimitRange `.spec.limits` entry.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "LimitRangeItem".
 */
export interface LimitRangeItem {
default?: {
[k: string]: string
}
defaultRequest?: {
[k: string]: string
}
max?: {
[k: string]: string
}
min?: {
[k: string]: string
}
type: string
}
/**
 * Inspect/status row: one cluster namespace and the instances in it.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ClusterNamespaceStatus".
 */
export interface ClusterNamespaceStatus {
instances?: string[]
labels?: {
[k: string]: string
}
name: string
quota?: {
[k: string]: string
}
/**
 * `declared`, `applied`, or `pending_delete`.
 */
state: string
}
/**
 * One collected, still-detached envelope for a plan.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "CollectedApproval".
 */
export interface CollectedApproval {
expires_at: number
groups?: string[]
key_id: string
/**
 * When the signer signed it: the statement's `issued_at`, Unix
 * milliseconds (#817).
 */
signed_at?: number
signer_identity: string
}
/**
 * Bounded gate that refused a command. `code` reuses instance-explain checks
 * plus the closed refusal list; `next` names the action and its actor.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "CommandRefusalReason".
 */
export interface CommandRefusalReason {
code: string
next: string
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "CompatibilityEvidence".
 */
export interface CompatibilityEvidence {
evidence_digest: string
status: CompatibilityStatus
version: number
}
/**
 * Observations describe the candidate's constituents and installed dependencies.
 * The environment owner supplies this evidence; it grants no execution authority.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "CompatibilityEvidence2".
 */
export interface CompatibilityEvidence2 {
capabilities: string[]
components: {
[k: string]: ComponentObservation
}
contracts: {
[k: string]: string
}
environment: string
migration: MigrationState
observed_at_ms: number
release_digest: string
schema_version?: (number | null)
version: number
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ComponentObservation".
 */
export interface ComponentObservation {
pin: ComponentPin
provides: {
[k: string]: string
}
requires?: {
[k: string]: string
}
}
/**
 * Public reports contain requirement identifiers, never observed facts or payloads.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "CompatibilityReport".
 */
export interface CompatibilityReport {
failures: CompatibilityFailure[]
release_digest: string
/**
 * Required contracts satisfied by a last-successful deployment (`product@version`).
 */
satisfied_by?: {
[k: string]: string
}
version: number
}
/**
 * Where one product's config comes from in a plan (#1095): the selected
 * preset, the keys it supplies, the keys an override sets, and each override
 * that hides a preset value the candidate release changed.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ConfigPresetView".
 */
export interface ConfigPresetView {
conflicts?: string[]
from_preset?: string[]
overridden?: string[]
preset: string
product: string
}
/**
 * One chunk of a chunked layer or weight, as a staged archive indexes it.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ContentChunk".
 */
export interface ContentChunk {
digest: string
index: number
size_bytes: number
/**
 * Whether the chunk file sits in a staged chunk store. Found by name,
 * not re-hashed; import verifies every chunk.
 */
staged: boolean
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ContentInventory".
 */
export interface ContentInventory {
/**
 * Referenced content this host holds no bytes for, as `<release> <digest>`.
 */
missing: string[]
/**
 * Bytes under the OCI store; absent when no store is configured.
 */
oci_store_bytes?: number
/**
 * Bytes available to this process on the filesystem of the OCI store;
 * absent when no store is configured or it cannot be read.
 */
oci_store_free_bytes?: number
/**
 * Plans waiting to apply (`computed` or `blocked`) and the content each
 * still needs here (#827).
 */
pending_plans?: PendingPlanContent[]
releases: ReleaseContent[]
/**
 * Why staged chunks are not listed when the staging directory could
 * not be read; the rest of the inventory stands without them.
 */
staging_unavailable?: string
/**
 * Bytes under the weight cache; absent when no cache is configured.
 */
weight_cache_bytes?: number
/**
 * The same for the weight cache.
 */
weight_cache_free_bytes?: number
}
/**
 * One plan waiting to apply and the content of its releases this host
 * holds no bytes for.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "PendingPlanContent".
 */
export interface PendingPlanContent {
environment: string
/**
 * As `<release> <digest>`; empty once everything is here. Content of a
 * store that is not configured is not counted.
 */
missing: string[]
plan_id: string
/**
 * The releases its steps apply.
 */
releases: string[]
state: string
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ReleaseContent".
 */
export interface ReleaseContent {
content: ContentItem[]
id: string
product: string
/**
 * `channel <product>/<channel>` heads and `deployed <environment>`.
 */
referenced_by: string[]
version: string
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ContentItem".
 */
export interface ContentItem {
/**
 * Its chunks staged for import, in order (#827); empty when no staged
 * archive carries it chunked.
 */
chunks?: ContentChunk[]
digest: string
/**
 * `layer` or `weights`.
 */
kind: string
size_bytes?: number
/**
 * Whether this host holds a file named for this digest: a layer under
 * any registry path of the OCI store, a weight in the cache. Files are
 * found by name and not re-hashed here; import, apply and fetch verify
 * the bytes. An environment still pulls a layer through its own mirror
 * path. Absent when the store that would hold it is not configured.
 */
stored?: boolean
}
/**
 * `POST /v1/grant-rules`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "CreateGrantRuleRequest".
 */
export interface CreateGrantRuleRequest {
/**
 * The generation the caller listed.
 */
generation: number
/**
 * Why; recorded with the rule and in the audit log.
 */
reason: string
rule: OidcGrantRule
}
/**
 * One claim value and the grants it confers.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "OidcGrantRule".
 */
export interface OidcGrantRule {
/**
 * `read`, `management`, and/or `publish`.
 */
capabilities: string[]
/**
 * When non-empty and the token has no fleet management, promote is
 * confined to these channels. Publish ignores channel bindings.
 */
channels?: string[]
/**
 * When set, management from this rule is confined to one environment.
 */
environment?: (string | null)
/**
 * Principal kind for this rule. Default remains human; `service` is for CI.
 */
kind?: (string | null)
/**
 * Products this rule may publish or promote.
 */
products?: string[]
value: string
}
/**
 * A certificate that lapses before an environment's next maintenance window
 * opens, so a plan waiting for that window would fail at apply time (#778).
 * Advisory: it never blocks the plan or changes its steps.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "CredentialRunway".
 */
export interface CredentialRunway {
/**
 * The certificate's purpose, with its subject when readable.
 */
credential: string
expires_at_ms: number
window_opens_at_ms: number
}
/**
 * An elevation as returned by the management API.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DebugElevation".
 */
export interface DebugElevation {
active_from?: number
/**
 * Approvals collected so far, whether or not they still count.
 */
approvals: DebugElevationApproval[]
/**
 * Requested length, counted from activation.
 */
duration_ms: number
end_reason?: string
ended_at?: number
environment: string
id: string
/**
 * When write access ends, once active.
 */
not_after?: number
reason: string
requested_at: number
/**
 * The human principal that asked; its own approval never counts.
 */
requested_by: string
/**
 * The audit principal of the request.
 */
requester: string
revoked_by?: string
session: string
state: DebugElevationState
}
/**
 * One counted or collected approval.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DebugElevationApproval".
 */
export interface DebugElevationApproval {
approved_at: number
identity: string
key_id: string
}
/**
 * `POST /v1/debug-sessions/{session}/elevations/{elevation}/approvals`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DebugElevationApproveRequest".
 */
export interface DebugElevationApproveRequest {
approval: DebugElevationStatementEnvelope
}
/**
 * A signed approval: a statement, the key that signed it and the
 * signature. Plan approvals use [`ApprovalStatement`]; package migration
 * approvals sign their own statement in the same envelope, under their own
 * schema, purpose and domain ([`SignedApproval`]).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DebugElevationStatementEnvelope".
 */
export interface DebugElevationStatementEnvelope {
key_id: string
schema: string
signature: string
statement: DebugElevationStatement
}
/**
 * What an approver signs: one elevation of one session in one environment.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DebugElevationStatement".
 */
export interface DebugElevationStatement {
elevation: string
environment: string
expires_at: number
issued_at: number
/**
 * Always [`APPROVAL_PURPOSE`].
 */
purpose: string
session: string
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DebugElevationList".
 */
export interface DebugElevationList {
elevations: DebugElevation[]
}
/**
 * `POST /v1/debug-sessions/{session}/elevations`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DebugElevationOpenRequest".
 */
export interface DebugElevationOpenRequest {
/**
 * Write access length from activation. Default 30 minutes; never past
 * the session's bound.
 */
duration_ms?: (number | null)
/**
 * Why write access is needed; recorded and audited.
 */
reason: string
}
/**
 * `POST /v1/debug-sessions/{session}/elevations/{elevation}/revoke`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DebugElevationRevokeRequest".
 */
export interface DebugElevationRevokeRequest {
reason: string
}
/**
 * A debug session as stored and as returned by the management API.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DebugSession".
 */
export interface DebugSession {
close_reason?: string
closed_at?: number
closed_by?: string
environment: string
id: string
instance: string
mode: DebugSessionMode
/**
 * Unix ms after which the session is over, whoever notices first.
 */
not_after: number
opened_at: number
/**
 * The audit principal: subject and every delegating actor.
 */
opened_by: string
reason: string
runtime?: DebugSessionRuntime
state: DebugSessionState
/**
 * The human principal that opened the session.
 */
subject: string
}
/**
 * The runtime holding the session; absent until one picks it up.
 */
export interface DebugSessionRuntime {
attached_at: number
/**
 * When the runtime reported closing the session on its own clock.
 */
closed_at?: number
instance: string
/**
 * Why the runtime last failed to open the terminal stream, such as a
 * TLS terminator that refuses the WebSocket upgrade (#1558).
 */
stream_error?: string
}
/**
 * `POST /v1/debug-sessions/{session}/close`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DebugSessionCloseRequest".
 */
export interface DebugSessionCloseRequest {
reason: string
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DebugSessionList".
 */
export interface DebugSessionList {
sessions: DebugSession[]
}
/**
 * `POST /v1/debug-sessions`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DebugSessionOpenRequest".
 */
export interface DebugSessionOpenRequest {
/**
 * Session length; default and maximum are the environment's
 * `debug_session_max_ms` (four hours unless lower).
 */
duration_ms?: (number | null)
environment: string
instance: string
/**
 * Why the session is needed; recorded and audited.
 */
reason: string
}
/**
 * The runtime instance a session reached, and when it closed it.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DebugSessionRuntime".
 */
export interface DebugSessionRuntime1 {
attached_at: number
/**
 * When the runtime reported closing the session on its own clock.
 */
closed_at?: number
instance: string
/**
 * Why the runtime last failed to open the terminal stream, such as a
 * TLS terminator that refuses the WebSocket upgrade (#1558).
 */
stream_error?: string
}
/**
 * Operator-declared criticality, with who set it and why.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DeclaredCriticality".
 */
export interface DeclaredCriticality {
level: CriticalityLevel
owner: string
reason: string
set_at: number
source: string
}
/**
 * Body of `POST /v1/environments/{environment}/hold/threshold` and
 * `POST /v1/environments/{environment}/hold/threshold/clear`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DeliveryFailureThresholdRequest".
 */
export interface DeliveryFailureThresholdRequest {
count?: (number | null)
environment: string
expected_generation: number
operation: string
version: number
window?: (string | null)
}
/**
 * A named environment freeze with a start and an end, evaluated by the clock.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DeliveryFreeze".
 */
export interface DeliveryFreeze {
actor: string
environment: string
from_ms: number
name: string
reason: string
scheduled_at: number
until_ms: number
}
/**
 * Body of `POST /v1/environments/{environment}/hold/schedule` and
 * `POST /v1/environments/{environment}/hold/cancel`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DeliveryFreezeRequest".
 */
export interface DeliveryFreezeRequest {
environment: string
expected_generation: number
from?: (string | null)
name: string
operation: string
reason?: (string | null)
until?: (string | null)
version: number
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DeliveryHoldRequest".
 */
export interface DeliveryHoldRequest {
environment: string
expected_generation: number
operation: string
reason?: (string | null)
/**
 * Selector this hold is placed by. Hold only: the environment must
 * match it when the server resolves it, and the hold records it with
 * every environment it matched then. A server that predates the field
 * refuses it.
 */
selector?: string
version: number
}
/**
 * Active hold plus set/clear/retry history for one scope.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DeliveryHoldView".
 */
export interface DeliveryHoldView {
audit: HoldAuditEvent[]
/**
 * Active and upcoming environment freezes. Omitted when empty, including
 * on channel hold views.
 */
freezes?: DeliveryFreeze[]
hold?: DeliveryHold
threshold?: FailureThreshold
}
/**
 * One immutable set, clear, or retry transition.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "HoldAuditEvent".
 */
export interface HoldAuditEvent {
action: string
actor: string
at: number
reason: string
selector?: HoldSelector4
}
/**
 * The selector a `set` was placed by. Omitted otherwise.
 */
export interface HoldSelector4 {
environments: string[]
selector: string
}
/**
 * Declared failure threshold. Omitted when unset, including on channel
 * hold views.
 */
export interface FailureThreshold {
actor: string
count: number
environment: string
set_at: number
window_ms: number
}
/**
 * Delivery metrics for one product and channel in one environment.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DeliveryMetrics".
 */
export interface DeliveryMetrics {
/**
 * Install, upgrade and removal attempts that finished. Rollbacks and
 * blocked attempts are not changes.
 */
change_attempts: number
/**
 * `change_failures / change_attempts`; absent without change attempts.
 */
change_failure_rate?: number
/**
 * Change attempts that failed or were rolled back.
 */
change_failures: number
/**
 * The channel the instances subscribe to now; absent for instances no
 * longer subscribed.
 */
channel?: string
/**
 * Change attempts that succeeded.
 */
deployments: number
/**
 * Median time from the release's publication to its successful deployment.
 */
lead_time_ms?: number
/**
 * Age at the end of the period of the oldest of those exposures.
 */
oldest_exposure_age_ms?: number
/**
 * Advisory exposures open at the end of the period on the releases running then.
 */
open_exposures: number
product: string
/**
 * Failures in the period that a later attempt restored.
 */
restores: number
/**
 * Median time from a failure to its restore.
 */
time_to_restore_ms?: number
/**
 * Failures in the period still not restored at its end.
 */
unrestored: number
}
/**
 * Delivery performance of one environment over `[since_ms, until_ms)`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DeliveryReport".
 */
export interface DeliveryReport {
environment: string
/**
 * No attempt was recorded and no instance health was reported in the
 * period. The rows then say nothing about how the environment ran.
 */
missing_data: boolean
/**
 * One row per product and channel, ordered by product then channel.
 */
rows: DeliveryMetrics[]
since_ms: number
until_ms: number
}
/**
 * Query parameters for `GET /v1/environments/{environment}/delivery-report`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DeliveryReportQuery".
 */
export interface DeliveryReportQuery {
/**
 * Inclusive start, Unix milliseconds. Default: 30 days before `until_ms`.
 */
since_ms?: (number | null)
/**
 * Exclusive end, Unix milliseconds. Default: now.
 */
until_ms?: (number | null)
}
/**
 * One durable unmet-required-contract hold.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DependencyHoldView".
 */
export interface DependencyHoldView {
contracts: UnmetContract[]
held_at: number
product: string
release_id: string
}
/**
 * Unmet contract named by a dependency hold.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "UnmetContract".
 */
export interface UnmetContract {
/**
 * Satisfying provider instances when the contract is ambiguous.
 */
candidates?: string[]
contract: string
minimum: string
}
/**
 * One recorded deployment attempt, as stored.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DeploymentAttemptView".
 */
export interface DeploymentAttemptView {
action?: string
cause?: DeploymentCause
created_at: number
detail?: string
from_version?: (string | null)
id: string
instance: string
lease_generation?: string
plan_id?: string
product: string
restore?: DeploymentCause
status: string
to_version: string
}
/**
 * One page of [`DeploymentAttemptView`] values.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DeploymentHistoryPage".
 */
export interface DeploymentHistoryPage {
items: DeploymentAttemptView[]
next_cursor?: string
owner?: OwnerView
}
/**
 * Environment owner contact and notification URLs (#1066).
 */
export interface OwnerView {
/**
 * Display and audit contact. Not an identity.
 */
contact: string
/**
 * Configured notification URLs. Empty means no reachable endpoint.
 */
endpoints?: string[]
reachability?: OwnerReachability
}
/**
 * Whether notifications reach this owner, from recorded deliveries.
 * Present where delivery records are readable: environment inspect and
 * product owner reads on a community host.
 */
export interface OwnerReachability {
endpoints?: EndpointReachability[]
verdict: ReachabilityVerdict
}
/**
 * Delivery health of one notification URL.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EndpointReachability".
 */
export interface EndpointReachability {
/**
 * Failed attempts on this URL's longest-retrying outstanding delivery.
 */
consecutive_failures: number
/**
 * Latest successful delivery to this URL among the recorded ones.
 */
last_success_at?: number
url: string
verdict: ReachabilityVerdict
}
/**
 * Query parameters for `GET /v1/environments/{environment}/history`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DeploymentHistoryQuery".
 */
export interface DeploymentHistoryQuery {
cursor?: (string | null)
limit?: (number | null)
/**
 * Instance name. Unnamed instances equal the product.
 */
product?: (string | null)
}
/**
 * Imported derived criticality. `stale` is computed at read time.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DerivedCriticality".
 */
export interface DerivedCriticality {
age_ms: number
generated_at: number
imported_at: number
level: CriticalityLevel
reason: string
source: string
stale: boolean
}
/**
 * Signed derived criticality from an external evidence source (#866).
 * Wire format: docs/manage-environments.md#derived-criticality-wire-format.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DerivedEnvelope".
 */
export interface DerivedEnvelope {
/**
 * `sha256:` and the lowercase hex SHA-256 of the signer's Ed25519 public key.
 */
key_id: string
/**
 * `tenkai.derived-criticality.v2`.
 */
schema: string
/**
 * Standard padded base64 Ed25519 signature over
 * `TENKAI-DERIVED-CRITICALITY-V2`, one NUL byte, and the statement bytes.
 */
signature: string
/**
 * Standard padded base64 of the statement JSON bytes the producer signed.
 */
statement: string
}
/**
 * Result of importing a signed derived envelope.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "DerivedImportResult".
 */
export interface DerivedImportResult {
applied: number
}
/**
 * Operator-facing policy: automatic signer key ids, human rules, and TTL.
 * Never includes seed bytes or file contents.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EffectiveApprovalPolicy".
 */
export interface EffectiveApprovalPolicy {
auto_signers?: string[]
configured: boolean
/**
 * Longest debug session, in milliseconds; absent from servers before
 * it existed.
 */
debug_session_max_ms?: number
/**
 * Debug sessions an environment allows (ADR 0061 §3).
 */
debug_sessions?: ("forbid" | "read" | "elevate")
digest?: string
mode: string
quorums?: QuorumRule[]
require_human?: string[]
ttl_ms?: number
}
/**
 * N distinct human signers from named groups for one purpose.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "QuorumRule".
 */
export interface QuorumRule {
/**
 * When true, the apply requester's principal cannot count toward N.
 */
exclude_requester?: boolean
groups?: string[]
/**
 * When set, this rule applies only at this criticality or higher (#694).
 * `low`, `medium`, `high`, or `critical`.
 */
min_criticality?: string
n: number
purpose: QuorumPurpose
}
/**
 * Declared, derived, and the higher of the two that still counts.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EffectiveCriticality".
 */
export interface EffectiveCriticality {
declared?: DeclaredCriticality
derived?: DerivedCriticality
effective?: CriticalityLevel
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EligibleApprover".
 */
export interface EligibleApprover {
/**
 * An approval from this key is among `collected`.
 */
collected: boolean
identity: string
key_id: string
}
/**
 * One content entry of an import.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EntryProgress".
 */
export interface EntryProgress {
bytes_done: number
bytes_total: number
digest: string
/**
 * `layer` or `weights`.
 */
kind: string
}
/**
 * A sealed value as the client submits it and the server stores it.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "SealedValue".
 */
export interface SealedValue {
/**
 * Standard base64 of the 12-byte nonce followed by the AES-256-GCM
 * ciphertext and tag of the value under the data key.
 */
ciphertext: string
format_version: number
/**
 * One HPKE wrap of the data key per recipient.
 */
wraps: SealedWrap[]
}
/**
 * The data key wrapped for one recipient key.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "SealedWrap".
 */
export interface SealedWrap {
/**
 * Standard base64 HPKE encapsulated key.
 */
encapsulated_key: string
/**
 * `sha256:<hex>` fingerprint of the recipient's sealing key.
 */
fingerprint: string
/**
 * Standard base64 HPKE ciphertext of the data key.
 */
wrapped_key: string
}
/**
 * Body of every `PUT`/`DELETE` configuration route.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentConfigRequest".
 */
export interface EnvironmentConfigRequest {
change: EnvironmentConfigChange
environment: string
expected_generation: number
operation: string
reason: string
version: number
}
/**
 * One environment constraint, as set by `tenkaictl env constraints set`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentConstraint".
 */
export interface EnvironmentConstraint {
/**
 * `version_pin`, `version_range`, or `require_fact`.
 */
kind: string
/**
 * Product for version constraints; fact key for `require_fact`.
 */
name: string
value: string
}
/**
 * Inspect copy of declared/derived criticality. Lives here so this module
 * does not import the criticality leaf (that cycle breaks `Send` on inspect).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentCriticality".
 */
export interface EnvironmentCriticality {
declared?: EnvironmentDeclaredCriticality
derived?: EnvironmentDerivedCriticality
effective?: string
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentDeclaredCriticality".
 */
export interface EnvironmentDeclaredCriticality {
level: string
owner: string
reason: string
set_at: number
source: string
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentDerivedCriticality".
 */
export interface EnvironmentDerivedCriticality {
age_ms: number
generated_at: number
imported_at: number
level: string
reason: string
source: string
stale: boolean
}
/**
 * Environment dependency graph for status and `env dependencies`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentDependencies".
 */
export interface EnvironmentDependencies {
environment: string
holds: DependencyHoldView[]
products: ProductDependencyView[]
}
/**
 * One subscribed or deployed product in contract plan order.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ProductDependencyView".
 */
export interface ProductDependencyView {
impact: ProductImpact
product: string
requirements: RequirementView[]
state: string
version?: string
}
/**
 * Remaining-dependent protection for remove, upgrade, and rollback of a product.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ProductImpact".
 */
export interface ProductImpact {
remove?: ImpactRefusal
rollback?: ImpactRefusal
upgrade?: ImpactRefusal
}
/**
 * A remaining installed dependent that would be unsatisfied.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ImpactRefusal".
 */
export interface ImpactRefusal {
contract: string
dependent: string
}
/**
 * One required or optional contract on a product.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RequirementView".
 */
export interface RequirementView {
contract: string
minimum: string
optional: boolean
provider: ProviderView
}
/**
 * One environment running a matching release.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentExposure".
 */
export interface EnvironmentExposure {
criticality?: CriticalityLevel
deployed_release: string
environment: string
freshness: Freshness
}
/**
 * Detailed inspect report for one environment (no credentials).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentInspectReport".
 */
export interface EnvironmentInspectReport {
/**
 * The plan approval policy file this environment uses, as configured,
 * when one is set (#820).
 */
approval_policy?: string
/**
 * Declared cluster namespaces and the instances bound to them (#1096).
 */
cluster_namespaces?: ClusterNamespaceStatus[]
/**
 * Effective non-secret config and declared secret names per product (#1019).
 */
config?: EnvironmentProductConfig[]
/**
 * Environment constraints (`version_pin`, `version_range`, `require_fact`).
 */
constraints?: EnvironmentConstraint[]
criticality?: EnvironmentCriticality1
/**
 * Active and upcoming dated change freezes. Omitted when none.
 */
delivery_freezes?: DeliveryFreeze[]
delivery_hold?: DeliveryHold1
description: string
/**
 * Execution ownership note: Tenkai never prints runtime bearer tokens.
 */
execution_note: string
/**
 * Exposure grace window declared on this environment, in milliseconds.
 * Omitted when unset; a subscribed channel may still declare its own.
 */
exposure_grace_ms?: number
facts: {
[k: string]: string
}
id: string
identity_issuer?: IssuerStatus
/**
 * The instances the next issuer rotation step waits for, each with why
 * (ADR 0046 §7). Beside `identity_issuer`, whose shape older clients
 * decode strictly.
 */
identity_issuer_waiting?: string[]
/**
 * Latest failed or rolled back attempt per instance (#1054).
 */
latest_failures?: DeploymentAttemptView[]
/**
 * Most recent plan for this environment by `created_at`, if any.
 */
latest_plan?: (EnvironmentPlanSummary | null)
lease: EnvironmentLeaseInspect
maintenance?: EnvironmentMaintenanceInspect
/**
 * Accepted workshop-module activation receipts for this environment.
 */
module_activations?: ModuleActivationReceipt[]
name: string
/**
 * Observed runtime digest used for workshop-module compatibility admission.
 */
observed_runtime_digest?: string
/**
 * Observed type digest used for workshop-module compatibility admission.
 */
observed_type_digest?: string
/**
 * Non-secret product overlays as `product.key=value`.
 */
overlays?: {
[k: string]: string
}
owner?: OwnerView1
preview?: PreviewInspect
retirement?: EnvironmentRetirement
/**
 * Why sealed values would be lost with every runtime (ADR 0045 §7):
 * no recovery key, or values without a wrap for it.
 */
sealed_recovery_warning?: string
subscriptions: EnvironmentSubscriptionView[]
/**
 * Bounded terminal-outcome identities and outbox delivery state. Event
 * payloads and retry errors are intentionally excluded.
 */
terminal_outcomes?: TerminalOutcomeProjection[]
/**
 * Configured post-deploy webhooks (#820): URL, the name of the variable
 * holding the HMAC secret, and events. The secret itself is never stored
 * or returned. Edits are conditional on `lease.generation`.
 */
webhooks?: WebhookEndpoint[]
}
/**
 * Effective overlay config for one product, with secret names only.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentProductConfig".
 */
export interface EnvironmentProductConfig {
defaults?: {
[k: string]: string
}
digest?: string
/**
 * Environment values (#1186) the subscribed head reads: declared keys
 * that no override sets. Precedence: `overlay`, then these, then
 * `defaults`.
 */
environment?: {
[k: string]: string
}
overlay?: {
[k: string]: string
}
product: string
/**
 * Declared `rotate_after` durations per secret name (#1078).
 */
rotate_after?: {
[k: string]: string
}
/**
 * Declared secret key names. Values are never stored or returned.
 */
secrets?: string[]
}
/**
 * Inspect copy of declared/derived criticality. Lives here so this module
 * does not import the criticality leaf (that cycle breaks `Send` on inspect).
 */
export interface EnvironmentCriticality1 {
declared?: EnvironmentDeclaredCriticality
derived?: EnvironmentDerivedCriticality
effective?: string
}
/**
 * Durable evidence that delivery is paused for a scope.
 */
export interface DeliveryHold1 {
actor: string
held_at: number
reason: string
selector?: HoldSelector3
}
/**
 * The workload identity issuer, its requested generation and its
 * uploaded candidate (ADR 0046 §2), when any is set. Never a key.
 */
export interface IssuerStatus {
/**
 * The uploaded candidate, waiting for an approved step.
 */
candidate?: (IssuerSummary | null)
current?: (IssuerSummary | null)
/**
 * The next issuer an add step recorded, waiting for the issue step.
 */
next?: (IssuerSummary | null)
/**
 * The issuer the last issue step replaced, still trusted until its
 * remove step.
 */
previous?: (IssuerSummary | null)
/**
 * The generation `prepare` asked a candidate for.
 */
requested?: (number | null)
}
/**
 * The issuer as `env inspect` and `status` show it. Never a key. A view:
 * clients ignore fields they do not know (#1172).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "IssuerSummary".
 */
export interface IssuerSummary {
fingerprint: string
generation: number
/**
 * Recipients the key is wrapped for; empty means it is lost.
 */
recipients: string[]
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentPlanSummary".
 */
export interface EnvironmentPlanSummary {
approval?: PlanApprovalView
approval_brief?: ApprovalBrief1
/**
 * Artifact digests checked at planning (#1062); advice, not proof.
 */
artifact_availability?: ArtifactAvailability[]
/**
 * Preset sources and conflicts per product (#1095).
 */
config_presets?: ConfigPresetView[]
created_at: number
/**
 * `sha256:` digest of the versioned executable-plan encoding, the value
 * the plan route returns and approvals bind to. Absent for projections
 * without an executable plan, such as development fixtures.
 */
digest?: string
id: string
state: string
/**
 * Bounded operator-facing lifecycle detail; never contains executable payloads.
 */
status_detail?: string
step_count: number
/**
 * Ordered, bounded summaries of executable steps.
 */
steps?: EnvironmentPlanStepSummary[]
/**
 * True when `step_count` exceeds the number of returned summaries.
 */
steps_truncated?: boolean
}
/**
 * Whether the latest plan was approved by policy or still needs a human.
 */
export interface PlanApprovalView {
policy_provider?: string
reason?: string
/**
 * `policy`, `human`, `development`, or `required`.
 */
source: string
}
/**
 * Bounded facts an approver reads before the full step list.
 */
export interface ApprovalBrief1 {
actor_chain?: ApprovalBriefActor[]
blast_radius: ApprovalBriefBlast
changes: ApprovalBriefChanges
evidence?: string[]
policy: ApprovalBriefPolicy
proposer: string
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentPlanStepSummary".
 */
export interface EnvironmentPlanStepSummary {
action: string
from?: (string | null)
id: string
/**
 * Instance this step applies to. Equals `product` when unnamed.
 */
instance?: string
order: number
product: string
release_id: string
/**
 * Desired-versus-live changes recorded on the step (#1077, #1272).
 */
target_changes?: TargetChange[]
to: string
}
/**
 * Desired-versus-live change for one object, stored on a Plan step (#1077).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "TargetChange".
 */
export interface TargetChange {
/**
 * Count of changed fields. HTTP projections set this so inspect can omit
 * `fields` and still return per-object counts. Planning leaves it absent.
 */
field_count?: number
/**
 * Operator-owned fields that differ. Empty when live already matches.
 */
fields?: TargetFieldChange[]
kind: string
/**
 * Digest of the live object as planning saw it. `absent` when none.
 */
live_digest: string
name: string
}
/**
 * One named field of a [`TargetChange`]. Secret values are never stored.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "TargetFieldChange".
 */
export interface TargetFieldChange {
field: string
from?: string
to?: string
}
/**
 * Operator-facing lease/fence summary. Never includes credentials.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentLeaseInspect".
 */
export interface EnvironmentLeaseInspect {
expires_at_ms?: (number | null)
generation?: (number | null)
/**
 * Whether an active apply/execution lease is held.
 */
held: boolean
/**
 * Lease owner identity (controller id), never a bearer token.
 */
owner?: (string | null)
status: string
}
/**
 * Maintenance windows and their eligibility at inspect time. Absent for
 * projections that do not read Tenkai-owned environment configuration.
 */
export interface EnvironmentMaintenanceInspect {
/**
 * When `invalid`: why the configuration cannot be evaluated.
 */
detail?: string
/**
 * `unrestricted` (no environment windows), `open`, `closed`, or
 * `invalid`. Invalid configuration blocks apply until it is corrected.
 */
eligibility: string
/**
 * When `closed`: next opening of any window, in Unix milliseconds.
 */
next_opens_at_ms?: number
/**
 * When `open`: end of the current window, in Unix milliseconds.
 */
open_until_ms?: number
windows: EnvironmentMaintenanceWindow[]
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentMaintenanceWindow".
 */
export interface EnvironmentMaintenanceWindow {
duration_minutes: number
identity: string
/**
 * Next start of this window strictly after inspect time, in Unix
 * milliseconds; absent when the window cannot be evaluated.
 */
next_opens_at_ms?: number
/**
 * Local wall-clock start in HH:MM form.
 */
start: string
/**
 * IANA timezone of `start`.
 */
timezone: string
/**
 * ISO weekday numbers: Monday is 1 and Sunday is 7.
 */
weekdays: number[]
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ModuleActivationReceipt".
 */
export interface ModuleActivationReceipt {
closure_digest: string
environment: string
module_digest: string
module_id: string
pin_digest: string
product: string
receipt_digest: string
release: string
runtime_digest: string
schema: string
type_digest: string
}
/**
 * Environment owner contact and notification URLs (#1066). Omitted when unset.
 */
export interface OwnerView1 {
/**
 * Display and audit contact. Not an identity.
 */
contact: string
/**
 * Configured notification URLs. Empty means no reachable endpoint.
 */
endpoints?: string[]
reachability?: OwnerReachability
}
/**
 * Present only for preview environments bound to a branch pin.
 */
export interface PreviewInspect {
expires_at: number
pin_digest: string
plan_digest: string
status: string
teardown_at?: number
teardown_reason?: string
}
/**
 * Present after this environment has been retired from operational use.
 */
export interface EnvironmentRetirement {
actor: string
reason: string
retired_at: number
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentSubscriptionView".
 */
export interface EnvironmentSubscriptionView {
applied_overlay?: (string | null)
channel: string
delivery_hold?: DeliveryHold2
deployed?: (string | null)
error?: (string | null)
head: string
health?: (string | null)
/**
 * Instance this subscription names. Equals `product` when unnamed.
 */
instance?: string
overlay_digest?: (string | null)
product: string
/**
 * Present when this instance still runs a recalled release whose
 * removal is not in scope. A warning, not a hold or gate.
 */
recall?: string
spec_drift?: SpecDriftView
state: string
}
/**
 * Durable evidence that delivery is paused for a scope.
 */
export interface DeliveryHold2 {
actor: string
held_at: number
reason: string
selector?: HoldSelector3
}
/**
 * Report-only live-spec comparison (#1028). Omitted when unknown.
 */
export interface SpecDriftView {
objects?: SpecDriftObject[]
/**
 * `unknown`, `current`, or `modified outside Tenkai`.
 */
status: string
}
/**
 * One named object in a spec-drift report.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "SpecDriftObject".
 */
export interface SpecDriftObject {
/**
 * Cheap top-level names: `containers`, `images`, `env`. Never values.
 */
fields?: string[]
kind: string
name: string
/**
 * `unknown`, `current`, or `modified outside Tenkai`.
 */
status: string
}
/**
 * Bounded, authenticated read projection of one Tenkai-owned terminal
 * outcome and its optional-provider delivery state. The projection contains
 * identities and digests only; the original event payload and retry error are
 * never returned to an operator or integration client.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "TerminalOutcomeProjection".
 */
export interface TerminalOutcomeProjection {
attempts: number
binding_digest: string
claim_until?: (number | null)
configuration_digest: string
configuration_id: string
delivered_at?: (number | null)
delivery_lag_ms: number
delivery_state: string
deployment_id: string
environment_id: string
event_id: string
next_attempt_at: number
observed_at: number
plan_digest: string
plan_id: string
product: string
release_digest: string
release_id: string
schema: string
terminal_state: string
}
/**
 * Operator-facing endpoint configuration. The HMAC secret is never stored;
 * `secret_env` names a process environment variable.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "WebhookEndpoint".
 */
export interface WebhookEndpoint {
events?: WebhookEvent[]
/**
 * Captured feedback observations this endpoint also receives; none
 * unless listed (#1102).
 */
feedback?: FeedbackEvent[]
/**
 * Operational events this endpoint also receives; none unless listed.
 */
operational?: OperationalEvent[]
secret_env: string
url: string
}
/**
 * Summary row for fleet listing (no credentials).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentListEntry".
 */
export interface EnvironmentListEntry {
/**
 * The environment or one of its subscribed channels is held.
 */
delivery_held?: boolean
deployed_product_count: number
description: string
id: string
lease_held: boolean
name: string
subscription_count: number
}
/**
 * Query of `GET /v1/environments`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentListQuery".
 */
export interface EnvironmentListQuery {
/**
 * Only environments matching this selector (`key=value`, `key!=value`,
 * `key in (a,b)`). Omitted or blank lists every environment.
 */
selector?: string
}
/**
 * Read-only view of the environment's own maintenance schedule, evaluated
 * with the same rules as apply admission. Product maintenance windows
 * (`tenkaictl product maintenance`) are not included and may further
 * restrict when a plan touching that product can apply.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentMaintenanceInspect".
 */
export interface EnvironmentMaintenanceInspect1 {
/**
 * When `invalid`: why the configuration cannot be evaluated.
 */
detail?: string
/**
 * `unrestricted` (no environment windows), `open`, `closed`, or
 * `invalid`. Invalid configuration blocks apply until it is corrected.
 */
eligibility: string
/**
 * When `closed`: next opening of any window, in Unix milliseconds.
 */
next_opens_at_ms?: number
/**
 * When `open`: end of the current window, in Unix milliseconds.
 */
open_until_ms?: number
windows: EnvironmentMaintenanceWindow[]
}
/**
 * One recipient key an operator or client may pin: an unrevoked
 * runtime's, or the environment's offline recovery key (ADR 0045 §7),
 * which has no runtime.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentRecipient".
 */
export interface EnvironmentRecipient {
capability: string
fingerprint: string
public_key: string
/**
 * The environment's offline recovery key, not a runtime's.
 */
recovery?: boolean
runtime_id: string
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentRecipients".
 */
export interface EnvironmentRecipients {
environment: string
recipients: EnvironmentRecipient[]
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentResult".
 */
export interface EnvironmentResult {
environment: string
status: EnvironmentStatus
}
/**
 * Durable evidence explaining why an environment is no longer operational.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentRetirement".
 */
export interface EnvironmentRetirement1 {
actor: string
reason: string
retired_at: number
}
/**
 * GET `/v1/environments/{environment}/runtime` body.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EnvironmentRuntimeReport".
 */
export interface EnvironmentRuntimeReport {
components: ObservedRuntimeComponent[]
environment: string
/**
 * What the processes that run this environment's steps can serve
 * (model engines). Independent of `supported_executors`.
 */
supported_engines?: ({
engines: string[]
processes: ProcessExecutors[]
state: "known"
} | {
processes?: ProcessExecutors[]
reason: string
state: "unknown"
})
/**
 * What the processes that run this environment's steps can execute
 * (ADR 0057): its runtime's set, or the server replicas' common set.
 */
supported_executors?: ({
executors: string[]
processes: ProcessExecutors[]
state: "known"
} | {
processes?: ProcessExecutors[]
reason: string
state: "unknown"
})
}
/**
 * Observed state of one deployed product on an environment.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ObservedRuntimeComponent".
 */
export interface ObservedRuntimeComponent {
executor_kind: string
health?: string
last_init_job?: ObservedInitJob
model_runtime?: ObservedModelRuntime
product: string
units?: ObservedRuntimeUnit[]
}
/**
 * Last completed one-shot init job for a Docker topology.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ObservedInitJob".
 */
export interface ObservedInitJob {
exit_code?: number
name: string
status: string
}
/**
 * Observed model_runtime identity and accelerator fit facts.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ObservedModelRuntime".
 */
export interface ObservedModelRuntime {
accelerator?: string
variant: string
verified_weight_digest: string
}
/**
 * One running or declared Docker unit.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ObservedRuntimeUnit".
 */
export interface ObservedRuntimeUnit {
health?: string
image_digest: string
name: string
restart_policy: string
running: boolean
}
/**
 * One process's recorded executor and engine sets.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ProcessExecutors".
 */
export interface ProcessExecutors {
/**
 * Last check-in, Unix milliseconds.
 */
checked_in_at: number
/**
 * Configured model engines. Absent when the process recorded none, as
 * a version before engines were part of the set does.
 */
engines?: string[]
/**
 * Installed executor kinds. Absent when the process recorded none, as
 * a version before ADR 0057 does.
 */
executors?: string[]
/**
 * Writer-lease holder, or `<runner>/<instance>` for a runtime.
 */
id: string
kind: ProcessKind
version?: string
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ErrorBody".
 */
export interface ErrorBody {
/**
 * The selector clause that does not parse, on an `invalid_selector`
 * refusal of a malformed clause.
 */
clause?: string
error: string
reason?: CommandRefusalReason
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "EvidenceSigner".
 */
export interface EvidenceSigner {
key_id: string
signature: string
}
/**
 * An export with its events, oldest first.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ExportEntry".
 */
export interface ExportEntry {
audit_range?: AuditSequences1
created_at_ms: number
/**
 * Set exactly for environment-scoped kinds.
 */
environment?: string
events: ExportEvent[]
/**
 * Past `expires_at_ms`, or its artifact already removed (a retention
 * that was later raised or unset does not bring it back): listed, never
 * downloadable.
 */
expired?: boolean
/**
 * When it stops being downloadable, with a retention configured (#818).
 */
expires_at_ms?: number
/**
 * The name the download carries, as the CLI would name the file.
 */
file_name: string
id: string
kind: ExportKind
schema: string
sha256: string
size_bytes: number
}
/**
 * Inclusive chain sequences.
 */
export interface AuditSequences1 {
from: number
to: number
}
/**
 * Who created or downloaded an export, when, and why.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ExportEvent".
 */
export interface ExportEvent {
action: ExportAction
at_ms: number
principal: string
reason: string
}
/**
 * `GET /v1/exports`, newest first.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ExportList".
 */
export interface ExportList {
exports: ExportEntry[]
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ExportRequest".
 */
export interface ExportRequest {
/**
 * Required for `recovery-bundle` and `offline-receipt`, refused otherwise.
 */
environment?: (string | null)
/**
 * With `to_sequence`, an `audit-export` of the chain's existing exports
 * `from_sequence..=to_sequence` (#825) instead of the next entry.
 */
from_sequence?: (number | null)
kind: ExportKind
/**
 * The plan of a `recovery-bundle`.
 */
plan_id?: (string | null)
/**
 * Why the export is made; recorded with the creator.
 */
reason: string
to_sequence?: (number | null)
/**
 * The connectivity upgrade of an `offline-receipt`.
 */
upgrade?: (string | null)
}
/**
 * Body of `POST /v1/environments/{environment}/exposure-grace`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ExposureGraceRequest".
 */
export interface ExposureGraceRequest {
environment: string
expected_generation: number
/**
 * Duration (`30`, `250ms`, `2m`, `24h`) or `off`. A bare number is seconds.
 */
grace: string
operation: string
version: number
}
/**
 * Query parameters for `GET /v1/exposures` and `tenkaictl exposure query`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ExposureQueryRequest".
 */
export interface ExposureQueryRequest {
component?: string
/**
 * Ordered operator-facing criticality. Higher values matter more.
 */
min_criticality?: ("low" | "medium" | "high" | "critical")
range?: string
}
/**
 * Result of an exposure query. Matching is local; it does not contact a network.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ExposureQueryResult".
 */
export interface ExposureQueryResult {
component: string
matches: ReleaseExposure[]
range: string
}
/**
 * One catalog release that contains the queried component.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ReleaseExposure".
 */
export interface ReleaseExposure {
channels: string[]
component: string
component_version: string
criticality?: CriticalityLevel
environments: EnvironmentExposure[]
product: string
product_criticality?: CriticalityLevel
release: string
release_id: string
version: string
}
/**
 * Body of `POST /v1/exposures/waivers/clear`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ExposureWaiverClearRequest".
 */
export interface ExposureWaiverClearRequest {
advisory_id: string
component?: (string | null)
operation: string
product?: (string | null)
reason: string
release_id?: (string | null)
scope: string
version: number
}
/**
 * Waivers returned by `GET /v1/exposures/waivers`, active ones only unless
 * expired ones were requested.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ExposureWaiverList".
 */
export interface ExposureWaiverList {
waivers: ExposureWaiver[]
}
/**
 * Query parameters for `GET /v1/exposures/waivers`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ExposureWaiverListQuery".
 */
export interface ExposureWaiverListQuery {
/**
 * Also return waivers whose expiry has passed but are not yet cleared.
 */
include_expired?: boolean
}
/**
 * Body of `POST /v1/exposures/waivers`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ExposureWaiverRequest".
 */
export interface ExposureWaiverRequest {
advisory_id: string
category: string
component?: (string | null)
/**
 * RFC3339 timestamp or duration (`7d`, `24h`). A bare number is seconds.
 */
expires: string
operation: string
product?: (string | null)
reason: string
release_id?: (string | null)
scope: string
version: number
}
/**
 * Declared count and window that can set an automatic environment hold.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "FailureThreshold".
 */
export interface FailureThreshold1 {
actor: string
count: number
environment: string
set_at: number
window_ms: number
}
/**
 * The workload certificates of one environment, folded for the fleet table.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "FleetCertificateSummary".
 */
export interface FleetCertificateSummary {
/**
 * True when any certificate is in the last sixth of its lifetime.
 */
near_expiry?: boolean
/**
 * The earliest expiry among the reported certificates, in Unix seconds.
 */
nearest_expires_at: number
/**
 * Instances whose latest renewal attempt failed. Omitted when zero.
 */
renewal_failing?: number
}
/**
 * One environment's row in a fleet posture table (no credentials).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "FleetEnvironmentRow".
 */
export interface FleetEnvironmentRow {
/**
 * True while the latest plan waits for a person to approve it: it is
 * still to run and its approval source is `required`. Omitted when false.
 */
awaiting_approval?: boolean
certificates?: FleetCertificateSummary1
/**
 * Effective environment criticality when set (#694).
 */
criticality?: string
description: string
/**
 * Instances whose live spec was modified outside Tenkai (#1028), as
 * `status` reports them. Omitted when zero.
 */
drifted_instances?: number
/**
 * `ok` | `unknown` | `error` | `n/a` (no subscriptions).
 */
health_summary: string
id: string
/**
 * Latest plan state when a plan exists, as `inspect_environment`
 * reports it (#1372).
 */
latest_plan_state?: (string | null)
lease_held: boolean
name: string
/**
 * Open (release, advisory) matches on this environment (#900).
 */
open_exposures?: OpenEnvironmentExposure[]
/**
 * Environment owner contact when set (#1066).
 */
owner?: string
/**
 * Aggregate posture: `empty` | `unhealthy` | `behind` | `current`.
 */
posture: string
/**
 * Subscribed products with a deployment that is not the channel head.
 */
products_behind: number
/**
 * Subscribed products whose deployed version matches channel head.
 */
products_current: number
/**
 * Subscribed products with no deployed version.
 */
products_missing: number
/**
 * The environment's runtime instances and their recorded executors
 * and engines (ADR 0057). Empty when no runtime runs it.
 */
runtimes?: ProcessExecutors[]
subscription_count: number
/**
 * True when any subscription has health `unknown` or a non-empty error.
 */
unhealthy: boolean
/**
 * True when the environment has neither an owner nor a webhook endpoint
 * of its own. Product endpoints are not counted. Omitted when false.
 */
unrouted?: boolean
}
/**
 * The workload certificates of one environment, folded for the fleet table.
 */
export interface FleetCertificateSummary1 {
/**
 * True when any certificate is in the last sixth of its lifetime.
 */
near_expiry?: boolean
/**
 * The earliest expiry among the reported certificates, in Unix seconds.
 */
nearest_expires_at: number
/**
 * Instances whose latest renewal attempt failed. Omitted when zero.
 */
renewal_failing?: number
}
/**
 * One open deployed exposure, with age, on a fleet row (#900).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "OpenEnvironmentExposure".
 */
export interface OpenEnvironmentExposure {
advisory_id: string
age_ms: number
first_seen_at: number
/**
 * First-seen plus the environment's (or its channel's) exposure grace.
 * Omitted when no grace applies.
 */
grace_ends_at?: number
/**
 * True while `grace_ends_at` is in the future.
 */
in_grace?: boolean
/**
 * True when `age_ms` exceeds `exposure.max_age_ms.<severity>` on the environment.
 */
overdue?: boolean
release: string
severity: string
}
/**
 * Fleet-wide delivery posture (no credentials).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "FleetStatusReport".
 */
export interface FleetStatusReport {
environment_count: number
environments: FleetEnvironmentRow[]
environments_behind: number
environments_current: number
environments_empty: number
environments_unhealthy: number
/**
 * Active channel promotion policies and soak state (#899).
 */
promotion_policies?: ChannelPromotionPolicyStatus[]
/**
 * Server replicas that checked in recently and their installed
 * executors and engines (ADR 0057). Empty on a single-replica server.
 */
replicas?: ProcessExecutors[]
/**
 * The server's own version, which runners and consoles compare
 * against (#761).
 */
server_version?: string
}
/**
 * `GET /v1/grant-rules`: the stored rules and their generation.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "GrantRuleList".
 */
export interface GrantRuleList {
/**
 * Pass it back with a change; a change against another generation is
 * refused.
 */
generation: number
rules: GrantRuleView[]
/**
 * Stored rows this release cannot read (#850), for example written by
 * a newer release. No replica of this release applies them; remove one
 * by its `value`.
 */
unreadable?: UnreadableGrantRule[]
}
/**
 * A stored rule: the rule as the configuration file would hold it, and who
 * created it, when and why.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "GrantRuleView".
 */
export interface GrantRuleView {
/**
 * Whether replicas of this release apply the rule: false when the
 * configuration file declares its claim value or the rule fails this
 * release's checks (#850).
 */
applied?: boolean
created_at_ms: number
/**
 * The principal, or the management token's use, that created it.
 */
created_by: string
/**
 * The configuration file declares this claim value, so the stored
 * rule is ignored.
 */
declared_by_config: boolean
/**
 * Why the rule is not applied.
 */
not_applied_reason?: string
reason: string
rule: OidcGrantRule
}
/**
 * A stored row this release cannot read; it is never applied.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "UnreadableGrantRule".
 */
export interface UnreadableGrantRule {
/**
 * Why it cannot be read.
 */
reason: string
/**
 * The claim value the row is stored under.
 */
value: string
}
/**
 * Who may approve for one group of the plan's rule (#817): identities and
 * key ids from the plan-approval trust roots, never key material.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "GroupApprovers".
 */
export interface GroupApprovers {
approvers: EligibleApprover[]
/**
 * The rule's group; absent when the rule names none, so any trusted
 * signer counts.
 */
group?: string
}
/**
 * One named check inside a probe's structured stdout.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "HealthCheck".
 */
export interface HealthCheck {
message?: string
name: string
state: HealthCheckState
}
/**
 * A selector and every environment it resolved to when the hold was set.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "HoldSelector".
 */
export interface HoldSelector5 {
environments: string[]
selector: string
}
/**
 * `GET /v1/imports/{id}` and the job file.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ImportJob".
 */
export interface ImportJob {
actor: string
/**
 * `sha256:<hex>` of the archive bytes this job read (#830), from the
 * job's archive file; never in the job file. Absent before the archive
 * was read, and on jobs from earlier versions.
 */
archive_digest?: string
bundle: string
dry_run: boolean
environment: string
finished_at_ms?: number
id: string
preview?: BindPreview1
/**
 * Per content entry (layer or weight) the bytes stored so far and the
 * total (#821), from the job's progress file; never in the job file.
 */
progress?: EntryProgress[]
/**
 * The exact refusal, for example a missing layer digest or an expired interval.
 */
refusal?: string
schema: string
started_at_ms: number
state: ImportState
upgrade: string
}
/**
 * What binding a bundle would do, without writing anything.
 */
export interface BindPreview1 {
/**
 * True when the environment already has this bundle bound (a replay).
 */
already_bound: boolean
bundle_digest: string
/**
 * True when the bundle carries a key revocation list to install.
 */
carries_revocations: boolean
plan_id: string
release_ids: string[]
scan?: ScanEvidence
}
/**
 * `GET /v1/imports`: this host's import jobs, newest first.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ImportJobList".
 */
export interface ImportJobList {
jobs: ImportJob[]
}
/**
 * Body of `POST /v1/imports`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ImportRequest".
 */
export interface ImportRequest {
/**
 * File name inside the staging directory.
 */
bundle: string
dry_run?: boolean
environment: string
operation: string
/**
 * The isolated upgrade the bundle binds to.
 */
upgrade: string
version: number
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "InstalledRevocations".
 */
export interface InstalledRevocations {
error?: string
file: string
/**
 * When the installed file was last written, Unix milliseconds: an
 * install or bundle import replaces it, and the process applies it at
 * start (#811).
 */
installed_at?: number
/**
 * When the authority signed the list, Unix milliseconds (#811).
 */
issued_at?: number
revoked_keys: number
sequence?: number
signer_key_id?: string
}
/**
 * Why one check currently blocks the next change.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "InstanceExplainBlocker".
 */
export interface InstanceExplainBlocker {
/**
 * Stable check name in admission order.
 */
check: string
evidence: string
/**
 * Operator action that lifts this check.
 */
unblock: string
}
/**
 * Read-only explain view for one instance.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "InstanceExplainReport".
 */
export interface InstanceExplainReport {
blockers: InstanceExplainBlocker[]
environment: string
instance: string
next_change?: InstanceNextChange
}
/**
 * What the next change would be if nothing blocked it.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "InstanceNextChange".
 */
export interface InstanceNextChange {
/**
 * `install`, `upgrade`, `downgrade`, `restart`, or `current`.
 */
action: string
deployed?: string
head: string
}
/**
 * The issuer state of an environment for inspection. A view: clients
 * ignore fields they do not know (#1172).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "IssuerStatus".
 */
export interface IssuerStatus1 {
/**
 * The uploaded candidate, waiting for an approved step.
 */
candidate?: (IssuerSummary | null)
current?: (IssuerSummary | null)
/**
 * The next issuer an add step recorded, waiting for the issue step.
 */
next?: (IssuerSummary | null)
/**
 * The issuer the last issue step replaced, still trusted until its
 * remove step.
 */
previous?: (IssuerSummary | null)
/**
 * The generation `prepare` asked a candidate for.
 */
requested?: (number | null)
}
/**
 * One recorded label change, as the history read returns it.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "LabelChange".
 */
export interface LabelChange {
action: LabelAction
actor: string
at: number
/**
 * Unique id of this change; replays of it record nothing new.
 */
id: string
key: string
reason?: string
/**
 * Order among this subject's label changes, from 1. Two writers that
 * race on one subject can share a sequence; both changes are kept.
 */
sequence: number
/**
 * The value set. Omitted on `clear`.
 */
value?: string
}
/**
 * One label on a read: the value, and who set it and when. Labels set
 * before provenance was recorded read back without `set_by` and `set_at`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "LabelView".
 */
export interface LabelView {
set_at?: number
set_by?: string
value: string
}
/**
 * A live workload an adapter sees in an environment, whether or not a
 * recorded instance owns it (#1082).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "LiveWorkload".
 */
export interface LiveWorkload {
/**
 * Adapter spelling: `helm`, `kubernetes`, or `host`.
 */
kind: string
name: string
}
/**
 * Versioned result shared by catalog lifecycle routes. A client ignores
 * fields it does not know, so a newer server can add one (#1172);
 * requests stay strict.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ManagementLifecycleResult".
 */
export interface ManagementLifecycleResult {
cancel?: ApplyCancelResult1
digest?: string
message: string
operation: string
/**
 * `<product>@<version>` the channel headed before this promotion (#1173).
 * Omitted when the channel had no head or already named the promoted
 * release.
 */
replaced_head?: string
resource?: string
/**
 * One entry per step of an applied plan (#1076). Returned only to a
 * client that asks with `?steps=true`: older clients refuse unknown
 * fields here, so the default response stays as it was.
 */
steps?: ApplyStepResult[]
version: number
}
/**
 * Typed outcome of `POST /v1/environments/{environment}/apply/cancel`.
 */
export interface ApplyCancelResult1 {
/**
 * True when this cancel set the environment hold.
 */
hold_set: boolean
/**
 * Generation of the live apply lease, read from the lease, never the
 * caller's `expected_generation`. A cancel with no live apply is refused
 * rather than answered with this result.
 */
live_generation: number
outcome: ApplyCancelMatch
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "MigrationApprovalStatement".
 */
export interface MigrationApprovalStatement {
environment: string
expires_at: number
identity_digest: string
issued_at: number
purpose: string
}
/**
 * A signed approval: a statement, the key that signed it and the
 * signature. Plan approvals use [`ApprovalStatement`]; package migration
 * approvals sign their own statement in the same envelope, under their own
 * schema, purpose and domain ([`SignedApproval`]).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "MigrationApprovalStatementEnvelope".
 */
export interface MigrationApprovalStatementEnvelope {
key_id: string
schema: string
signature: string
statement: MigrationApprovalStatement
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "MigrationDeclaration".
 */
export interface MigrationDeclaration {
checkpoints: CheckpointDecl[]
compatibility: CompatibilityEvidence
profile: string
source: PackagePin
target: PackagePin
version: number
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "PackagePin".
 */
export interface PackagePin {
digest: string
product: string
version: string
}
/**
 * Identifying fields and current state for one stored package migration.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "MigrationListEntry".
 */
export interface MigrationListEntry {
environment: string
id: string
name: string
status: MigrationStatus
}
/**
 * One page of [`MigrationListEntry`] values.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "MigrationPage".
 */
export interface MigrationPage {
items: MigrationListEntry[]
next_cursor?: string
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "MigrationRecord".
 */
export interface MigrationRecord {
approval_digest: string
backup_receipt_digest?: string
declaration: MigrationDeclaration
environment: string
fence_generation: number
identity_digest: string
name: string
partition?: string
pending_plan_id?: string
pending_rollback_plan_id?: string
receipts: CheckpointReceipt[]
status: MigrationStatus
}
/**
 * Signed evaluation result pushed to Tenkai for the same identity.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ModelEvaluationEvidence".
 */
export interface ModelEvaluationEvidence {
eval_run_id: string
eval_suite_id: string
expires_at: number
identity: ModelReleaseIdentity
observed_at: number
outcome: EvaluationOutcome
schema: string
signer: EvidenceSigner
}
/**
 * Shared model identity for both evidence directions.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ModelReleaseIdentity".
 */
export interface ModelReleaseIdentity {
artifact_digest: string
endpoint: string
model: string
profile_version: string
provider: string
}
/**
 * Unauthenticated `GET /v1/auth/oidc` body: what a browser needs to start
 * Authorization Code + PKCE. Public values only.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "OidcClientDiscovery".
 */
export interface OidcClientDiscovery {
audience: string
client_id: string
display_name?: string
issuer: string
scopes: string[]
}
/**
 * Owner verdict plus one row per notification endpoint.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "OwnerReachability".
 */
export interface OwnerReachability1 {
endpoints?: EndpointReachability[]
verdict: ReachabilityVerdict
}
/**
 * Contact and notification URLs as inspect, status, and history show them.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "OwnerView".
 */
export interface OwnerView2 {
/**
 * Display and audit contact. Not an identity.
 */
contact: string
/**
 * Configured notification URLs. Empty means no reachable endpoint.
 */
endpoints?: string[]
reachability?: OwnerReachability
}
/**
 * One immutable early-admission event.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "PaceAdmitAudit".
 */
export interface PaceAdmitAudit {
action: string
actor: string
at: number
reason: string
}
/**
 * Where one subscribed instance stands in the pace.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "PaceInstanceProgress".
 */
export interface PaceInstanceProgress {
early_admission?: PaceAdmitAudit1
/**
 * Server time the instance may start, while `waiting` or `paused`:
 * its remaining counted time projected through the maintenance
 * windows. Omitted when the windows cannot be projected.
 */
eligible_at_ms?: number
environment: string
instance: string
/**
 * When the closed maintenance window next opens, while `paused` and known.
 */
next_opens_at_ms?: number
state: PaceInstanceState
}
/**
 * One immutable early-admission event.
 */
export interface PaceAdmitAudit1 {
action: string
actor: string
at: number
reason: string
}
/**
 * Upgrade pacing on a channel's current head (#1276). Only upgrades wait;
 * rollbacks, recall removals, installs, and restarts are never paced.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "PaceProgress".
 */
export interface PaceProgress {
/**
 * Counted maintenance-window time over which all instances start.
 */
duration_ms: number
instances: PaceInstanceProgress[]
promoted_at_ms: number
/**
 * Release id of the channel head being paced.
 */
release: string
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "PackageMigrationApplyRequest".
 */
export interface PackageMigrationApplyRequest {
approval: MigrationApprovalStatementEnvelope
backup_receipt_digest?: (string | null)
declaration: MigrationDeclaration
environment: string
expected_generation: number
plan_approvals?: {
[k: string]: ApprovalStatementEnvelope
}
trust_roots: TrustRoots
version: number
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "PackageMigrationMutateRequest".
 */
export interface PackageMigrationMutateRequest {
approval: MigrationApprovalStatementEnvelope
expected_generation: number
plan_approvals?: {
[k: string]: ApprovalStatementEnvelope
}
trust_roots: TrustRoots
version: number
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "PackageMigrationPreviewRequest".
 */
export interface PackageMigrationPreviewRequest {
backup_receipt_digest?: (string | null)
declaration: MigrationDeclaration
environment: string
version: number
}
/**
 * The result of a migration route. A client ignores top-level fields it
 * does not know (#1172); the digest-bound record inside stays strict.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "PackageMigrationResult".
 */
export interface PackageMigrationResult {
record: MigrationRecord
version: number
}
/**
 * Query parameters for cursor-paged catalog lists.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "PageQuery".
 */
export interface PageQuery {
cursor?: (string | null)
limit?: (number | null)
}
/**
 * Whether a plan was approved by policy or still needs a human, and why.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "PlanApprovalView".
 */
export interface PlanApprovalView1 {
policy_provider?: string
reason?: string
/**
 * `policy`, `human`, `development`, or `required`.
 */
source: string
}
/**
 * Collected versus missing approvals for one plan and purpose.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "PlanApprovalsView".
 */
export interface PlanApprovalsView {
collected?: CollectedApproval[]
/**
 * Eligible human approvers per group of the rule, from the trust roots
 * this host verifies plan approvals with (#817). Absent when the host
 * has none configured. The rule stays N signers from any listed group.
 */
eligible?: GroupApprovers[]
exclude_requester: boolean
groups?: string[]
missing: number
plan_digest: string
plan_id: string
purpose: string
required: number
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "PlanRequest".
 */
export interface PlanRequest {
environment: string
expected_generation: number
operation: string
/**
 * Admit an upgrade onto an advisory-recalled channel head that strictly
 * lowers blocking exposure (#1068). Presence is the permission; a
 * non-empty reason is required when set.
 */
recalled_upgrade_reason?: string
version: number
}
/**
 * A plan waiting to apply and the first certificate or trust-root signer
 * that would lapse before it can (#811, #812).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "PlanRunway".
 */
export interface PlanRunway {
blocked_by?: CredentialRunway1
environment: string
plan_id: string
/**
 * `computed` or `blocked`.
 */
plan_state: string
/**
 * When the plan can next apply: the environment's next maintenance
 * window, Unix milliseconds. Absent when it may apply now.
 */
window_opens_at_ms?: number
}
/**
 * A certificate that lapses before an environment's next maintenance window
 * opens, so a plan waiting for that window would fail at apply time (#778).
 * Advisory: it never blocks the plan or changes its steps.
 */
export interface CredentialRunway1 {
/**
 * The certificate's purpose, with its subject when readable.
 */
credential: string
expires_at_ms: number
window_opens_at_ms: number
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "PlanRunways".
 */
export interface PlanRunways {
/**
 * Stored signed artifacts graded by their signer's window (#920).
 */
artifacts?: ArtifactRunway[]
plans: PlanRunway[]
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "PreviewInspect".
 */
export interface PreviewInspect1 {
expires_at: number
pin_digest: string
plan_digest: string
status: string
teardown_at?: number
teardown_reason?: string
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "PromoteRequest".
 */
export interface PromoteRequest {
/**
 * `<product>@<version>` the channel must head for the promotion to
 * replace it (#1158). An empty channel, or one already heading `spec`,
 * is promoted either way. A server that predates the field refuses it.
 */
expected_head?: string
operation: string
spec: string
version: number
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "Provenance".
 */
export interface Provenance {
builder: string
built_at_unix_ms: number
materials?: {
[k: string]: string
}
revision: string
source_uri: string
}
/**
 * Body of `POST /v1/environments/preview`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ProvisionPreviewRequest".
 */
export interface ProvisionPreviewRequest {
description?: string
environment: string
/**
 * RFC 3339 expiry. Teardown never deletes a non-preview environment.
 */
expires_at: string
operation: string
pin: BranchPin
reason: string
version: number
}
/**
 * One file or directory from the release workdir, relative to the manifest.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "PublishInputEntry".
 */
export interface PublishInputEntry {
/**
 * Standard base64 file bytes. Empty for directories.
 */
content?: string
kind: PublishInputKind
/**
 * Unix mode bits the artifact digest binds (`mode & 0o7777`).
 */
mode: number
path: string
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "PublishRequest".
 */
export interface PublishRequest {
/**
 * Declared deploy inputs next to the manifest, with modes the signature binds.
 */
inputs?: PublishInputEntry[]
manifest: string
operation: string
signature: SignatureEnvelope
trust_roots: TrustRoots
version: number
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "SignatureEnvelope".
 */
export interface SignatureEnvelope {
key_id: string
schema: string
signature: string
statement: ReleaseStatement
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ReleaseStatement".
 */
export interface ReleaseStatement {
artifact_digest: string
manifest_digest: string
provenance: Provenance
}
/**
 * Removal of a recalled release from one environment: `done` of `total`
 * instances have moved off it. `total` counts the instances holding it when
 * it was recalled plus any still holding it now; recalls recorded without
 * that snapshot count only the current holders.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RecallEnvironmentRemoval".
 */
export interface RecallEnvironmentRemoval {
done: number
environment: string
total: number
}
/**
 * An environment still running a recalled release whose removal is not in
 * scope. A warning, not a hold or gate.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RecallOutOfScopeHolder".
 */
export interface RecallOutOfScopeHolder {
environment: string
status: string
}
/**
 * Body of `POST /v1/products/{product}/recall-range/close`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RecallRangeCloseRequest".
 */
export interface RecallRangeCloseRequest {
before: string
from: string
operation: string
product: string
version: number
}
/**
 * Body of `POST /v1/products/{product}/recall-range/exclude/remove`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RecallRangeExcludeRemoveRequest".
 */
export interface RecallRangeExcludeRemoveRequest {
excluded_version: string
from: string
operation: string
product: string
reason: string
version: number
}
/**
 * Body of `POST /v1/products/{product}/recall-range/exclude`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RecallRangeExcludeRequest".
 */
export interface RecallRangeExcludeRequest {
excluded_version: string
from: string
operation: string
product: string
reason: string
version: number
}
/**
 * One version subtracted from a recorded recall range at lookup time.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RecallRangeExclusionView".
 */
export interface RecallRangeExclusionView {
actor: string
reason: string
recorded_at: number
version: string
}
/**
 * Recorded recall ranges for one product.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RecallRangePage".
 */
export interface RecallRangePage {
items: RecallRangeView[]
}
/**
 * Operator-visible recall range for `GET /v1/products/{product}/recall-ranges`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RecallRangeView".
 */
export interface RecallRangeView {
actor: string
before?: string
covers_future: boolean
/**
 * Versions subtracted from this range at lookup. Omitted when none,
 * including ranges recorded before exclusions.
 */
exclusions?: RecallRangeExclusionView[]
from: string
product: string
reason: string
recorded_at: number
}
/**
 * Body of `POST /v1/products/{product}/recall-range`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RecallRangeRequest".
 */
export interface RecallRangeRequest {
before?: string
from: string
operation: string
product: string
reason: string
version: number
}
/**
 * One environment instance still holding a recalled release.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RecallRemovalProgress".
 */
export interface RecallRemovalProgress {
deployed: string
environment: string
instance: string
remaining: boolean
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RecallRequest".
 */
export interface RecallRequest {
/**
 * Environments whose already-deployed instances roll off. Omitted covers
 * the fleet. Older servers refuse this field (`deny_unknown_fields`).
 */
environments?: string[]
operation: string
version: number
}
/**
 * Recorded recall of one published release for `GET /v1/releases/{release}/recall`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RecallView".
 */
export interface RecallView {
covers_future: boolean
/**
 * Measured failing instance count when the count threshold fired.
 */
failing_instance_count?: number
failing_instances?: string[]
/**
 * The policy's `failing_max_instances` threshold that the failing
 * instance count reached. Omitted when the recall tripped on share or
 * was not a promotion-policy recall.
 */
failing_max_instances?: number
/**
 * The policy's `failing_max_share` threshold that `failing_share` exceeded.
 */
failing_max_share?: number
/**
 * Share of soak time with any replica failing that tripped the recall.
 */
failing_share?: number
/**
 * Share of soak time with every replica healthy when a promotion policy
 * recalled the release. Omitted for other recalls.
 */
healthy_share?: number
/**
 * Environments that still run the release and are not in the removal
 * scope. Each row's `status` is [`REMOVAL_NOT_IN_SCOPE`].
 */
out_of_scope?: RecallOutOfScopeHolder[]
policy_id?: string
policy_version?: string
principal_kind?: string
range?: string
reason?: string
recalled_at?: number
recalled_by?: string
release: string
/**
 * Per-environment removal counts, sorted by environment. Counts only
 * environments in the removal scope; omitted scope is fleet-wide.
 */
removal_environments?: RecallEnvironmentRemoval[]
removal_progress?: RecallRemovalProgress[]
/**
 * Environments this recall's removal covers. Omitted when fleet-wide,
 * including recalls recorded before scoped removal.
 */
removal_scope?: string[]
/**
 * Later audited writes that appended environments or switched the recall
 * to fleet-wide. Oldest first. Empty when none.
 */
widenings?: RecallWidening[]
}
/**
 * One audited widening of a recall's removal scope.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RecallWidening".
 */
export interface RecallWidening {
/**
 * Environments appended by this write. Empty when the write switched
 * the recall to fleet-wide.
 */
environments?: string[]
fleet_wide: boolean
principal_kind: string
reason: string
widened_at: number
widened_by: string
}
/**
 * Body of `POST /v1/releases/{release}/recall/widen`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RecallWidenRequest".
 */
export interface RecallWidenRequest {
/**
 * Environments to append. Empty when `fleet_wide` is true.
 */
environments?: string[]
/**
 * Switch the recall to fleet-wide. Mutually exclusive with `environments`.
 */
fleet_wide?: boolean
operation: string
reason: string
version: number
}
/**
 * A wrap a runtime made for an approved recipient (ADR 0045 §5), for one
 * stored value of an instance, named by its slot and sealed digest.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RecipientWrap".
 */
export interface RecipientWrap {
/**
 * The value's sealed digest when it was re-wrapped.
 */
digest: string
key: string
secret: string
wrap: SealedWrap
}
/**
 * `POST /v1/environments/{environment}/deployments/{product}/reconcile`:
 * record what an operator found deployed after a failed restore or a lost
 * completion, as `env reconcile` does (#1201). Fenced by the generation
 * and refused while an apply lease is held.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ReconcileDeploymentRequest".
 */
export interface ReconcileDeploymentRequest {
/**
 * The version found deployed; omitted clears the recorded deployment
 * after cleanup.
 */
deployed?: string
environment: string
expected_generation: number
operation: string
product: string
version: number
}
/**
 * Body of `POST /v1/environments`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RegisterEnvironmentRequest".
 */
export interface RegisterEnvironmentRequest {
connectivity_class?: (ConnectivityClass | null)
description?: string
environment: string
operation: string
reason: string
version: number
}
/**
 * Body of `PUT`/`DELETE` `/v1/releases/{product}/{version}/labels`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ReleaseLabelRequest".
 */
export interface ReleaseLabelRequest {
key: string
operation: string
reason: string
value?: (string | null)
version: number
}
/**
 * Identifying fields and current digest/version for one published release.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ReleaseListEntry".
 */
export interface ReleaseListEntry {
digest: string
id: string
product: string
version: string
}
/**
 * One page of [`ReleaseListEntry`] values.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ReleasePage".
 */
export interface ReleasePage {
items: ReleaseListEntry[]
next_cursor?: string
}
/**
 * `DELETE /v1/grant-rules`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RemoveGrantRuleRequest".
 */
export interface RemoveGrantRuleRequest {
generation: number
reason: string
/**
 * The claim value of the rule to remove.
 */
value: string
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RetireEnvironmentRequest".
 */
export interface RetireEnvironmentRequest {
operation: string
reason: string
version: number
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RetryFailedTargetRequest".
 */
export interface RetryFailedTargetRequest {
environment: string
expected_generation: number
operation: string
product: string
reason?: (string | null)
version: number
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RollbackRequest".
 */
export interface RollbackRequest {
environment: string
expected_generation: number
operation: string
product: string
recovery_reason?: (string | null)
version: number
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RuntimeCredentialRevoked".
 */
export interface RuntimeCredentialRevoked {
credential_id: string
environment: string
revoked_at: number
/**
 * Sealed values (`<instance> <secret>/<key>`) that no recipient can open
 * once the revoked runtime's wraps are dropped: they must be set again
 * (ADR 0045 §5).
 */
unopenable?: string[]
}
/**
 * A new enrollment. `token` is shown only here.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RuntimeEnrollmentIssued".
 */
export interface RuntimeEnrollmentIssued {
environment: string
expires_at: number
token: string
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RuntimeEnrollmentRequest".
 */
export interface RuntimeEnrollmentRequest {
/**
 * How long the token may be redeemed; default 15 minutes, at most 24 hours.
 */
ttl_seconds?: (number | null)
}
/**
 * Why a runner is revoked; recorded and shown on inspect.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RuntimeRevokeRequest".
 */
export interface RuntimeRevokeRequest {
reason: string
}
/**
 * One runner of the registry: an enrolled credential, or a static token
 * configured on the server. Never carries a secret.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RuntimeRunner".
 */
export interface RuntimeRunner {
attestation?: RuntimeRunnerAttestation
/**
 * How a runner authenticates (#809), from what the server issued it, not
 * from what a request presented.
 */
auth?: ("client_certificate" | "bearer")
created_at?: number
created_by?: string
environment: string
/**
 * `sha256:` digest of the credential or token; what revoke takes.
 */
id: string
/**
 * Instances that presented this runner's credential, most recent first.
 */
instances: RuntimeRunnerInstance[]
revoke_reason?: string
revoked_at?: number
revoked_by?: string
/**
 * HPKE sealing key fingerprint when this runner advertised one (ADR 0045).
 */
sealing_fingerprint?: string
/**
 * `active`, `revoked`, or `static` for a configured token, which only
 * server configuration changes.
 */
state: string
}
/**
 * The latest bound runner attestation and the latest refusal (#675),
 * once the runner was attested or refused.
 */
export interface RuntimeRunnerAttestation {
bound_at?: number
checked_at?: number
/**
 * `sha256:` digest of the latest bound evidence.
 */
evidence_digest?: string
/**
 * `sha256:` fingerprint of the bound runner key.
 */
key_fingerprint?: string
/**
 * The code of the latest refusal since the last binding, for example
 * `fact_mismatch`.
 */
last_refusal?: string
last_refused_at?: number
}
/**
 * What one instance of a runner last did. Activity is recorded at most
 * every 30 seconds per kind, so times can trail by that much.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RuntimeRunnerInstance".
 */
export interface RuntimeRunnerInstance {
/**
 * Holds an unexpired runtime plan lease now.
 */
holds_lease: boolean
instance_id: string
last_heartbeat_at?: number
last_inventory_at?: number
last_work_at?: number
runtime_version?: string
/**
 * The instance's version against this server: `current`, `behind`
 * (one minor release, supported), `unsupported` or `ahead` (#761).
 */
skew?: string
}
/**
 * A runner's attestation state (#675). Digests only, never evidence content.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RuntimeRunnerAttestation".
 */
export interface RuntimeRunnerAttestation1 {
bound_at?: number
checked_at?: number
/**
 * `sha256:` digest of the latest bound evidence.
 */
evidence_digest?: string
/**
 * `sha256:` fingerprint of the bound runner key.
 */
key_fingerprint?: string
/**
 * The code of the latest refusal since the last binding, for example
 * `fact_mismatch`.
 */
last_refusal?: string
last_refused_at?: number
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "RuntimeRunnerList".
 */
export interface RuntimeRunnerList {
runners: RuntimeRunner[]
}
/**
 * What the scanner said about one import.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ScanEvidence".
 */
export interface ScanEvidence1 {
exit_code: number
scanned_at_ms: number
scanner: string
stderr_sha256: string
/**
 * SHA-256 of the scanner's standard output and standard error, so the
 * full report can be matched to the scanner's own logs.
 */
stdout_sha256: string
/**
 * The first line of output (standard output, else standard error), at
 * most 200 bytes.
 */
summary: string
}
/**
 * Ask for a plan that re-wraps every sealed value of the environment for
 * one more recipient key (ADR 0045 §5). The operation is `plan`: the
 * result is a plan that needs signed approval like any other.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "SealedRewrapRequest".
 */
export interface SealedRewrapRequest {
environment: string
expected_generation: number
operation: string
/**
 * `sha256:<hex>` fingerprint of an unrevoked recipient key of the
 * environment.
 */
recipient: string
/**
 * Wraps for `recipient` that `secret recover` made offline with the
 * recovery key (ADR 0045 §7), by instance. The plan's steps carry
 * them; they take effect only once the recipient's runtime runs the
 * approved step and opens each value with them. Omitted when empty,
 * so a plain re-wrap request is unchanged; a server that predates the
 * field refuses it.
 */
recovered?: {
[k: string]: RecipientWrap[]
}
version: number
}
/**
 * One sealed key as `secret list` shows it. Never a value.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "SealedSecretEntry".
 */
export interface SealedSecretEntry {
/**
 * Age from [`set_at`], never from the value (#1078).
 */
age_ms?: number
/**
 * `sha256:` digest of the sealed ciphertext.
 */
digest: string
instance: string
key: string
/**
 * True when `age_ms` is past `rotate_after`. False, and omitted, when
 * the secret has no rotation age.
 */
overdue?: boolean
/**
 * Recipient fingerprints that can open the value.
 */
recipients: string[]
/**
 * Declared `rotate_after` duration (`90d`) when the subscribed release
 * names one.
 */
rotate_after?: string
sealed?: SealedValue1
secret: string
set_at: number
set_by: string
}
/**
 * A sealed value as the client submits it and the server stores it.
 */
export interface SealedValue1 {
/**
 * Standard base64 of the 12-byte nonce followed by the AES-256-GCM
 * ciphertext and tag of the value under the data key.
 */
ciphertext: string
format_version: number
/**
 * One HPKE wrap of the data key per recipient.
 */
wraps: SealedWrap[]
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "SealedSecretList".
 */
export interface SealedSecretList {
environment: string
/**
 * Fingerprint of the environment's offline recovery key (ADR 0045 §7).
 * Absent: losing every runtime loses the environment's sealed values.
 */
recovery_key?: string
secrets: SealedSecretEntry[]
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "ServiceStatus".
 */
export interface ServiceStatus {
backup?: BackupHealth1
capabilities: string[]
clock?: ClockHealth1
/**
 * API contract ids this server serves, for client compatibility checks.
 */
contracts: string[]
/**
 * Whether a first administrator is configured: a `[grants]` rule that gives
 * fleet management (#631). Without one, only the management token can
 * administer the server. Reported unauthenticated on `/healthz` (#815), so
 * it is one coarse status and never names a rule or an identity.
 */
first_administrator?: ("configured" | "missing")
profile: string
/**
 * Writer-lease holders of peer replicas whose installed executors
 * differ from this one's (ADR 0057). Plans are refused for executors
 * a peer lacks. Absent when all match; it never fails readiness.
 */
replica_executors_differ?: string[]
status: string
/**
 * How many stored grant rules this replica withholds (#850): rows it
 * cannot read or rules that fail its checks, for example written by a
 * newer release. Never names a rule; `GET /v1/grant-rules` lists them.
 * Absent when none; it never fails readiness.
 */
stored_grant_rules_withheld?: number
/**
 * Status ordering: `ok` < `warning` < `critical` < `expired`.
 */
trust?: ("ok" | "warning" | "critical" | "expired")
/**
 * This server's version (#761).
 */
version?: string
}
/**
 * Backup age as health reports it.
 */
export interface BackupHealth1 {
age_seconds?: number
max_age_seconds: number
/**
 * `ok`, `stale` (older than the threshold), `missing` (none taken yet)
 * or `unreadable` (the status file cannot be read).
 */
state: string
}
/**
 * The last clock reading, as health reports it.
 */
export interface ClockHealth1 {
measured_at_ms?: number
refuse_ms: number
/**
 * Time-source time minus local time, from the last successful reading.
 */
skew_ms?: number
/**
 * `ok`, `warn`, `refuse`, or `unknown` (no successful reading yet, or the
 * last measurement failed).
 */
state: string
warn_ms: number
}
/**
 * Body of `PUT` environment/product criticality.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "SetCriticalityRequest".
 */
export interface SetCriticalityRequest {
level: CriticalityLevel
owner: string
reason: string
}
/**
 * Body of `PUT /v1/products/{product}/owner` and environment `set_owner`.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "SetOwnerRequest".
 */
export interface SetOwnerRequest {
contact: string
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "SigningRoot".
 */
export interface SigningRoot {
/**
 * Why the file could not be read, when it could not.
 */
error?: string
file: string
purpose: string
/**
 * Whether a trust root's format records when each signer is valid.
 */
signer_validity?: ("not_recorded" | "recorded")
signers: TrustedSignerView[]
/**
 * Whether an entry shows material the server loaded and uses, or a file as
 * it is on disk now, which a client that read it at startup adopts only
 * once restarted.
 */
source: ("loaded" | "file")
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "TrustedSignerView".
 */
export interface TrustedSignerView {
identity: string
key_id: string
/**
 * Unix milliseconds. Absent when this signer has no window (#812).
 */
not_after?: number
/**
 * Unix milliseconds. Absent when this signer has no window (#812).
 */
not_before?: number
/**
 * Revoked by the key revocations this process enforces.
 */
revoked: boolean
}
/**
 * Per-instance drift shown on inspect, status, and support bundles.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "SpecDriftView".
 */
export interface SpecDriftView1 {
objects?: SpecDriftObject[]
/**
 * `unknown`, `current`, or `modified outside Tenkai`.
 */
status: string
}
/**
 * One archive in the staging directory.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "StagedBundle".
 */
export interface StagedBundle {
/**
 * `sha256:<hex>` of the archive file (#830); absent when it could not
 * be read.
 */
archive_digest?: string
/**
 * True when a `<stem>.chunks/` store sits beside the archive.
 */
chunked: boolean
/**
 * Present when the file parses as a bundle; signatures are not checked here.
 */
environment?: string
expires_at_ms?: number
file: string
plan_id?: string
size_bytes: number
/**
 * Why the file is not a readable bundle.
 */
unreadable?: string
/**
 * The upgrade this bundle serves (#827), derived from the upgrade
 * records: the one upgrade with this bundle's environment on its plan
 * and its release among the bundle's releases. Absent when none or
 * more than one matches; the bundle itself names no upgrade.
 */
upgrade?: string
}
/**
 * Object whose live digest moved since planning.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "StaleTarget".
 */
export interface StaleTarget1 {
kind: string
name: string
}
/**
 * Plan a start of a stopped instance onto its recorded release (#1067).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "StartRequest".
 */
export interface StartRequest {
environment: string
expected_generation: number
operation: string
product: string
version: number
}
/**
 * Dependency hold carried on a status row (no product; the row already names it).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "StatusDependencyHold".
 */
export interface StatusDependencyHold {
contracts: UnmetContract[]
held_at: number
release_id: string
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "StatusRow".
 */
export interface StatusRow {
certificate?: CertificateStatus1
channel: string
/**
 * Cluster namespace this instance deploys into (#1096). Omitted when it
 * is the environment name and no cluster namespaces are declared.
 */
cluster_namespace?: string
delivery_hold?: DeliveryHold3
dependency_hold?: StatusDependencyHold1
deployed?: (string | null)
error?: (string | null)
head: string
health?: (string | null)
/**
 * Repairing, warning, and failing checks from the latest health
 * observation (#1057, #1273), plus secret rotation warnings. Empty when
 * none were reported or the observation is stale.
 */
health_checks?: HealthCheck[]
/**
 * Unix milliseconds of the latest health observation for the deployed
 * release (#1273), also when it is stale and `health` reads `unknown`.
 * Omitted when health is the apply-time value.
 */
health_observed_at_ms?: number
/**
 * Instance this row describes. Equals `product` when unnamed (ADR 0044 §1).
 */
instance?: string
overlay_stale?: boolean
/**
 * Product owner contact when set (#1066).
 */
owner?: string
product: string
/**
 * Present when this instance still runs a recalled release whose
 * removal is not in scope. A warning, not a hold or gate.
 */
recall?: string
spec_drift?: SpecDriftView2
unmanaged?: LiveWorkload1
}
/**
 * What `status` shows of an instance's workload certificate.
 */
export interface CertificateStatus1 {
/**
 * When the certificate expires, in Unix seconds.
 */
expires_at: number
/**
 * In the last sixth of its lifetime, so renewal is late.
 */
near_expiry: boolean
/**
 * Why the last renewal attempt failed, while it is the latest.
 */
renewal_failure?: string
}
/**
 * Durable evidence that delivery is paused for a scope.
 */
export interface DeliveryHold3 {
actor: string
held_at: number
reason: string
selector?: HoldSelector3
}
/**
 * Dependency hold carried on a status row (no product; the row already names it).
 */
export interface StatusDependencyHold1 {
contracts: UnmetContract[]
held_at: number
release_id: string
}
/**
 * Per-instance drift shown on inspect, status, and support bundles.
 */
export interface SpecDriftView2 {
objects?: SpecDriftObject[]
/**
 * `unknown`, `current`, or `modified outside Tenkai`.
 */
status: string
}
/**
 * A live workload an adapter sees in an environment, whether or not a
 * recorded instance owns it (#1082).
 */
export interface LiveWorkload1 {
/**
 * Adapter spelling: `helm`, `kubernetes`, or `host`.
 */
kind: string
name: string
}
/**
 * Plan a stop of a deployed instance, keeping its subscription (#1067).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "StopRequest".
 */
export interface StopRequest {
environment: string
expected_generation: number
operation: string
product: string
reason: string
version: number
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "SubscribeRequest".
 */
export interface SubscribeRequest {
environment: string
expected_generation: number
/**
 * Named instance; omitted or empty defaults to the product.
 */
instance?: string
operation: string
spec: string
version: number
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "TickReport".
 */
export interface TickReport {
environments: EnvironmentResult[]
}
/**
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "TrustPosture".
 */
export interface TrustPosture {
critical_days: number
revocation_list?: InstalledRevocations
/**
 * Runtime routes refuse a connection without a verified client
 * certificate, enrollment and renewal aside (#809).
 */
runtime_client_cert_required?: boolean
signing: SigningRoot[]
/**
 * Status ordering: `ok` < `warning` < `critical` < `expired`.
 */
status: ("ok" | "warning" | "critical" | "expired")
tls: CertificateEntry[]
warning_days: number
}
/**
 * `DELETE /v1/environments/{environment}/subscriptions/{product}`: remove
 * a product from the environment's desired state; the next approved plan
 * removes what is recorded for it (ADR 0049).
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "UnsubscribeRequest".
 */
export interface UnsubscribeRequest {
environment: string
expected_generation: number
/**
 * The version of the instance's recorded release the caller means to
 * remove. Required while one is recorded; refused when another is.
 */
expected_version?: string
/**
 * Named instance; omitted or empty defaults to the product.
 */
instance?: string
operation: string
product: string
version: number
}
/**
 * One webhook delivery as `GET .../webhooks/deliveries` reports it.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "WebhookDelivery".
 */
export interface WebhookDelivery {
attempts: number
delivered_at?: number
event: string
id: string
/**
 * The last failure, as the worker recorded it.
 */
last_error?: string
next_attempt_at: number
/**
 * Configuration that caused this delivery: the environment, the
 * product, or both when they share the URL. Omitted for host webhooks
 * and for deliveries recorded before sources were kept.
 */
sources?: DeliverySource[]
/**
 * `pending`, `retrying`, `delivered`, or `dropped` (never delivered;
 * `last_error` says why). The environment list also shows
 * one synthetic `unconfigured` row (event `owner.unconfigured`) while
 * the environment owner has no notification endpoint.
 */
state: string
url: string
}
/**
 * One page of webhook deliveries, newest recorded first across every kind
 * and scope read. Follow `next_cursor` until it is omitted.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "WebhookDeliveryPage".
 */
export interface WebhookDeliveryPage {
items: WebhookDelivery[]
next_cursor?: string
}
/**
 * Withdraw a plan that has not started, with the reason its status
 * records (#1606). It names no fencing generation: the plan's state and the
 * environment lease guard it, and a repeat returns the same outcome.
 * 
 * This interface was referenced by `TenkaiHttpV1`'s JSON-Schema
 * via the `definition` "WithdrawRequest".
 */
export interface WithdrawRequest {
environment: string
operation: string
reason: string
version: number
}

// Response decoders: each checks the type of the same name.
export const AdvisoryFeedStatus = /* @__PURE__ */ contract<AdvisoryFeedStatus>(() => ({ "advisory_count": "number", "age_ms": "number", "generated_at": "number", "imported": "boolean", "imported_at": "number", "matches": [MatchedExposure.node(), "[]"] }));
export const ApplyCancelMatch = /* @__PURE__ */ contract<ApplyCancelMatch>(() => (["'matched'", "|", "'stale'"]));
export const ApplyCancelResult = /* @__PURE__ */ contract<ApplyCancelResult>(() => ({ "hold_set": "boolean", "live_generation": "number", "outcome": ApplyCancelMatch.node() }));
export const ApplyStepResult = /* @__PURE__ */ contract<ApplyStepResult>(() => ({ "action": "string", "attempt_id?": "string", "cause?": DeploymentCause.node(), "detail?": "string", "detail_truncated?": "boolean", "instance": "string", "product": "string", "restored_version?": "string", "stale_target?": StaleTarget.node(), "status": "string", "to_version": "string" }));
export const ApprovalBrief = /* @__PURE__ */ contract<ApprovalBrief>(() => ({ "actor_chain?": [ApprovalBriefActor.node(), "[]"], "blast_radius": ApprovalBriefBlast.node(), "changes": ApprovalBriefChanges.node(), "evidence?": ["string", "[]"], "policy": ApprovalBriefPolicy.node(), "proposer": "string" }));
export const ApprovalBriefActor = /* @__PURE__ */ contract<ApprovalBriefActor>(() => ({ "id": "string", "kind": "string" }));
export const ApprovalBriefBlast = /* @__PURE__ */ contract<ApprovalBriefBlast>(() => ({ "criticality?": "string", "environment": "string", "instances": ["string", "[]"], "rollback_available": "boolean" }));
export const ApprovalBriefChanges = /* @__PURE__ */ contract<ApprovalBriefChanges>(() => ({ "counts?": { "[string]": "number" }, "risky?": ["string", "[]"] }));
export const ApprovalBriefPolicy = /* @__PURE__ */ contract<ApprovalBriefPolicy>(() => ({ "budget": "string", "reason?": "string", "without_human": "string" }));
export const ArtifactAvailability = /* @__PURE__ */ contract<ArtifactAvailability>(() => ({ "digest": "string", "registry": "string", "state": ArtifactState.node() }));
export const ArtifactKind = /* @__PURE__ */ contract<ArtifactKind>(() => ([["'revocation_list'", "|", "'backup_manifest'"], "|", "'audit_export'"]));
export const ArtifactRunway = /* @__PURE__ */ contract<ArtifactRunway>(() => ({ "artifact": ArtifactKind.node(), "error?": "string", "file": "string", "signer_key_id?": "string", "signer_not_after?": "number", "status": TrustStatus.node() }));
export const ArtifactState = /* @__PURE__ */ contract<ArtifactState>(() => ([["'available'", "|", "'missing'"], "|", "'unverifiable'"]));
export const AuditSequences = /* @__PURE__ */ contract<AuditSequences>(() => ({ "from": "number", "to": "number" }));
export const AuthSession = /* @__PURE__ */ contract<AuthSession>(() => ({ "capabilities": ["string", "[]"], "groups?": ["string", "[]"], "kind": "string", "principal": "string", "source?": "string", "user?": "string" }));
export const BackupFailure = /* @__PURE__ */ contract<BackupFailure>(() => ({ "at_ms": "number", "error": "string" }));
export const BackupHealth = /* @__PURE__ */ contract<BackupHealth>(() => ({ "age_seconds?": "number", "max_age_seconds": "number", "state": "string" }));
export const BackupManifest = /* @__PURE__ */ contract<BackupManifest>(() => ({ "file": "string", "schema": "string", "sha256": "string", "size_bytes": "number", "taken_at_ms": "number", "tool?": "string" }));
export const BackupStatus = /* @__PURE__ */ contract<BackupStatus>(() => ({ "drills?": [DrillEvidence.node(), "[]"], "last_drill?": DrillEvidence.node(), "last_failure?": BackupFailure.node(), "last_success?": BackupManifest.node(), "schema": "string" }));
export const BindPreview = /* @__PURE__ */ contract<BindPreview>(() => ({ "already_bound": "boolean", "bundle_digest": "string", "carries_revocations": "boolean", "plan_id": "string", "release_ids": ["string", "[]"], "scan?": ScanEvidence.node() }));
export const CanaryCohort = /* @__PURE__ */ contract<CanaryCohort>(() => ({ "environments": ["string", "[]"], "policy_digest": "string", "selector?": HoldSelector.node() }));
export const CanaryDesignation = /* @__PURE__ */ contract<CanaryDesignation>(() => ({ "environment": "string", "selector?": HoldSelector.node(), "set_at?": "number", "set_by?": "string" }));
export const CanaryDesignationResult = /* @__PURE__ */ contract<CanaryDesignationResult>(() => ({ "designated": "boolean", "environments": ["string", "[]"], "selector?": HoldSelector.node() }));
export const CertificateEntry = /* @__PURE__ */ contract<CertificateEntry>(() => ({ "days_left?": "number", "error?": "string", "file": "string", "not_after?": "number", "purpose": "string", "sha256_fingerprint?": "string", "source": TrustSource.node(), "status": TrustStatus.node(), "subject?": "string" }));
export const CertificateStatus = /* @__PURE__ */ contract<CertificateStatus>(() => ({ "expires_at": "number", "near_expiry": "boolean", "renewal_failure?": "string" }));
export const ChangeEvent = /* @__PURE__ */ contract<ChangeEvent>(() => ({ "cursor": "string", "environment?": "string", "kind": ChangeEventKind.node(), "occurred_at": "number", "resource": "string" }));
export const ChangeEventKind = /* @__PURE__ */ contract<ChangeEventKind>(() => ([[[[[[[[[[[[[["'plan_created'", "|", "'plan_approved'"], "|", "'plan_applied'"], "|", "'target_failed'"], "|", "'target_held'"], "|", "'target_retried'"], "|", "'hold_set'"], "|", "'hold_released'"], "|", "'release_published'"], "|", "'release_promoted'"], "|", "'release_recalled'"], "|", "'channel_head_removed'"], "|", "'promotion_soak_reset'"], "|", "'compatibility_result_recorded'"], "|", "'trust_threshold_crossed'"]));
export const ChangeEventPage = /* @__PURE__ */ contract<ChangeEventPage>(() => ({ "events": [ChangeEvent.node(), "[]"], "next_cursor": "string" }));
export const ChannelListEntry = /* @__PURE__ */ contract<ChannelListEntry>(() => ({ "exposure_grace_ms?": "number", "head": "string", "hold?": DeliveryHold.node(), "id": "string", "name": "string", "product": "string", "upgrade_pace_ms?": "number" }));
export const ChannelPage = /* @__PURE__ */ contract<ChannelPage>(() => ({ "items": [ChannelListEntry.node(), "[]"], "next_cursor?": "string" }));
export const ChannelPromotionEvidence = /* @__PURE__ */ contract<ChannelPromotionEvidence>(() => ({ "canary?": "boolean", "evaluation?": "boolean", "failing_max_instances?": "number", "failing_max_share?": "number", "health_slo?": "boolean", "healthy_min_share?": "number", "recall_on_failing?": "boolean" }));
export const ChannelPromotionPolicyStatus = /* @__PURE__ */ contract<ChannelPromotionPolicyStatus>(() => ({ "instances_without_evidence?": ["string", "[]"], "paused": "boolean", "policy_id": "string", "policy_version": "number", "product": "string", "reason?": "string", "source_channel": "string", "state": "string", "target_channel": "string" }));
export const ChannelPromotionPolicyView = /* @__PURE__ */ contract<ChannelPromotionPolicyView>(() => ({ "canary?": CanaryCohort.node(), "elapsed_ms?": "number", "evidence": ChannelPromotionEvidence.node(), "failing_share?": "number", "healthy_share?": "number", "instances_without_evidence?": ["string", "[]"], "last_reset_at?": "number", "last_reset_cause?": "string", "paused": "boolean", "paused_at?": "number", "paused_by?": "string", "policy_id": "string", "policy_version": "number", "product": "string", "promoted_by?": "string", "promoted_by_kind?": "string", "reason?": "string", "soak_duration_ms": "number", "soaking_release?": "string", "source_channel": "string", "state": "string", "target_channel": "string" }));
export const CheckpointClass = /* @__PURE__ */ contract<CheckpointClass>(() => ([["'reversible'", "|", "'compensating'"], "|", "'irreversible'"]));
export const CheckpointDecl = /* @__PURE__ */ contract<CheckpointDecl>(() => ({ "class": CheckpointClass.node(), "id": "string", "pre_admission?": ["string", "|", "null"] }));
export const CheckpointReceipt = /* @__PURE__ */ contract<CheckpointReceipt>(() => ({ "checkpoint_id": "string", "class": CheckpointClass.node(), "effect": "string", "fence_generation": "number", "plan_id?": "string", "result": "string" }));
export const ClockHealth = /* @__PURE__ */ contract<ClockHealth>(() => ({ "measured_at_ms?": "number", "refuse_ms": "number", "skew_ms?": "number", "state": "string", "warn_ms": "number" }));
export const ClusterNamespaceStatus = /* @__PURE__ */ contract<ClusterNamespaceStatus>(() => ({ "instances?": ["string", "[]"], "labels?": { "[string]": "string" }, "name": "string", "quota?": { "[string]": "string" }, "state": "string" }));
export const CollectedApproval = /* @__PURE__ */ contract<CollectedApproval>(() => ({ "expires_at": "number", "groups?": ["string", "[]"], "key_id": "string", "signed_at?": "number", "signer_identity": "string" }));
export const CompatibilityEvidence = /* @__PURE__ */ contract<CompatibilityEvidence>(() => ({ "evidence_digest": "string", "status": CompatibilityStatus.node(), "version": "number" }));
export const CompatibilityFailure = /* @__PURE__ */ contract<CompatibilityFailure>(() => ([[[[[[[[[[[[[[[[{ "reason": "'missing_evidence'" }, "|", { "reason": "'invalid_evidence'" }], "|", { "reason": "'ambiguous_evidence'" }], "|", { "reason": "'preflight_unavailable'" }], "|", { "component": "string", "reason": "'ambiguous_component'" }], "|", { "reason": "'release_binding'" }], "|", { "reason": "'environment_binding'" }], "|", { "reason": "'stale_evidence'" }], "|", { "component": "string", "reason": "'missing_component'" }], "|", { "component": "string", "reason": "'component_changed'" }], "|", { "capability": "string", "reason": "'missing_capability'" }], "|", { "fact": "string", "reason": "'unsatisfied_fact'" }], "|", { "contract": "string", "reason": "'missing_contract'" }], "|", { "candidates?": ["string", "[]"], "contract": "string", "reason": "'ambiguous_contract'" }], "|", { "contract": "string", "reason": "'incompatible_contract'" }], "|", { "reason": "'unsupported_schema'" }], "|", { "reason": "'migration_state'" }]));
export const CompatibilityReport = /* @__PURE__ */ contract<CompatibilityReport>(() => ({ "failures": [CompatibilityFailure.node(), "[]"], "release_digest": "string", "satisfied_by?": { "[string]": "string" }, "version": "number" }));
export const CompatibilityStatus = /* @__PURE__ */ contract<CompatibilityStatus>(() => (["'compatible'", "|", "'incompatible'"]));
export const ConfigPresetView = /* @__PURE__ */ contract<ConfigPresetView>(() => ({ "conflicts?": ["string", "[]"], "from_preset?": ["string", "[]"], "overridden?": ["string", "[]"], "preset": "string", "product": "string" }));
export const ContentChunk = /* @__PURE__ */ contract<ContentChunk>(() => ({ "digest": "string", "index": "number", "size_bytes": "number", "staged": "boolean" }));
export const ContentInventory = /* @__PURE__ */ contract<ContentInventory>(() => ({ "missing": ["string", "[]"], "oci_store_bytes?": "number", "oci_store_free_bytes?": "number", "pending_plans?": [PendingPlanContent.node(), "[]"], "releases": [ReleaseContent.node(), "[]"], "staging_unavailable?": "string", "weight_cache_bytes?": "number", "weight_cache_free_bytes?": "number" }));
export const ContentItem = /* @__PURE__ */ contract<ContentItem>(() => ({ "chunks?": [ContentChunk.node(), "[]"], "digest": "string", "kind": "string", "size_bytes?": "number", "stored?": "boolean" }));
export const CredentialRunway = /* @__PURE__ */ contract<CredentialRunway>(() => ({ "credential": "string", "expires_at_ms": "number", "window_opens_at_ms": "number" }));
export const CriticalityLevel = /* @__PURE__ */ contract<CriticalityLevel>(() => ([[["'low'", "|", "'medium'"], "|", "'high'"], "|", "'critical'"]));
export const DebugElevation = /* @__PURE__ */ contract<DebugElevation>(() => ({ "active_from?": "number", "approvals": [DebugElevationApproval.node(), "[]"], "duration_ms": "number", "end_reason?": "string", "ended_at?": "number", "environment": "string", "id": "string", "not_after?": "number", "reason": "string", "requested_at": "number", "requested_by": "string", "requester": "string", "revoked_by?": "string", "session": "string", "state": DebugElevationState.node() }));
export const DebugElevationApproval = /* @__PURE__ */ contract<DebugElevationApproval>(() => ({ "approved_at": "number", "identity": "string", "key_id": "string" }));
export const DebugElevationList = /* @__PURE__ */ contract<DebugElevationList>(() => ({ "elevations": [DebugElevation.node(), "[]"] }));
export const DebugElevationState = /* @__PURE__ */ contract<DebugElevationState>(() => ([["'pending'", "|", "'active'"], "|", "'ended'"]));
export const DebugSession = /* @__PURE__ */ contract<DebugSession>(() => ({ "close_reason?": "string", "closed_at?": "number", "closed_by?": "string", "environment": "string", "id": "string", "instance": "string", "mode": DebugSessionMode.node(), "not_after": "number", "opened_at": "number", "opened_by": "string", "reason": "string", "runtime?": DebugSessionRuntime.node(), "state": DebugSessionState.node(), "subject": "string" }));
export const DebugSessionList = /* @__PURE__ */ contract<DebugSessionList>(() => ({ "sessions": [DebugSession.node(), "[]"] }));
export const DebugSessionMode = /* @__PURE__ */ contract<DebugSessionMode>(() => ("'read'"));
export const DebugSessionRuntime = /* @__PURE__ */ contract<DebugSessionRuntime>(() => ({ "attached_at": "number", "closed_at?": "number", "instance": "string", "stream_error?": "string" }));
export const DebugSessionState = /* @__PURE__ */ contract<DebugSessionState>(() => ([["'open'", "|", "'closed'"], "|", "'expired'"]));
export const DebugSessions = /* @__PURE__ */ contract<DebugSessions>(() => ([["'forbid'", "|", "'read'"], "|", "'elevate'"]));
export const DeclaredCriticality = /* @__PURE__ */ contract<DeclaredCriticality>(() => ({ "level": CriticalityLevel.node(), "owner": "string", "reason": "string", "set_at": "number", "source": "string" }));
export const DeliveryFreeze = /* @__PURE__ */ contract<DeliveryFreeze>(() => ({ "actor": "string", "environment": "string", "from_ms": "number", "name": "string", "reason": "string", "scheduled_at": "number", "until_ms": "number" }));
export const DeliveryHold = /* @__PURE__ */ contract<DeliveryHold>(() => ({ "actor": "string", "held_at": "number", "reason": "string", "selector?": HoldSelector.node() }));
export const DeliveryHoldView = /* @__PURE__ */ contract<DeliveryHoldView>(() => ({ "audit": [HoldAuditEvent.node(), "[]"], "freezes?": [DeliveryFreeze.node(), "[]"], "hold?": DeliveryHold.node(), "threshold?": FailureThreshold.node() }));
export const DeliveryMetrics = /* @__PURE__ */ contract<DeliveryMetrics>(() => ({ "change_attempts": "number", "change_failure_rate?": "number", "change_failures": "number", "channel?": "string", "deployments": "number", "lead_time_ms?": "number", "oldest_exposure_age_ms?": "number", "open_exposures": "number", "product": "string", "restores": "number", "time_to_restore_ms?": "number", "unrestored": "number" }));
export const DeliveryReport = /* @__PURE__ */ contract<DeliveryReport>(() => ({ "environment": "string", "missing_data": "boolean", "rows": [DeliveryMetrics.node(), "[]"], "since_ms": "number", "until_ms": "number" }));
export const DeliverySource = /* @__PURE__ */ contract<DeliverySource>(() => ([{ "kind": "'environment'", "name": "string" }, "|", { "kind": "'product'", "name": "string" }]));
export const DependencyHoldView = /* @__PURE__ */ contract<DependencyHoldView>(() => ({ "contracts": [UnmetContract.node(), "[]"], "held_at": "number", "product": "string", "release_id": "string" }));
export const DeploymentAttemptView = /* @__PURE__ */ contract<DeploymentAttemptView>(() => ({ "action?": "string", "cause?": DeploymentCause.node(), "created_at": "number", "detail?": "string", "from_version?": ["string", "|", "null"], "id": "string", "instance": "string", "lease_generation?": "string", "plan_id?": "string", "product": "string", "restore?": DeploymentCause.node(), "status": "string", "to_version": "string" }));
export const DeploymentCause = /* @__PURE__ */ contract<DeploymentCause>(() => ({ "gate?": "string", "gate_value?": "string", "kind": DeploymentCauseKind.node(), "phase": DeploymentCausePhase.node(), "raw?": "string", "resources?": ["string", "[]"], "summary": "string", "truncated?": "boolean" }));
export const DeploymentCauseKind = /* @__PURE__ */ contract<DeploymentCauseKind>(() => ([[[[[[[[[[[["'probe_failed'", "|", "'gate_breached'"], "|", "'command_exited'"], "|", "'not_ready'"], "|", "'target_unavailable'"], "|", "'compatibility_blocked'"], "|", "'placement_refused'"], "|", "'cleanup_failed'"], "|", "'restore_failed'"], "|", "'restored'"], "|", "'executor_failed'"], "|", "'host_not_restored'"], "|", "'drain_wait'"]));
export const DeploymentCausePhase = /* @__PURE__ */ contract<DeploymentCausePhase>(() => ([[[[[["'admission'", "|", "'pull'"], "|", "'activate'"], "|", "'health_probe'"], "|", "'slo_gate'"], "|", "'cleanup'"], "|", "'restore'"]));
export const DeploymentHistoryPage = /* @__PURE__ */ contract<DeploymentHistoryPage>(() => ({ "items": [DeploymentAttemptView.node(), "[]"], "next_cursor?": "string", "owner?": OwnerView.node() }));
export const DerivedCriticality = /* @__PURE__ */ contract<DerivedCriticality>(() => ({ "age_ms": "number", "generated_at": "number", "imported_at": "number", "level": CriticalityLevel.node(), "reason": "string", "source": "string", "stale": "boolean" }));
export const DerivedImportResult = /* @__PURE__ */ contract<DerivedImportResult>(() => ({ "applied": "number" }));
export const DrillEvidence = /* @__PURE__ */ contract<DrillEvidence>(() => ({ "environments": "number", "file": "string", "integrity": "string", "plans": "number", "releases": "number", "restored_at_ms": "number", "schema": "string", "sha256": "string" }));
export const EffectiveApprovalPolicy = /* @__PURE__ */ contract<EffectiveApprovalPolicy>(() => ({ "auto_signers?": ["string", "[]"], "configured": "boolean", "debug_session_max_ms?": "number", "debug_sessions?": DebugSessions.node(), "digest?": "string", "mode": "string", "quorums?": [QuorumRule.node(), "[]"], "require_human?": ["string", "[]"], "ttl_ms?": "number" }));
export const EffectiveCriticality = /* @__PURE__ */ contract<EffectiveCriticality>(() => ({ "declared?": DeclaredCriticality.node(), "derived?": DerivedCriticality.node(), "effective?": CriticalityLevel.node() }));
export const EligibleApprover = /* @__PURE__ */ contract<EligibleApprover>(() => ({ "collected": "boolean", "identity": "string", "key_id": "string" }));
export const EndpointReachability = /* @__PURE__ */ contract<EndpointReachability>(() => ({ "consecutive_failures": "number", "last_success_at?": "number", "url": "string", "verdict": ReachabilityVerdict.node() }));
export const EntryProgress = /* @__PURE__ */ contract<EntryProgress>(() => ({ "bytes_done": "number", "bytes_total": "number", "digest": "string", "kind": "string" }));
export const EnvironmentConstraint = /* @__PURE__ */ contract<EnvironmentConstraint>(() => ({ "kind": "string", "name": "string", "value": "string" }));
export const EnvironmentCriticality = /* @__PURE__ */ contract<EnvironmentCriticality>(() => ({ "declared?": EnvironmentDeclaredCriticality.node(), "derived?": EnvironmentDerivedCriticality.node(), "effective?": "string" }));
export const EnvironmentDeclaredCriticality = /* @__PURE__ */ contract<EnvironmentDeclaredCriticality>(() => ({ "level": "string", "owner": "string", "reason": "string", "set_at": "number", "source": "string" }));
export const EnvironmentDependencies = /* @__PURE__ */ contract<EnvironmentDependencies>(() => ({ "environment": "string", "holds": [DependencyHoldView.node(), "[]"], "products": [ProductDependencyView.node(), "[]"] }));
export const EnvironmentDerivedCriticality = /* @__PURE__ */ contract<EnvironmentDerivedCriticality>(() => ({ "age_ms": "number", "generated_at": "number", "imported_at": "number", "level": "string", "reason": "string", "source": "string", "stale": "boolean" }));
export const EnvironmentExposure = /* @__PURE__ */ contract<EnvironmentExposure>(() => ({ "criticality?": CriticalityLevel.node(), "deployed_release": "string", "environment": "string", "freshness": Freshness.node() }));
export const EnvironmentGrace = /* @__PURE__ */ contract<EnvironmentGrace>(() => ({ "environment": "string", "grace_ends_at": "number", "in_grace": "boolean" }));
export const EnvironmentInspectReport = /* @__PURE__ */ contract<EnvironmentInspectReport>(() => ({ "approval_policy?": "string", "cluster_namespaces?": [ClusterNamespaceStatus.node(), "[]"], "config?": [EnvironmentProductConfig.node(), "[]"], "constraints?": [EnvironmentConstraint.node(), "[]"], "criticality?": EnvironmentCriticality.node(), "delivery_freezes?": [DeliveryFreeze.node(), "[]"], "delivery_hold?": DeliveryHold.node(), "description": "string", "execution_note": "string", "exposure_grace_ms?": "number", "facts": { "[string]": "string" }, "id": "string", "identity_issuer?": IssuerStatus.node(), "identity_issuer_waiting?": ["string", "[]"], "latest_failures?": [DeploymentAttemptView.node(), "[]"], "latest_plan?": [EnvironmentPlanSummary.node(), "|", "null"], "lease": EnvironmentLeaseInspect.node(), "maintenance?": EnvironmentMaintenanceInspect.node(), "module_activations?": [ModuleActivationReceipt.node(), "[]"], "name": "string", "observed_runtime_digest?": "string", "observed_type_digest?": "string", "overlays?": { "[string]": "string" }, "owner?": OwnerView.node(), "preview?": PreviewInspect.node(), "retirement?": EnvironmentRetirement.node(), "sealed_recovery_warning?": "string", "subscriptions": [EnvironmentSubscriptionView.node(), "[]"], "terminal_outcomes?": [TerminalOutcomeProjection.node(), "[]"], "webhooks?": [WebhookEndpoint.node(), "[]"] }));
export const EnvironmentLeaseInspect = /* @__PURE__ */ contract<EnvironmentLeaseInspect>(() => ({ "expires_at_ms?": ["number", "|", "null"], "generation?": ["number", "|", "null"], "held": "boolean", "owner?": ["string", "|", "null"], "status": "string" }));
export const EnvironmentListEntry = /* @__PURE__ */ contract<EnvironmentListEntry>(() => ({ "delivery_held?": "boolean", "deployed_product_count": "number", "description": "string", "id": "string", "lease_held": "boolean", "name": "string", "subscription_count": "number" }));
export const EnvironmentMaintenanceInspect = /* @__PURE__ */ contract<EnvironmentMaintenanceInspect>(() => ({ "detail?": "string", "eligibility": "string", "next_opens_at_ms?": "number", "open_until_ms?": "number", "windows": [EnvironmentMaintenanceWindow.node(), "[]"] }));
export const EnvironmentMaintenanceWindow = /* @__PURE__ */ contract<EnvironmentMaintenanceWindow>(() => ({ "duration_minutes": "number", "identity": "string", "next_opens_at_ms?": "number", "start": "string", "timezone": "string", "weekdays": ["number", "[]"] }));
export const EnvironmentPlanStepSummary = /* @__PURE__ */ contract<EnvironmentPlanStepSummary>(() => ({ "action": "string", "from?": ["string", "|", "null"], "id": "string", "instance?": "string", "order": "number", "product": "string", "release_id": "string", "target_changes?": [TargetChange.node(), "[]"], "to": "string" }));
export const EnvironmentPlanSummary = /* @__PURE__ */ contract<EnvironmentPlanSummary>(() => ({ "approval?": PlanApprovalView.node(), "approval_brief?": ApprovalBrief.node(), "artifact_availability?": [ArtifactAvailability.node(), "[]"], "config_presets?": [ConfigPresetView.node(), "[]"], "created_at": "number", "digest?": "string", "id": "string", "state": "string", "status_detail?": "string", "step_count": "number", "steps?": [EnvironmentPlanStepSummary.node(), "[]"], "steps_truncated?": "boolean" }));
export const EnvironmentProductConfig = /* @__PURE__ */ contract<EnvironmentProductConfig>(() => ({ "defaults?": { "[string]": "string" }, "digest?": "string", "environment?": { "[string]": "string" }, "overlay?": { "[string]": "string" }, "product": "string", "rotate_after?": { "[string]": "string" }, "secrets?": ["string", "[]"] }));
export const EnvironmentRecipient = /* @__PURE__ */ contract<EnvironmentRecipient>(() => ({ "capability": "string", "fingerprint": "string", "public_key": "string", "recovery?": "boolean", "runtime_id": "string" }));
export const EnvironmentRecipients = /* @__PURE__ */ contract<EnvironmentRecipients>(() => ({ "environment": "string", "recipients": [EnvironmentRecipient.node(), "[]"] }));
export const EnvironmentResult = /* @__PURE__ */ contract<EnvironmentResult>(() => ({ "environment": "string", "status": EnvironmentStatus.node() }));
export const EnvironmentRetirement = /* @__PURE__ */ contract<EnvironmentRetirement>(() => ({ "actor": "string", "reason": "string", "retired_at": "number" }));
export const EnvironmentRuntimeReport = /* @__PURE__ */ contract<EnvironmentRuntimeReport>(() => ({ "components": [ObservedRuntimeComponent.node(), "[]"], "environment": "string", "supported_engines?": SupportedEngines.node(), "supported_executors?": SupportedExecutors.node() }));
export const EnvironmentStatus = /* @__PURE__ */ contract<EnvironmentStatus>(() => ([[[[[[[{ "state": "'current'" }, "|", { "plan_id": "string", "state": "'applied'", "steps": "number" }], "|", { "plan_id": "string", "state": "'awaiting_runtime'", "steps": "number" }], "|", { "plan_id": "string", "state": "'awaiting_approval'", "steps": "number" }], "|", { "plan_id": "string", "reason": "string", "scope": "string", "state": "'held'", "steps": "number" }], "|", { "error": "string", "state": "'failed'" }], "|", { "retry_at": "number", "state": "'deferred'" }], "|", { "state": "'busy'" }]));
export const EnvironmentSubscriptionView = /* @__PURE__ */ contract<EnvironmentSubscriptionView>(() => ({ "applied_overlay?": ["string", "|", "null"], "channel": "string", "delivery_hold?": DeliveryHold.node(), "deployed?": ["string", "|", "null"], "error?": ["string", "|", "null"], "head": "string", "health?": ["string", "|", "null"], "instance?": "string", "overlay_digest?": ["string", "|", "null"], "product": "string", "recall?": "string", "spec_drift?": SpecDriftView.node(), "state": "string" }));
export const ExportAction = /* @__PURE__ */ contract<ExportAction>(() => (["'created'", "|", "'downloaded'"]));
export const ExportEntry = /* @__PURE__ */ contract<ExportEntry>(() => ({ "audit_range?": AuditSequences.node(), "created_at_ms": "number", "environment?": "string", "events": [ExportEvent.node(), "[]"], "expired?": "boolean", "expires_at_ms?": "number", "file_name": "string", "id": "string", "kind": ExportKind.node(), "schema": "string", "sha256": "string", "size_bytes": "number" }));
export const ExportEvent = /* @__PURE__ */ contract<ExportEvent>(() => ({ "action": ExportAction.node(), "at_ms": "number", "principal": "string", "reason": "string" }));
export const ExportKind = /* @__PURE__ */ contract<ExportKind>(() => ([[["'support-bundle'", "|", "'audit-export'"], "|", "'recovery-bundle'"], "|", "'offline-receipt'"]));
export const ExportList = /* @__PURE__ */ contract<ExportList>(() => ({ "exports": [ExportEntry.node(), "[]"] }));
export const ExposureQueryResult = /* @__PURE__ */ contract<ExposureQueryResult>(() => ({ "component": "string", "matches": [ReleaseExposure.node(), "[]"], "range": "string" }));
export const ExposureWaiver = /* @__PURE__ */ contract<ExposureWaiver>(() => ({ "actor": "string", "advisory_id": "string", "category": WaiverCategory.node(), "component?": "string", "expires_at": "number", "product?": "string", "reason": "string", "release_id?": "string", "scope": WaiverScopeKind.node() }));
export const ExposureWaiverList = /* @__PURE__ */ contract<ExposureWaiverList>(() => ({ "waivers": [ExposureWaiver.node(), "[]"] }));
export const FailureThreshold = /* @__PURE__ */ contract<FailureThreshold>(() => ({ "actor": "string", "count": "number", "environment": "string", "set_at": "number", "window_ms": "number" }));
export const FeedbackEvent = /* @__PURE__ */ contract<FeedbackEvent>(() => ("'feedback.observation'"));
export const FirstAdministrator = /* @__PURE__ */ contract<FirstAdministrator>(() => (["'configured'", "|", "'missing'"]));
export const FleetCertificateSummary = /* @__PURE__ */ contract<FleetCertificateSummary>(() => ({ "near_expiry?": "boolean", "nearest_expires_at": "number", "renewal_failing?": "number" }));
export const FleetEnvironmentRow = /* @__PURE__ */ contract<FleetEnvironmentRow>(() => ({ "awaiting_approval?": "boolean", "certificates?": FleetCertificateSummary.node(), "criticality?": "string", "description": "string", "drifted_instances?": "number", "health_summary": "string", "id": "string", "latest_plan_state?": ["string", "|", "null"], "lease_held": "boolean", "name": "string", "open_exposures?": [OpenEnvironmentExposure.node(), "[]"], "owner?": "string", "posture": "string", "products_behind": "number", "products_current": "number", "products_missing": "number", "runtimes?": [ProcessExecutors.node(), "[]"], "subscription_count": "number", "unhealthy": "boolean", "unrouted?": "boolean" }));
export const FleetStatusReport = /* @__PURE__ */ contract<FleetStatusReport>(() => ({ "environment_count": "number", "environments": [FleetEnvironmentRow.node(), "[]"], "environments_behind": "number", "environments_current": "number", "environments_empty": "number", "environments_unhealthy": "number", "promotion_policies?": [ChannelPromotionPolicyStatus.node(), "[]"], "replicas?": [ProcessExecutors.node(), "[]"], "server_version?": "string" }));
export const Freshness = /* @__PURE__ */ contract<Freshness>(() => ([[{ "kind": "'hub'" }, "|", { "imported_at": "number", "kind": "'as_of_last_bundle_import'" }], "|", { "kind": "'unknown'" }]));
export const GrantRuleList = /* @__PURE__ */ contract<GrantRuleList>(() => ({ "generation": "number", "rules": [GrantRuleView.node(), "[]"], "unreadable?": [UnreadableGrantRule.node(), "[]"] }));
export const GrantRuleView = /* @__PURE__ */ contract<GrantRuleView>(() => ({ "applied?": "boolean", "created_at_ms": "number", "created_by": "string", "declared_by_config": "boolean", "not_applied_reason?": "string", "reason": "string", "rule": OidcGrantRule.node() }));
export const GroupApprovers = /* @__PURE__ */ contract<GroupApprovers>(() => ({ "approvers": [EligibleApprover.node(), "[]"], "group?": "string" }));
export const HealthCheck = /* @__PURE__ */ contract<HealthCheck>(() => ({ "message?": "string", "name": "string", "state": HealthCheckState.node() }));
export const HealthCheckState = /* @__PURE__ */ contract<HealthCheckState>(() => ([[["'healthy'", "|", "'repairing'"], "|", "'warning'"], "|", "'failing'"]));
export const HoldAuditEvent = /* @__PURE__ */ contract<HoldAuditEvent>(() => ({ "action": "string", "actor": "string", "at": "number", "reason": "string", "selector?": HoldSelector.node() }));
export const HoldSelector = /* @__PURE__ */ contract<HoldSelector>(() => ({ "environments": ["string", "[]"], "selector": "string" }));
export const ImpactRefusal = /* @__PURE__ */ contract<ImpactRefusal>(() => ({ "contract": "string", "dependent": "string" }));
export const ImportJob = /* @__PURE__ */ contract<ImportJob>(() => ({ "actor": "string", "archive_digest?": "string", "bundle": "string", "dry_run": "boolean", "environment": "string", "finished_at_ms?": "number", "id": "string", "preview?": BindPreview.node(), "progress?": [EntryProgress.node(), "[]"], "refusal?": "string", "schema": "string", "started_at_ms": "number", "state": ImportState.node(), "upgrade": "string" }));
export const ImportJobList = /* @__PURE__ */ contract<ImportJobList>(() => ({ "jobs": [ImportJob.node(), "[]"] }));
export const ImportState = /* @__PURE__ */ contract<ImportState>(() => ([[["'running'", "|", "'succeeded'"], "|", "'failed'"], "|", "'previewed'"]));
export const InstalledRevocations = /* @__PURE__ */ contract<InstalledRevocations>(() => ({ "error?": "string", "file": "string", "installed_at?": "number", "issued_at?": "number", "revoked_keys": "number", "sequence?": "number", "signer_key_id?": "string" }));
export const InstanceExplainBlocker = /* @__PURE__ */ contract<InstanceExplainBlocker>(() => ({ "check": "string", "evidence": "string", "unblock": "string" }));
export const InstanceExplainReport = /* @__PURE__ */ contract<InstanceExplainReport>(() => ({ "blockers": [InstanceExplainBlocker.node(), "[]"], "environment": "string", "instance": "string", "next_change?": InstanceNextChange.node() }));
export const InstanceNextChange = /* @__PURE__ */ contract<InstanceNextChange>(() => ({ "action": "string", "deployed?": "string", "head": "string" }));
export const IssuerStatus = /* @__PURE__ */ contract<IssuerStatus>(() => ({ "candidate?": [IssuerSummary.node(), "|", "null"], "current?": [IssuerSummary.node(), "|", "null"], "next?": [IssuerSummary.node(), "|", "null"], "previous?": [IssuerSummary.node(), "|", "null"], "requested?": ["number", "|", "null"] }));
export const IssuerSummary = /* @__PURE__ */ contract<IssuerSummary>(() => ({ "fingerprint": "string", "generation": "number", "recipients": ["string", "[]"] }));
export const LabelAction = /* @__PURE__ */ contract<LabelAction>(() => (["'set'", "|", "'clear'"]));
export const LabelChange = /* @__PURE__ */ contract<LabelChange>(() => ({ "action": LabelAction.node(), "actor": "string", "at": "number", "id": "string", "key": "string", "reason?": "string", "sequence": "number", "value?": "string" }));
export const LabelView = /* @__PURE__ */ contract<LabelView>(() => ({ "set_at?": "number", "set_by?": "string", "value": "string" }));
export const LiveWorkload = /* @__PURE__ */ contract<LiveWorkload>(() => ({ "kind": "string", "name": "string" }));
export const ManagementLifecycleResult = /* @__PURE__ */ contract<ManagementLifecycleResult>(() => ({ "cancel?": ApplyCancelResult.node(), "digest?": "string", "message": "string", "operation": "string", "replaced_head?": "string", "resource?": "string", "steps?": [ApplyStepResult.node(), "[]"], "version": "number" }));
export const MatchedExposure = /* @__PURE__ */ contract<MatchedExposure>(() => ({ "advisory_id": "string", "component": "string", "component_version": "string", "grace?": [EnvironmentGrace.node(), "[]"], "release": "string", "release_id": "string", "severity": Severity.node(), "waiver?": ExposureWaiver.node() }));
export const MigrationDeclaration = /* @__PURE__ */ contract<MigrationDeclaration>(() => ({ "checkpoints": [CheckpointDecl.node(), "[]"], "compatibility": CompatibilityEvidence.node(), "profile": "string", "source": PackagePin.node(), "target": PackagePin.node(), "version": "number" }));
export const MigrationListEntry = /* @__PURE__ */ contract<MigrationListEntry>(() => ({ "environment": "string", "id": "string", "name": "string", "status": MigrationStatus.node() }));
export const MigrationPage = /* @__PURE__ */ contract<MigrationPage>(() => ({ "items": [MigrationListEntry.node(), "[]"], "next_cursor?": "string" }));
export const MigrationRecord = /* @__PURE__ */ contract<MigrationRecord>(() => ({ "approval_digest": "string", "backup_receipt_digest?": "string", "declaration": MigrationDeclaration.node(), "environment": "string", "fence_generation": "number", "identity_digest": "string", "name": "string", "partition?": "string", "pending_plan_id?": "string", "pending_rollback_plan_id?": "string", "receipts": [CheckpointReceipt.node(), "[]"], "status": MigrationStatus.node() }));
export const MigrationStatus = /* @__PURE__ */ contract<MigrationStatus>(() => ([[[[["'admitted'", "|", "'running'"], "|", "'succeeded'"], "|", "'failed'"], "|", "'rolled_back'"], "|", "'recovery_required'"]));
export const ModuleActivationReceipt = /* @__PURE__ */ contract<ModuleActivationReceipt>(() => ({ "closure_digest": "string", "environment": "string", "module_digest": "string", "module_id": "string", "pin_digest": "string", "product": "string", "receipt_digest": "string", "release": "string", "runtime_digest": "string", "schema": "string", "type_digest": "string" }));
export const ObservedInitJob = /* @__PURE__ */ contract<ObservedInitJob>(() => ({ "exit_code?": "number", "name": "string", "status": "string" }));
export const ObservedModelRuntime = /* @__PURE__ */ contract<ObservedModelRuntime>(() => ({ "accelerator?": "string", "variant": "string", "verified_weight_digest": "string" }));
export const ObservedRuntimeComponent = /* @__PURE__ */ contract<ObservedRuntimeComponent>(() => ({ "executor_kind": "string", "health?": "string", "last_init_job?": ObservedInitJob.node(), "model_runtime?": ObservedModelRuntime.node(), "product": "string", "units?": [ObservedRuntimeUnit.node(), "[]"] }));
export const ObservedRuntimeUnit = /* @__PURE__ */ contract<ObservedRuntimeUnit>(() => ({ "health?": "string", "image_digest": "string", "name": "string", "restart_policy": "string", "running": "boolean" }));
export const OidcClientDiscovery = /* @__PURE__ */ contract<OidcClientDiscovery>(() => ({ "audience": "string", "client_id": "string", "display_name?": "string", "issuer": "string", "scopes": ["string", "[]"] }));
export const OidcGrantRule = /* @__PURE__ */ contract<OidcGrantRule>(() => ({ "capabilities": ["string", "[]"], "channels?": ["string", "[]"], "environment?": ["string", "|", "null"], "kind?": ["string", "|", "null"], "products?": ["string", "[]"], "value": "string" }));
export const OpenEnvironmentExposure = /* @__PURE__ */ contract<OpenEnvironmentExposure>(() => ({ "advisory_id": "string", "age_ms": "number", "first_seen_at": "number", "grace_ends_at?": "number", "in_grace?": "boolean", "overdue?": "boolean", "release": "string", "severity": "string" }));
export const OperationalEvent = /* @__PURE__ */ contract<OperationalEvent>(() => ([[[[[[[[["'plan.held'", "|", "'plan.awaiting_approval'"], "|", "'import.failed'"], "|", "'backup.stale'"], "|", "'clock.drift'"], "|", "'trust.expiring'"], "|", "'runner.attestation_refused'"], "|", "'release.recalled'"], "|", "'hold.automatic'"], "|", "'health.stale'"]));
export const OwnerReachability = /* @__PURE__ */ contract<OwnerReachability>(() => ({ "endpoints?": [EndpointReachability.node(), "[]"], "verdict": ReachabilityVerdict.node() }));
export const OwnerView = /* @__PURE__ */ contract<OwnerView>(() => ({ "contact": "string", "endpoints?": ["string", "[]"], "reachability?": OwnerReachability.node() }));
export const PaceAdmitAudit = /* @__PURE__ */ contract<PaceAdmitAudit>(() => ({ "action": "string", "actor": "string", "at": "number", "reason": "string" }));
export const PaceInstanceProgress = /* @__PURE__ */ contract<PaceInstanceProgress>(() => ({ "early_admission?": PaceAdmitAudit.node(), "eligible_at_ms?": "number", "environment": "string", "instance": "string", "next_opens_at_ms?": "number", "state": PaceInstanceState.node() }));
export const PaceInstanceState = /* @__PURE__ */ contract<PaceInstanceState>(() => ([[["'started'", "|", "'admitted'"], "|", "'waiting'"], "|", "'paused'"]));
export const PaceProgress = /* @__PURE__ */ contract<PaceProgress>(() => ({ "duration_ms": "number", "instances": [PaceInstanceProgress.node(), "[]"], "promoted_at_ms": "number", "release": "string" }));
export const PackageMigrationResult = /* @__PURE__ */ contract<PackageMigrationResult>(() => ({ "record": MigrationRecord.node(), "version": "number" }));
export const PackagePin = /* @__PURE__ */ contract<PackagePin>(() => ({ "digest": "string", "product": "string", "version": "string" }));
export const PendingPlanContent = /* @__PURE__ */ contract<PendingPlanContent>(() => ({ "environment": "string", "missing": ["string", "[]"], "plan_id": "string", "releases": ["string", "[]"], "state": "string" }));
export const PlanApprovalView = /* @__PURE__ */ contract<PlanApprovalView>(() => ({ "policy_provider?": "string", "reason?": "string", "source": "string" }));
export const PlanApprovalsView = /* @__PURE__ */ contract<PlanApprovalsView>(() => ({ "collected?": [CollectedApproval.node(), "[]"], "eligible?": [GroupApprovers.node(), "[]"], "exclude_requester": "boolean", "groups?": ["string", "[]"], "missing": "number", "plan_digest": "string", "plan_id": "string", "purpose": "string", "required": "number" }));
export const PlanRunway = /* @__PURE__ */ contract<PlanRunway>(() => ({ "blocked_by?": CredentialRunway.node(), "environment": "string", "plan_id": "string", "plan_state": "string", "window_opens_at_ms?": "number" }));
export const PlanRunways = /* @__PURE__ */ contract<PlanRunways>(() => ({ "artifacts?": [ArtifactRunway.node(), "[]"], "plans": [PlanRunway.node(), "[]"] }));
export const PreviewInspect = /* @__PURE__ */ contract<PreviewInspect>(() => ({ "expires_at": "number", "pin_digest": "string", "plan_digest": "string", "status": "string", "teardown_at?": "number", "teardown_reason?": "string" }));
export const ProcessExecutors = /* @__PURE__ */ contract<ProcessExecutors>(() => ({ "checked_in_at": "number", "engines?": ["string", "[]"], "executors?": ["string", "[]"], "id": "string", "kind": ProcessKind.node(), "version?": "string" }));
export const ProcessKind = /* @__PURE__ */ contract<ProcessKind>(() => ([["'replica'", "|", "'runtime'"], "|", "'local'"]));
export const ProductDependencyView = /* @__PURE__ */ contract<ProductDependencyView>(() => ({ "impact": ProductImpact.node(), "product": "string", "requirements": [RequirementView.node(), "[]"], "state": "string", "version?": "string" }));
export const ProductImpact = /* @__PURE__ */ contract<ProductImpact>(() => ({ "remove?": ImpactRefusal.node(), "rollback?": ImpactRefusal.node(), "upgrade?": ImpactRefusal.node() }));
export const ProviderView = /* @__PURE__ */ contract<ProviderView>(() => ([[{ "contract": "string", "granted?": "boolean", "instance?": "string", "product": "string", "release": "string", "state": "'unique'" }, "|", { "state": "'absent'" }], "|", { "products": ["string", "[]"], "state": "'ambiguous'" }]));
export const QuorumPurpose = /* @__PURE__ */ contract<QuorumPurpose>(() => ([[[["'execute_plan'", "|", "'rollback'"], "|", "'skip_gates'"], "|", "'downgrade'"], "|", "'debug_elevate'"]));
export const QuorumRule = /* @__PURE__ */ contract<QuorumRule>(() => ({ "exclude_requester?": "boolean", "groups?": ["string", "[]"], "min_criticality?": "string", "n": "number", "purpose": QuorumPurpose.node() }));
export const ReachabilityVerdict = /* @__PURE__ */ contract<ReachabilityVerdict>(() => ([[["'unconfigured'", "|", "'unreachable'"], "|", "'reachable'"], "|", "'unknown'"]));
export const RecallEnvironmentRemoval = /* @__PURE__ */ contract<RecallEnvironmentRemoval>(() => ({ "done": "number", "environment": "string", "total": "number" }));
export const RecallOutOfScopeHolder = /* @__PURE__ */ contract<RecallOutOfScopeHolder>(() => ({ "environment": "string", "status": "string" }));
export const RecallRangeExclusionView = /* @__PURE__ */ contract<RecallRangeExclusionView>(() => ({ "actor": "string", "reason": "string", "recorded_at": "number", "version": "string" }));
export const RecallRangePage = /* @__PURE__ */ contract<RecallRangePage>(() => ({ "items": [RecallRangeView.node(), "[]"] }));
export const RecallRangeView = /* @__PURE__ */ contract<RecallRangeView>(() => ({ "actor": "string", "before?": "string", "covers_future": "boolean", "exclusions?": [RecallRangeExclusionView.node(), "[]"], "from": "string", "product": "string", "reason": "string", "recorded_at": "number" }));
export const RecallRemovalProgress = /* @__PURE__ */ contract<RecallRemovalProgress>(() => ({ "deployed": "string", "environment": "string", "instance": "string", "remaining": "boolean" }));
export const RecallView = /* @__PURE__ */ contract<RecallView>(() => ({ "covers_future": "boolean", "failing_instance_count?": "number", "failing_instances?": ["string", "[]"], "failing_max_instances?": "number", "failing_max_share?": "number", "failing_share?": "number", "healthy_share?": "number", "out_of_scope?": [RecallOutOfScopeHolder.node(), "[]"], "policy_id?": "string", "policy_version?": "string", "principal_kind?": "string", "range?": "string", "reason?": "string", "recalled_at?": "number", "recalled_by?": "string", "release": "string", "removal_environments?": [RecallEnvironmentRemoval.node(), "[]"], "removal_progress?": [RecallRemovalProgress.node(), "[]"], "removal_scope?": ["string", "[]"], "widenings?": [RecallWidening.node(), "[]"] }));
export const RecallWidening = /* @__PURE__ */ contract<RecallWidening>(() => ({ "environments?": ["string", "[]"], "fleet_wide": "boolean", "principal_kind": "string", "reason": "string", "widened_at": "number", "widened_by": "string" }));
export const ReleaseContent = /* @__PURE__ */ contract<ReleaseContent>(() => ({ "content": [ContentItem.node(), "[]"], "id": "string", "product": "string", "referenced_by": ["string", "[]"], "version": "string" }));
export const ReleaseExposure = /* @__PURE__ */ contract<ReleaseExposure>(() => ({ "channels": ["string", "[]"], "component": "string", "component_version": "string", "criticality?": CriticalityLevel.node(), "environments": [EnvironmentExposure.node(), "[]"], "product": "string", "product_criticality?": CriticalityLevel.node(), "release": "string", "release_id": "string", "version": "string" }));
export const ReleaseListEntry = /* @__PURE__ */ contract<ReleaseListEntry>(() => ({ "digest": "string", "id": "string", "product": "string", "version": "string" }));
export const ReleasePage = /* @__PURE__ */ contract<ReleasePage>(() => ({ "items": [ReleaseListEntry.node(), "[]"], "next_cursor?": "string" }));
export const RequirementView = /* @__PURE__ */ contract<RequirementView>(() => ({ "contract": "string", "minimum": "string", "optional": "boolean", "provider": ProviderView.node() }));
export const RunnerAuth = /* @__PURE__ */ contract<RunnerAuth>(() => (["'client_certificate'", "|", "'bearer'"]));
export const RuntimeCredentialRevoked = /* @__PURE__ */ contract<RuntimeCredentialRevoked>(() => ({ "credential_id": "string", "environment": "string", "revoked_at": "number", "unopenable?": ["string", "[]"] }));
export const RuntimeEnrollmentIssued = /* @__PURE__ */ contract<RuntimeEnrollmentIssued>(() => ({ "environment": "string", "expires_at": "number", "token": "string" }));
export const RuntimeRunner = /* @__PURE__ */ contract<RuntimeRunner>(() => ({ "attestation?": RuntimeRunnerAttestation.node(), "auth?": RunnerAuth.node(), "created_at?": "number", "created_by?": "string", "environment": "string", "id": "string", "instances": [RuntimeRunnerInstance.node(), "[]"], "revoke_reason?": "string", "revoked_at?": "number", "revoked_by?": "string", "sealing_fingerprint?": "string", "state": "string" }));
export const RuntimeRunnerAttestation = /* @__PURE__ */ contract<RuntimeRunnerAttestation>(() => ({ "bound_at?": "number", "checked_at?": "number", "evidence_digest?": "string", "key_fingerprint?": "string", "last_refusal?": "string", "last_refused_at?": "number" }));
export const RuntimeRunnerInstance = /* @__PURE__ */ contract<RuntimeRunnerInstance>(() => ({ "holds_lease": "boolean", "instance_id": "string", "last_heartbeat_at?": "number", "last_inventory_at?": "number", "last_work_at?": "number", "runtime_version?": "string", "skew?": "string" }));
export const RuntimeRunnerList = /* @__PURE__ */ contract<RuntimeRunnerList>(() => ({ "runners": [RuntimeRunner.node(), "[]"] }));
export const ScanEvidence = /* @__PURE__ */ contract<ScanEvidence>(() => ({ "exit_code": "number", "scanned_at_ms": "number", "scanner": "string", "stderr_sha256": "string", "stdout_sha256": "string", "summary": "string" }));
export const SealedSecretEntry = /* @__PURE__ */ contract<SealedSecretEntry>(() => ({ "age_ms?": "number", "digest": "string", "instance": "string", "key": "string", "overdue?": "boolean", "recipients": ["string", "[]"], "rotate_after?": "string", "sealed?": SealedValue.node(), "secret": "string", "set_at": "number", "set_by": "string" }));
export const SealedSecretList = /* @__PURE__ */ contract<SealedSecretList>(() => ({ "environment": "string", "recovery_key?": "string", "secrets": [SealedSecretEntry.node(), "[]"] }));
export const SealedValue = /* @__PURE__ */ contract<SealedValue>(() => ({ "ciphertext": "string", "format_version": "number", "wraps": [SealedWrap.node(), "[]"] }));
export const SealedWrap = /* @__PURE__ */ contract<SealedWrap>(() => ({ "encapsulated_key": "string", "fingerprint": "string", "wrapped_key": "string" }));
export const ServiceStatus = /* @__PURE__ */ contract<ServiceStatus>(() => ({ "backup?": BackupHealth.node(), "capabilities": ["string", "[]"], "clock?": ClockHealth.node(), "contracts": ["string", "[]"], "first_administrator?": FirstAdministrator.node(), "profile": "string", "replica_executors_differ?": ["string", "[]"], "status": "string", "stored_grant_rules_withheld?": "number", "trust?": TrustStatus.node(), "version?": "string" }));
export const Severity = /* @__PURE__ */ contract<Severity>(() => ([[[["'info'", "|", "'low'"], "|", "'medium'"], "|", "'high'"], "|", "'critical'"]));
export const SignerValidity = /* @__PURE__ */ contract<SignerValidity>(() => (["'not_recorded'", "|", "'recorded'"]));
export const SigningRoot = /* @__PURE__ */ contract<SigningRoot>(() => ({ "error?": "string", "file": "string", "purpose": "string", "signer_validity?": SignerValidity.node(), "signers": [TrustedSignerView.node(), "[]"], "source": TrustSource.node() }));
export const SpecDriftObject = /* @__PURE__ */ contract<SpecDriftObject>(() => ({ "fields?": ["string", "[]"], "kind": "string", "name": "string", "status": "string" }));
export const SpecDriftView = /* @__PURE__ */ contract<SpecDriftView>(() => ({ "objects?": [SpecDriftObject.node(), "[]"], "status": "string" }));
export const StagedBundle = /* @__PURE__ */ contract<StagedBundle>(() => ({ "archive_digest?": "string", "chunked": "boolean", "environment?": "string", "expires_at_ms?": "number", "file": "string", "plan_id?": "string", "size_bytes": "number", "unreadable?": "string", "upgrade?": "string" }));
export const StaleTarget = /* @__PURE__ */ contract<StaleTarget>(() => ({ "kind": "string", "name": "string" }));
export const StatusDependencyHold = /* @__PURE__ */ contract<StatusDependencyHold>(() => ({ "contracts": [UnmetContract.node(), "[]"], "held_at": "number", "release_id": "string" }));
export const StatusRow = /* @__PURE__ */ contract<StatusRow>(() => ({ "certificate?": CertificateStatus.node(), "channel": "string", "cluster_namespace?": "string", "delivery_hold?": DeliveryHold.node(), "dependency_hold?": StatusDependencyHold.node(), "deployed?": ["string", "|", "null"], "error?": ["string", "|", "null"], "head": "string", "health?": ["string", "|", "null"], "health_checks?": [HealthCheck.node(), "[]"], "health_observed_at_ms?": "number", "instance?": "string", "overlay_stale?": "boolean", "owner?": "string", "product": "string", "recall?": "string", "spec_drift?": SpecDriftView.node(), "unmanaged?": LiveWorkload.node() }));
export const SupportedEngines = /* @__PURE__ */ contract<SupportedEngines>(() => ([{ "engines": ["string", "[]"], "processes": [ProcessExecutors.node(), "[]"], "state": "'known'" }, "|", { "processes?": [ProcessExecutors.node(), "[]"], "reason": "string", "state": "'unknown'" }]));
export const SupportedExecutors = /* @__PURE__ */ contract<SupportedExecutors>(() => ([{ "executors": ["string", "[]"], "processes": [ProcessExecutors.node(), "[]"], "state": "'known'" }, "|", { "processes?": [ProcessExecutors.node(), "[]"], "reason": "string", "state": "'unknown'" }]));
export const TargetChange = /* @__PURE__ */ contract<TargetChange>(() => ({ "field_count?": "number", "fields?": [TargetFieldChange.node(), "[]"], "kind": "string", "live_digest": "string", "name": "string" }));
export const TargetFieldChange = /* @__PURE__ */ contract<TargetFieldChange>(() => ({ "field": "string", "from?": "string", "to?": "string" }));
export const TerminalOutcomeProjection = /* @__PURE__ */ contract<TerminalOutcomeProjection>(() => ({ "attempts": "number", "binding_digest": "string", "claim_until?": ["number", "|", "null"], "configuration_digest": "string", "configuration_id": "string", "delivered_at?": ["number", "|", "null"], "delivery_lag_ms": "number", "delivery_state": "string", "deployment_id": "string", "environment_id": "string", "event_id": "string", "next_attempt_at": "number", "observed_at": "number", "plan_digest": "string", "plan_id": "string", "product": "string", "release_digest": "string", "release_id": "string", "schema": "string", "terminal_state": "string" }));
export const TickReport = /* @__PURE__ */ contract<TickReport>(() => ({ "environments": [EnvironmentResult.node(), "[]"] }));
export const TrustPosture = /* @__PURE__ */ contract<TrustPosture>(() => ({ "critical_days": "number", "revocation_list?": InstalledRevocations.node(), "runtime_client_cert_required?": "boolean", "signing": [SigningRoot.node(), "[]"], "status": TrustStatus.node(), "tls": [CertificateEntry.node(), "[]"], "warning_days": "number" }));
export const TrustSource = /* @__PURE__ */ contract<TrustSource>(() => (["'loaded'", "|", "'file'"]));
export const TrustStatus = /* @__PURE__ */ contract<TrustStatus>(() => ([[["'ok'", "|", "'warning'"], "|", "'critical'"], "|", "'expired'"]));
export const TrustedSignerView = /* @__PURE__ */ contract<TrustedSignerView>(() => ({ "identity": "string", "key_id": "string", "not_after?": "number", "not_before?": "number", "revoked": "boolean" }));
export const UnmetContract = /* @__PURE__ */ contract<UnmetContract>(() => ({ "candidates?": ["string", "[]"], "contract": "string", "minimum": "string" }));
export const UnreadableGrantRule = /* @__PURE__ */ contract<UnreadableGrantRule>(() => ({ "reason": "string", "value": "string" }));
export const WaiverCategory = /* @__PURE__ */ contract<WaiverCategory>(() => ([["'false_positive'", "|", "'mitigated'"], "|", "'upstream_dependency'"]));
export const WaiverScopeKind = /* @__PURE__ */ contract<WaiverScopeKind>(() => ([[["'global'", "|", "'product'"], "|", "'component'"], "|", "'release'"]));
export const WebhookDelivery = /* @__PURE__ */ contract<WebhookDelivery>(() => ({ "attempts": "number", "delivered_at?": "number", "event": "string", "id": "string", "last_error?": "string", "next_attempt_at": "number", "sources?": [DeliverySource.node(), "[]"], "state": "string", "url": "string" }));
export const WebhookDeliveryPage = /* @__PURE__ */ contract<WebhookDeliveryPage>(() => ({ "items": [WebhookDelivery.node(), "[]"], "next_cursor?": "string" }));
export const WebhookEndpoint = /* @__PURE__ */ contract<WebhookEndpoint>(() => ({ "events?": [WebhookEvent.node(), "[]"], "feedback?": [FeedbackEvent.node(), "[]"], "operational?": [OperationalEvent.node(), "[]"], "secret_env": "string", "url": "string" }));
export const WebhookEvent = /* @__PURE__ */ contract<WebhookEvent>(() => ([["'apply.succeeded'", "|", "'apply.failed'"], "|", "'apply.rolled_back'"]));
export const CompatibilityReportOrNull = /* @__PURE__ */ contract<CompatibilityReport | null>(() => ([CompatibilityReport.node(), "|", "null"]));
export const StagedBundleArray = /* @__PURE__ */ contract<StagedBundle[]>(() => ([StagedBundle.node(), "[]"]));
export const EnvironmentListEntryArray = /* @__PURE__ */ contract<EnvironmentListEntry[]>(() => ([EnvironmentListEntry.node(), "[]"]));
export const StatusRowArray = /* @__PURE__ */ contract<StatusRow[]>(() => ([StatusRow.node(), "[]"]));
export const CanaryDesignationArray = /* @__PURE__ */ contract<CanaryDesignation[]>(() => ([CanaryDesignation.node(), "[]"]));
export const OwnerViewOrNull = /* @__PURE__ */ contract<OwnerView | null>(() => ([OwnerView.node(), "|", "null"]));
export const WebhookEndpointArray = /* @__PURE__ */ contract<WebhookEndpoint[]>(() => ([WebhookEndpoint.node(), "[]"]));
export const LabelChangeArray = /* @__PURE__ */ contract<LabelChange[]>(() => ([LabelChange.node(), "[]"]));

export const TENKAI_CONTRACT = "tenkai.http.v1";
