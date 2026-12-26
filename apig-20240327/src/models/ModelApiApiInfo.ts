// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ModelApiApiInfoDeployCntMapValue } from "./ModelApiApiInfoDeployCntMapValue";
import { ModelApiDomainInfo } from "./ModelApiDomainInfo";
import { GatewayInfo } from "./GatewayInfo";
import { ModelApiPolicyConfig } from "./ModelApiPolicyConfig";
import { HttpApiVersionInfo } from "./HttpApiVersionInfo";
import { ModelSelection } from "./ModelSelection";


export class ModelApiApiInfoIngressInfoEnvironmentInfo extends $dara.Model {
  /**
   * @remarks
   * The environment ID.
   * 
   * @example
   * env-d00000000000000000000
   */
  environmentId?: string;
  static names(): { [key: string]: string } {
    return {
      environmentId: 'environmentId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      environmentId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModelApiApiInfoIngressInfoK8sClusterInfo extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * 
   * @example
   * c00000000000000000000000000000001
   */
  clusterId?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'clusterId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModelApiApiInfoIngressInfo extends $dara.Model {
  /**
   * @remarks
   * The environment context.
   */
  environmentInfo?: ModelApiApiInfoIngressInfoEnvironmentInfo;
  /**
   * @remarks
   * The ingress class to listen on.
   * 
   * @example
   * apig
   */
  ingressClass?: string;
  /**
   * @remarks
   * The Kubernetes cluster information.
   */
  k8sClusterInfo?: ModelApiApiInfoIngressInfoK8sClusterInfo;
  /**
   * @remarks
   * Specifies whether to update the IP address in the ingress status.
   * 
   * @example
   * false
   */
  overrideIngressIp?: boolean;
  /**
   * @remarks
   * The source ID.
   * 
   * @example
   * src-d00000000000000000000
   */
  sourceId?: string;
  /**
   * @remarks
   * The namespace to watch.
   * 
   * @example
   * default
   */
  watchNamespace?: string;
  static names(): { [key: string]: string } {
    return {
      environmentInfo: 'environmentInfo',
      ingressClass: 'ingressClass',
      k8sClusterInfo: 'k8sClusterInfo',
      overrideIngressIp: 'overrideIngressIp',
      sourceId: 'sourceId',
      watchNamespace: 'watchNamespace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      environmentInfo: ModelApiApiInfoIngressInfoEnvironmentInfo,
      ingressClass: 'string',
      k8sClusterInfo: ModelApiApiInfoIngressInfoK8sClusterInfo,
      overrideIngressIp: 'boolean',
      sourceId: 'string',
      watchNamespace: 'string',
    };
  }

  validate() {
    if(this.environmentInfo && typeof (this.environmentInfo as any).validate === 'function') {
      (this.environmentInfo as any).validate();
    }
    if(this.k8sClusterInfo && typeof (this.k8sClusterInfo as any).validate === 'function') {
      (this.k8sClusterInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModelApiApiInfoModelApiInfoResolvedModelSelection extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the group expansion collection of the current configuration is completely read. The value is true and the array is empty for a completely empty group. The value is false for missing, illegal groups, or read failures. This does not represent the online publication or consumer permission status.
   * 
   * @example
   * true
   */
  complete?: boolean;
  /**
   * @remarks
   * The model identities publicly selected in the current configuration, stably sorted and deduplicated. Logical models retain their own IDs and do not include fallback-only targets or underlying execution cards of logical models. This is an empty array when complete is false, which cannot be interpreted as zero models.
   */
  modelCardIds?: string[];
  static names(): { [key: string]: string } {
    return {
      complete: 'complete',
      modelCardIds: 'modelCardIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      complete: 'boolean',
      modelCardIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.modelCardIds)) {
      $dara.Model.validateArray(this.modelCardIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModelApiApiInfoModelApiInfo extends $dara.Model {
  /**
   * @remarks
   * The save state of the direct supply fallback. A value of false indicates that it is disabled. This only reflects the saved configuration and does not indicate successful publication or activation.
   * 
   * @example
   * false
   */
  directSupplyFallbackEnabled?: boolean;
  /**
   * @remarks
   * The model exposure mode. Only SELECTED is supported in the first phase.
   * 
   * @example
   * SELECTED
   */
  exposureMode?: string;
  /**
   * @remarks
   * The model selection configuration.
   */
  modelSelection?: ModelSelection;
  /**
   * @remarks
   * The read-only collection of public models in the current configuration. The edit source of modelSelection is retained, and the successful online collection is still subject to publishedEndpoints.
   */
  resolvedModelSelection?: ModelApiApiInfoModelApiInfoResolvedModelSelection;
  /**
   * @remarks
   * The routing mode. Only Direct is supported in the first phase.
   * 
   * @example
   * Direct
   */
  routingMode?: string;
  static names(): { [key: string]: string } {
    return {
      directSupplyFallbackEnabled: 'directSupplyFallbackEnabled',
      exposureMode: 'exposureMode',
      modelSelection: 'modelSelection',
      resolvedModelSelection: 'resolvedModelSelection',
      routingMode: 'routingMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      directSupplyFallbackEnabled: 'boolean',
      exposureMode: 'string',
      modelSelection: ModelSelection,
      resolvedModelSelection: ModelApiApiInfoModelApiInfoResolvedModelSelection,
      routingMode: 'string',
    };
  }

  validate() {
    if(this.modelSelection && typeof (this.modelSelection as any).validate === 'function') {
      (this.modelSelection as any).validate();
    }
    if(this.resolvedModelSelection && typeof (this.resolvedModelSelection as any).validate === 'function') {
      (this.resolvedModelSelection as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModelApiApiInfoModelCardRuntimeDiagnostics extends $dara.Model {
  /**
   * @remarks
   * The index of the corresponding deployment configuration.
   * 
   * @example
   * 0
   */
  deployConfigIndex?: number;
  /**
   * @remarks
   * The gateway instance ID.
   * 
   * @example
   * gw-d00000000000000000000
   */
  gatewayId?: string;
  /**
   * @remarks
   * Specifies whether the marker of the deployment configuration is an invalid configuration.
   * 
   * @example
   * true
   */
  invalidConfiguration?: boolean;
  /**
   * @remarks
   * The list of invalidity reasons.
   */
  reasons?: string[];
  static names(): { [key: string]: string } {
    return {
      deployConfigIndex: 'deployConfigIndex',
      gatewayId: 'gatewayId',
      invalidConfiguration: 'invalidConfiguration',
      reasons: 'reasons',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deployConfigIndex: 'number',
      gatewayId: 'string',
      invalidConfiguration: 'boolean',
      reasons: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.reasons)) {
      $dara.Model.validateArray(this.reasons);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModelApiApiInfoPublishedEndpoints extends $dara.Model {
  /**
   * @remarks
   * The name of the successfully published built-in endpoint.
   * 
   * @example
   * model-responses
   */
  endpoint?: string;
  /**
   * @remarks
   * The collection of executable ModelCard IDs successfully published for the path.
   */
  modelCardIds?: string[];
  static names(): { [key: string]: string } {
    return {
      endpoint: 'endpoint',
      modelCardIds: 'modelCardIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endpoint: 'string',
      modelCardIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.modelCardIds)) {
      $dara.Model.validateArray(this.modelCardIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModelApiApiInfoPublishedExecutionEndpointsEntriesFallbacks extends $dara.Model {
  /**
   * @remarks
   * The target path, which is set to /v1/chat/completions only when converting new Messages.
   * 
   * @example
   * /v1/chat/completions
   */
  convertTo?: string;
  /**
   * @remarks
   * The display name of the target.
   * 
   * @example
   * qwen-plus
   */
  name?: string;
  /**
   * @remarks
   * The invocation mode of the last successful publication. Valid values: native, convert. Omitted for legacy targets.
   * 
   * @example
   * convert
   */
  protocolMode?: string;
  /**
   * @remarks
   * The source of the fallback target. Valid values: Explicit, Logical, or Platform.
   * 
   * @example
   * Explicit
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      convertTo: 'convertTo',
      name: 'name',
      protocolMode: 'protocolMode',
      source: 'source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      convertTo: 'string',
      name: 'string',
      protocolMode: 'string',
      source: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModelApiApiInfoPublishedExecutionEndpointsEntriesPrimaryTargets extends $dara.Model {
  /**
   * @remarks
   * The target path, which is set to /v1/chat/completions only when converting new Messages.
   * 
   * @example
   * /v1/chat/completions
   */
  convertTo?: string;
  /**
   * @remarks
   * The display name of the target.
   * 
   * @example
   * qwen-plus
   */
  name?: string;
  /**
   * @remarks
   * The invocation mode of the last successful publication. Valid values: native, convert. Omitted for legacy targets.
   * 
   * @example
   * convert
   */
  protocolMode?: string;
  /**
   * @remarks
   * The Auto slot.
   * 
   * @example
   * standard
   */
  slot?: string;
  /**
   * @remarks
   * The weight of the positive weight target.
   * 
   * @example
   * 80
   */
  weight?: number;
  static names(): { [key: string]: string } {
    return {
      convertTo: 'convertTo',
      name: 'name',
      protocolMode: 'protocolMode',
      slot: 'slot',
      weight: 'weight',
    };
  }

  static types(): { [key: string]: any } {
    return {
      convertTo: 'string',
      name: 'string',
      protocolMode: 'string',
      slot: 'string',
      weight: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModelApiApiInfoPublishedExecutionEndpointsEntriesReasons extends $dara.Model {
  /**
   * @remarks
   * The reason code. Valid values: NotConfigured, BackupFiltered, PrimaryUnavailable, or PolicyUnsupported.
   * 
   * @example
   * BackupFiltered
   */
  code?: string;
  /**
   * @remarks
   * The display name of the filtered fallback.
   * 
   * @example
   * qwen-plus
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModelApiApiInfoPublishedExecutionEndpointsEntries extends $dara.Model {
  /**
   * @remarks
   * The platform tail status. Valid values: Disabled, Unsupported, Appended, or Deduplicated.
   * 
   * @example
   * Appended
   */
  directSupply?: string;
  /**
   * @remarks
   * The public platform tier selected in the last successful publication.
   * 
   * @example
   * aigw/pro
   */
  directSupplyModel?: string;
  /**
   * @remarks
   * The fallback targets ordered by attempt sequence. The platform tail is deduplicated based on existing execution rules.
   */
  fallbacks?: ModelApiApiInfoPublishedExecutionEndpointsEntriesFallbacks[];
  /**
   * @remarks
   * The ID of the selected entry model. Do not use this to infer consumer permissions.
   * 
   * @example
   * msc-d00000000000000000000
   */
  modelCardId?: string;
  /**
   * @remarks
   * The display name of the entry model.
   * 
   * @example
   * my-model
   */
  name?: string;
  /**
   * @remarks
   * The entry policy. Valid values: Direct, Mapping, Weighted, or Auto.
   * 
   * @example
   * Direct
   */
  policy?: string;
  /**
   * @remarks
   * The primary targets or policy candidates, which do not represent the actual hit result of a specific request.
   */
  primaryTargets?: ModelApiApiInfoPublishedExecutionEndpointsEntriesPrimaryTargets[];
  /**
   * @remarks
   * The reasons for being inactive or unconfigured.
   */
  reasons?: ModelApiApiInfoPublishedExecutionEndpointsEntriesReasons[];
  static names(): { [key: string]: string } {
    return {
      directSupply: 'directSupply',
      directSupplyModel: 'directSupplyModel',
      fallbacks: 'fallbacks',
      modelCardId: 'modelCardId',
      name: 'name',
      policy: 'policy',
      primaryTargets: 'primaryTargets',
      reasons: 'reasons',
    };
  }

  static types(): { [key: string]: any } {
    return {
      directSupply: 'string',
      directSupplyModel: 'string',
      fallbacks: { 'type': 'array', 'itemType': ModelApiApiInfoPublishedExecutionEndpointsEntriesFallbacks },
      modelCardId: 'string',
      name: 'string',
      policy: 'string',
      primaryTargets: { 'type': 'array', 'itemType': ModelApiApiInfoPublishedExecutionEndpointsEntriesPrimaryTargets },
      reasons: { 'type': 'array', 'itemType': ModelApiApiInfoPublishedExecutionEndpointsEntriesReasons },
    };
  }

  validate() {
    if(Array.isArray(this.fallbacks)) {
      $dara.Model.validateArray(this.fallbacks);
    }
    if(Array.isArray(this.primaryTargets)) {
      $dara.Model.validateArray(this.primaryTargets);
    }
    if(Array.isArray(this.reasons)) {
      $dara.Model.validateArray(this.reasons);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModelApiApiInfoPublishedExecutionEndpoints extends $dara.Model {
  /**
   * @remarks
   * The endpoint type. Valid values: standard and passthrough.
   * 
   * @example
   * standard
   */
  deliveryMode?: string;
  /**
   * @remarks
   * The name of the built-in endpoint.
   * 
   * @example
   * create-chat-completion
   */
  endpoint?: string;
  /**
   * @remarks
   * The entry models and exclusions under the endpoint.
   */
  entries?: ModelApiApiInfoPublishedExecutionEndpointsEntries[];
  static names(): { [key: string]: string } {
    return {
      deliveryMode: 'deliveryMode',
      endpoint: 'endpoint',
      entries: 'entries',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deliveryMode: 'string',
      endpoint: 'string',
      entries: { 'type': 'array', 'itemType': ModelApiApiInfoPublishedExecutionEndpointsEntries },
    };
  }

  validate() {
    if(Array.isArray(this.entries)) {
      $dara.Model.validateArray(this.entries);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModelApiApiInfoPublishedExecution extends $dara.Model {
  /**
   * @remarks
   * The published endpoints.
   */
  endpoints?: ModelApiApiInfoPublishedExecutionEndpoints[];
  /**
   * @remarks
   * The availability status of the most recent successful publishing result. Valid values: Available, NeverPublished, Offline, and Unknown.
   * 
   * @example
   * Available
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      endpoints: 'endpoints',
      state: 'state',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endpoints: { 'type': 'array', 'itemType': ModelApiApiInfoPublishedExecutionEndpoints },
      state: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.endpoints)) {
      $dara.Model.validateArray(this.endpoints);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModelApiApiInfo extends $dara.Model {
  /**
   * @remarks
   * The collection of agent protocols for the model API.
   */
  agentProtocols?: string[];
  /**
   * @remarks
   * The API base path.
   * 
   * @example
   * /v1
   */
  basePath?: string;
  /**
   * @remarks
   * The read-only association identifier for creation requests. Returned only within approximately 24 hours after the first persistence upon successful authentication and when uniquely associated with the same instance. Omitted for historical, expired, or ambiguous cases. Do not use this to determine whether publishing or authorization succeeded, and it does not replace idempotent creation records.
   * 
   * @example
   * b1907ca4-952c-4c5f-8d1f-0aa6ae339c96
   */
  creationClientToken?: string;
  /**
   * @remarks
   * The read-only and optional deletion status of the new model API. Deleting indicates that the deletion request is accepted but not yet completed. DeleteFailed indicates that the background deletion failed, and you can retry the DeleteModelApi operation with the original clientToken. This field is not returned for normal publishing and historical offlining. The absence of this field does not indicate that the deletion is complete.
   * 
   * @example
   * Deleting
   */
  deleteStatus?: string;
  /**
   * @remarks
   * The publication status of the API operation.
   * 
   * @example
   * {"example-scope":{"deployedCnt":1,"cnt":1}}
   */
  deployCntMap?: { [key: string]: ModelApiApiInfoDeployCntMapValue };
  /**
   * @remarks
   * The read-only reason for publishing or deletion failure.
   * 
   * @example
   * The model configuration is unavailable
   */
  deployErrorMessage?: string;
  /**
   * @remarks
   * The API description.
   * 
   * @example
   * Model API for business integration
   */
  description?: string;
  /**
   * @remarks
   * The selected domain IDs.
   */
  domainIds?: string[];
  /**
   * @remarks
   * The read-only domain name details and default domain name flag.
   */
  domainInfos?: ModelApiDomainInfo[];
  /**
   * @remarks
   * Specifies whether to enable authentication.
   * 
   * @example
   * true
   */
  enableAuth?: boolean;
  /**
   * @remarks
   * The read-only default environment ID of the bound instance.
   * 
   * @example
   * env-d00000000000000000000
   */
  environmentId?: string;
  /**
   * @remarks
   * The ID of the gateway instance to which the API belongs.
   * 
   * @example
   * gw-d00000000000000000000
   */
  gatewayId?: string;
  /**
   * @remarks
   * The read-only information of the bound instance.
   */
  gatewayInfo?: GatewayInfo;
  /**
   * @remarks
   * The model API ID.
   * 
   * @example
   * api-xxx
   */
  httpApiId?: string;
  /**
   * @remarks
   * The HTTP ingress API information.
   */
  ingressInfo?: ModelApiApiInfoIngressInfo;
  /**
   * @remarks
   * The public selection information of the model API.
   */
  modelApiInfo?: ModelApiApiInfoModelApiInfo;
  /**
   * @remarks
   * The read-only runtime diagnostics information of the model card, derived from the original markers of the deployment configuration. This is used only for the readability and diagnosability of abnormal drafts.
   */
  modelCardRuntimeDiagnostics?: ModelApiApiInfoModelCardRuntimeDiagnostics[];
  /**
   * @remarks
   * The model category of the model API.
   * 
   * @example
   * Text
   */
  modelCategory?: string;
  /**
   * @remarks
   * The API name.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * The inline configurations for AI request logs and AI security protection.
   */
  policyConfigs?: ModelApiPolicyConfig[];
  /**
   * @remarks
   * The list of API protocols.
   */
  protocols?: string[];
  /**
   * @remarks
   * The read-only collection of successfully published path-specific executable models. This collection is empty when the snapshot is missing and does not represent consumer permissions.
   */
  publishedEndpoints?: ModelApiApiInfoPublishedEndpoints[];
  /**
   * @remarks
   * The read-only execution rules of the most recent successful publishing. Fallback order is not inferred when historical evidence is missing.
   */
  publishedExecution?: ModelApiApiInfoPublishedExecution;
  /**
   * @remarks
   * The resource group ID.
   * 
   * @example
   * rg-xxx
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The publishing status on the bound instance. In the new version, Undeploying indicates that deletion is in progress, and UndeployFailed indicates that deletion failed. Refer to deleteStatus to determine whether the operation is a deletion.
   * 
   * @example
   * Deployed
   */
  status?: string;
  /**
   * @remarks
   * The API type.
   * 
   * @example
   * LLM
   */
  type?: string;
  /**
   * @remarks
   * The API versioning information.
   */
  versionInfo?: HttpApiVersionInfo;
  static names(): { [key: string]: string } {
    return {
      agentProtocols: 'agentProtocols',
      basePath: 'basePath',
      creationClientToken: 'creationClientToken',
      deleteStatus: 'deleteStatus',
      deployCntMap: 'deployCntMap',
      deployErrorMessage: 'deployErrorMessage',
      description: 'description',
      domainIds: 'domainIds',
      domainInfos: 'domainInfos',
      enableAuth: 'enableAuth',
      environmentId: 'environmentId',
      gatewayId: 'gatewayId',
      gatewayInfo: 'gatewayInfo',
      httpApiId: 'httpApiId',
      ingressInfo: 'ingressInfo',
      modelApiInfo: 'modelApiInfo',
      modelCardRuntimeDiagnostics: 'modelCardRuntimeDiagnostics',
      modelCategory: 'modelCategory',
      name: 'name',
      policyConfigs: 'policyConfigs',
      protocols: 'protocols',
      publishedEndpoints: 'publishedEndpoints',
      publishedExecution: 'publishedExecution',
      resourceGroupId: 'resourceGroupId',
      status: 'status',
      type: 'type',
      versionInfo: 'versionInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentProtocols: { 'type': 'array', 'itemType': 'string' },
      basePath: 'string',
      creationClientToken: 'string',
      deleteStatus: 'string',
      deployCntMap: { 'type': 'map', 'keyType': 'string', 'valueType': ModelApiApiInfoDeployCntMapValue },
      deployErrorMessage: 'string',
      description: 'string',
      domainIds: { 'type': 'array', 'itemType': 'string' },
      domainInfos: { 'type': 'array', 'itemType': ModelApiDomainInfo },
      enableAuth: 'boolean',
      environmentId: 'string',
      gatewayId: 'string',
      gatewayInfo: GatewayInfo,
      httpApiId: 'string',
      ingressInfo: ModelApiApiInfoIngressInfo,
      modelApiInfo: ModelApiApiInfoModelApiInfo,
      modelCardRuntimeDiagnostics: { 'type': 'array', 'itemType': ModelApiApiInfoModelCardRuntimeDiagnostics },
      modelCategory: 'string',
      name: 'string',
      policyConfigs: { 'type': 'array', 'itemType': ModelApiPolicyConfig },
      protocols: { 'type': 'array', 'itemType': 'string' },
      publishedEndpoints: { 'type': 'array', 'itemType': ModelApiApiInfoPublishedEndpoints },
      publishedExecution: ModelApiApiInfoPublishedExecution,
      resourceGroupId: 'string',
      status: 'string',
      type: 'string',
      versionInfo: HttpApiVersionInfo,
    };
  }

  validate() {
    if(Array.isArray(this.agentProtocols)) {
      $dara.Model.validateArray(this.agentProtocols);
    }
    if(this.deployCntMap) {
      $dara.Model.validateMap(this.deployCntMap);
    }
    if(Array.isArray(this.domainIds)) {
      $dara.Model.validateArray(this.domainIds);
    }
    if(Array.isArray(this.domainInfos)) {
      $dara.Model.validateArray(this.domainInfos);
    }
    if(this.gatewayInfo && typeof (this.gatewayInfo as any).validate === 'function') {
      (this.gatewayInfo as any).validate();
    }
    if(this.ingressInfo && typeof (this.ingressInfo as any).validate === 'function') {
      (this.ingressInfo as any).validate();
    }
    if(this.modelApiInfo && typeof (this.modelApiInfo as any).validate === 'function') {
      (this.modelApiInfo as any).validate();
    }
    if(Array.isArray(this.modelCardRuntimeDiagnostics)) {
      $dara.Model.validateArray(this.modelCardRuntimeDiagnostics);
    }
    if(Array.isArray(this.policyConfigs)) {
      $dara.Model.validateArray(this.policyConfigs);
    }
    if(Array.isArray(this.protocols)) {
      $dara.Model.validateArray(this.protocols);
    }
    if(Array.isArray(this.publishedEndpoints)) {
      $dara.Model.validateArray(this.publishedEndpoints);
    }
    if(this.publishedExecution && typeof (this.publishedExecution as any).validate === 'function') {
      (this.publishedExecution as any).validate();
    }
    if(this.versionInfo && typeof (this.versionInfo as any).validate === 'function') {
      (this.versionInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

