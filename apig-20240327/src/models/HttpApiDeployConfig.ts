// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { GatewayInfo } from "./GatewayInfo";
import { HttpApiMockContract } from "./HttpApiMockContract";
import { HttpApiPolicyConfigs } from "./HttpApiPolicyConfigs";
import { Backend } from "./Backend";
import { TaskDifficultyRouting } from "./TaskDifficultyRouting";
import { TaskScenarioRouting } from "./TaskScenarioRouting";
import { HttpApiBackendMatchConditions } from "./HttpApiBackendMatchConditions";


export class HttpApiDeployConfigCustomDomainInfos extends $dara.Model {
  /**
   * @remarks
   * The domain ID.
   * 
   * @example
   * d-cshee6dlhtgk******
   */
  domainId?: string;
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * hello-server.com
   */
  name?: string;
  /**
   * @remarks
   * The protocol.
   * 
   * @example
   * HTTP
   */
  protocol?: string;
  static names(): { [key: string]: string } {
    return {
      domainId: 'domainId',
      name: 'name',
      protocol: 'protocol',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainId: 'string',
      name: 'string',
      protocol: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class HttpApiDeployConfigDfpConfig extends $dara.Model {
  /**
   * @remarks
   * The imported ExtProc gRPC service ID. This is required when creating a REST operation or ModelAPI. During an update, it must match the service currently bound to the resource.
   * 
   * @example
   * svc-cr8k0udlhtgt80sh7png
   */
  serviceId?: string;
  static names(): { [key: string]: string } {
    return {
      serviceId: 'serviceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      serviceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class HttpApiDeployConfigEnvDomainInfos extends $dara.Model {
  /**
   * @remarks
   * The domain ID.
   * 
   * @example
   * d-env-xxx
   */
  domainId?: string;
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * api.example.com
   */
  name?: string;
  /**
   * @remarks
   * The protocol.
   * 
   * @example
   * HTTPS
   */
  protocol?: string;
  static names(): { [key: string]: string } {
    return {
      domainId: 'domainId',
      name: 'name',
      protocol: 'protocol',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainId: 'string',
      name: 'string',
      protocol: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class HttpApiDeployConfigServiceConfigsObservabilityRouteConfig extends $dara.Model {
  /**
   * @remarks
   * The routing mode.
   * 
   * @example
   * LeastBusy
   */
  mode?: string;
  /**
   * @remarks
   * The queue size.
   * 
   * @example
   * 100
   */
  queueSize?: number;
  /**
   * @remarks
   * The maximum traffic proportion for a single service.
   * 
   * @example
   * 0.8
   */
  rateLimit?: number;
  static names(): { [key: string]: string } {
    return {
      mode: 'mode',
      queueSize: 'queueSize',
      rateLimit: 'rateLimit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mode: 'string',
      queueSize: 'number',
      rateLimit: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class HttpApiDeployConfigServiceConfigs extends $dara.Model {
  /**
   * @remarks
   * The capability tier for intelligent routing candidates. Specify this only when the publish scenario is AiAutoRouter. Valid values: economy, standard, and premium.
   * 
   * @example
   * standard
   */
  capabilityTier?: string;
  /**
   * @remarks
   * The gateway service ID.
   * 
   * @example
   * gw-svc-abc123
   */
  gatewayServiceId?: string;
  /**
   * @remarks
   * The intent code.
   * 
   * @example
   * INQUIRY
   */
  intentCode?: string;
  /**
   * @remarks
   * The matching conditions.
   */
  match?: HttpApiBackendMatchConditions;
  /**
   * @remarks
   * The model name.
   * 
   * @example
   * qwen-max
   */
  modelName?: string;
  /**
   * @remarks
   * The model name matching rule.
   * 
   * @example
   * qwen-*
   */
  modelNamePattern?: string;
  /**
   * @remarks
   * The multi-service routing strategy type.
   * 
   * @example
   * ByWeight
   */
  multiServiceRouteStrategy?: string;
  /**
   * @remarks
   * The service display name.
   * 
   * @example
   * Qwen-Max-Service
   */
  name?: string;
  /**
   * @remarks
   * The observability metric routing configuration.
   * 
   * **if can be null:**
   * true
   */
  observabilityRouteConfig?: HttpApiDeployConfigServiceConfigsObservabilityRouteConfig;
  /**
   * @remarks
   * The service port number.
   * 
   * @example
   * 80
   */
  port?: number;
  /**
   * @remarks
   * The service protocol (HTTP/HTTPS).
   * 
   * @example
   * HTTP
   */
  protocol?: string;
  /**
   * @remarks
   * The service ID.
   * 
   * @example
   * svc-xxx
   */
  serviceId?: string;
  /**
   * @remarks
   * The service version tag.
   * 
   * @example
   * V2
   */
  version?: string;
  /**
   * @remarks
   * The service weight.
   * 
   * @example
   * 100
   */
  weight?: number;
  static names(): { [key: string]: string } {
    return {
      capabilityTier: 'capabilityTier',
      gatewayServiceId: 'gatewayServiceId',
      intentCode: 'intentCode',
      match: 'match',
      modelName: 'modelName',
      modelNamePattern: 'modelNamePattern',
      multiServiceRouteStrategy: 'multiServiceRouteStrategy',
      name: 'name',
      observabilityRouteConfig: 'observabilityRouteConfig',
      port: 'port',
      protocol: 'protocol',
      serviceId: 'serviceId',
      version: 'version',
      weight: 'weight',
    };
  }

  static types(): { [key: string]: any } {
    return {
      capabilityTier: 'string',
      gatewayServiceId: 'string',
      intentCode: 'string',
      match: HttpApiBackendMatchConditions,
      modelName: 'string',
      modelNamePattern: 'string',
      multiServiceRouteStrategy: 'string',
      name: 'string',
      observabilityRouteConfig: HttpApiDeployConfigServiceConfigsObservabilityRouteConfig,
      port: 'number',
      protocol: 'string',
      serviceId: 'string',
      version: 'string',
      weight: 'number',
    };
  }

  validate() {
    if(this.match && typeof (this.match as any).validate === 'function') {
      (this.match as any).validate();
    }
    if(this.observabilityRouteConfig && typeof (this.observabilityRouteConfig as any).validate === 'function') {
      (this.observabilityRouteConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class HttpApiDeployConfigSubDomains extends $dara.Model {
  /**
   * @remarks
   * The domain ID.
   * 
   * @example
   * d-csmn42um******
   */
  domainId?: string;
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * The network type.
   * 
   * @example
   * Intranet
   */
  networkType?: string;
  /**
   * @remarks
   * The protocol.
   * 
   * @example
   * HTTP
   */
  protocol?: string;
  static names(): { [key: string]: string } {
    return {
      domainId: 'domainId',
      name: 'name',
      networkType: 'networkType',
      protocol: 'protocol',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainId: 'string',
      name: 'string',
      networkType: 'string',
      protocol: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class HttpApiDeployConfig extends $dara.Model {
  /**
   * @remarks
   * The intelligent routing subtype. TaskDifficulty routes by task difficulty, and TaskScenario routes by task scenario. If this field is omitted during creation, task difficulty is used. If omitted during an update to an existing API, the saved value is retained.
   * 
   * @example
   * TaskScenario
   */
  aiAutoRouterSubtype?: string;
  /**
   * @remarks
   * Specifies whether to deploy automatically.
   * 
   * @example
   * true
   */
  autoDeploy?: boolean;
  /**
   * @remarks
   * The publish scenario.
   * 
   * @example
   * SingleService
   */
  backendScene?: string;
  /**
   * @remarks
   * The list of built-in route names.
   */
  builtinRouteNames?: string[];
  /**
   * @remarks
   * The list of custom domain IDs.
   */
  customDomainIds?: string[];
  /**
   * @remarks
   * The list of custom domain content.
   */
  customDomainInfos?: HttpApiDeployConfigCustomDomainInfos[];
  /**
   * @remarks
   * The combination of fixed dynamic forwarding and ExtProc. For REST APIs, this is submitted in the deployConfigs of the operation. For ModelAPIs, this is submitted in the deployConfigs of the API. When creating either, both gatewayId and dfpConfig.serviceId must be submitted in the same configuration item. The server verifies that the gateway and service belong to the same entity and determines the default environment and backend. GetHttpApiOperation, ListHttpApiOperations, GetHttpApi, and ListHttpApis return the entire object only when the corresponding resource is precisely mounted with the plugin bound to the current gateway. API-level configurations for standard HTTP APIs do not support this field.
   */
  dfpConfig?: HttpApiDeployConfigDfpConfig;
  /**
   * @remarks
   * Specifies whether to enable gateway system models. This takes effect only when the publish scenario is AiAutoRouter. Default value: false. This field is used for backward compatibility with older clients. If systemModelTiers is not submitted, true indicates that all three tiers of system models are enabled, and false indicates that none are enabled.
   * 
   * @example
   * true
   */
  enableSystemModels?: boolean;
  /**
   * @remarks
   * The list of environment domain IDs. If not provided, all environment domains are bound. An empty array indicates that no environment domains are bound.
   */
  envDomainIds?: string[];
  /**
   * @remarks
   * The list of environment domain names.
   */
  envDomainInfos?: HttpApiDeployConfigEnvDomainInfos[];
  /**
   * @remarks
   * The environment ID.
   * 
   * @example
   * env-xxx
   * 
   * @deprecated
   */
  environmentId?: string;
  /**
   * @remarks
   * The gateway instance ID.
   * 
   * @example
   * gw-xx
   */
  gatewayId?: string;
  /**
   * @remarks
   * The gateway information.
   * 
   * **if can be null:**
   * true
   */
  gatewayInfo?: GatewayInfo;
  /**
   * @remarks
   * The gateway type.
   * 
   * @example
   * API
   */
  gatewayType?: string;
  /**
   * @remarks
   * The mock configuration.
   * 
   * **if can be null:**
   * true
   */
  mock?: HttpApiMockContract;
  /**
   * @remarks
   * The list of policy configurations.
   */
  policyConfigs?: HttpApiPolicyConfigs[];
  /**
   * @remarks
   * The current online routing mode for REST APIs. ordinary indicates operation-by-operation routing, and compressed indicates single-prefix routing for the API. This field is not returned for non-REST APIs.
   * 
   * @example
   * ordinary
   */
  restApiRouteMode?: string;
  /**
   * @remarks
   * The backend service information.
   * 
   * **if can be null:**
   * true
   */
  routeBackend?: Backend;
  /**
   * @remarks
   * The list of service configurations.
   */
  serviceConfigs?: HttpApiDeployConfigServiceConfigs[];
  /**
   * @remarks
   * The list of subdomains.
   */
  subDomains?: HttpApiDeployConfigSubDomains[];
  /**
   * @remarks
   * The collection of explicitly enabled gateway system model capability tiers. This takes effect only when the publish scenario is AiAutoRouter. Valid values: economy, standard, and premium. An explicitly empty array indicates that no system models are enabled.
   * 
   * @example
   * ["economy","standard","premium"]
   */
  systemModelTiers?: string[];
  /**
   * @remarks
   * The three-tier target configuration by task difficulty. This applies only to dedicated instances that support this capability and have only Chat enabled. If the entire item is omitted during an update, the original configuration is retained.
   */
  taskDifficultyRouting?: TaskDifficultyRouting;
  /**
   * @remarks
   * The routing configuration by task scenario. This includes up to 10 customer categories and one required fallback model.
   */
  taskScenarioRouting?: TaskScenarioRouting;
  static names(): { [key: string]: string } {
    return {
      aiAutoRouterSubtype: 'aiAutoRouterSubtype',
      autoDeploy: 'autoDeploy',
      backendScene: 'backendScene',
      builtinRouteNames: 'builtinRouteNames',
      customDomainIds: 'customDomainIds',
      customDomainInfos: 'customDomainInfos',
      dfpConfig: 'dfpConfig',
      enableSystemModels: 'enableSystemModels',
      envDomainIds: 'envDomainIds',
      envDomainInfos: 'envDomainInfos',
      environmentId: 'environmentId',
      gatewayId: 'gatewayId',
      gatewayInfo: 'gatewayInfo',
      gatewayType: 'gatewayType',
      mock: 'mock',
      policyConfigs: 'policyConfigs',
      restApiRouteMode: 'restApiRouteMode',
      routeBackend: 'routeBackend',
      serviceConfigs: 'serviceConfigs',
      subDomains: 'subDomains',
      systemModelTiers: 'systemModelTiers',
      taskDifficultyRouting: 'taskDifficultyRouting',
      taskScenarioRouting: 'taskScenarioRouting',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aiAutoRouterSubtype: 'string',
      autoDeploy: 'boolean',
      backendScene: 'string',
      builtinRouteNames: { 'type': 'array', 'itemType': 'string' },
      customDomainIds: { 'type': 'array', 'itemType': 'string' },
      customDomainInfos: { 'type': 'array', 'itemType': HttpApiDeployConfigCustomDomainInfos },
      dfpConfig: HttpApiDeployConfigDfpConfig,
      enableSystemModels: 'boolean',
      envDomainIds: { 'type': 'array', 'itemType': 'string' },
      envDomainInfos: { 'type': 'array', 'itemType': HttpApiDeployConfigEnvDomainInfos },
      environmentId: 'string',
      gatewayId: 'string',
      gatewayInfo: GatewayInfo,
      gatewayType: 'string',
      mock: HttpApiMockContract,
      policyConfigs: { 'type': 'array', 'itemType': HttpApiPolicyConfigs },
      restApiRouteMode: 'string',
      routeBackend: Backend,
      serviceConfigs: { 'type': 'array', 'itemType': HttpApiDeployConfigServiceConfigs },
      subDomains: { 'type': 'array', 'itemType': HttpApiDeployConfigSubDomains },
      systemModelTiers: { 'type': 'array', 'itemType': 'string' },
      taskDifficultyRouting: TaskDifficultyRouting,
      taskScenarioRouting: TaskScenarioRouting,
    };
  }

  validate() {
    if(Array.isArray(this.builtinRouteNames)) {
      $dara.Model.validateArray(this.builtinRouteNames);
    }
    if(Array.isArray(this.customDomainIds)) {
      $dara.Model.validateArray(this.customDomainIds);
    }
    if(Array.isArray(this.customDomainInfos)) {
      $dara.Model.validateArray(this.customDomainInfos);
    }
    if(this.dfpConfig && typeof (this.dfpConfig as any).validate === 'function') {
      (this.dfpConfig as any).validate();
    }
    if(Array.isArray(this.envDomainIds)) {
      $dara.Model.validateArray(this.envDomainIds);
    }
    if(Array.isArray(this.envDomainInfos)) {
      $dara.Model.validateArray(this.envDomainInfos);
    }
    if(this.gatewayInfo && typeof (this.gatewayInfo as any).validate === 'function') {
      (this.gatewayInfo as any).validate();
    }
    if(this.mock && typeof (this.mock as any).validate === 'function') {
      (this.mock as any).validate();
    }
    if(Array.isArray(this.policyConfigs)) {
      $dara.Model.validateArray(this.policyConfigs);
    }
    if(this.routeBackend && typeof (this.routeBackend as any).validate === 'function') {
      (this.routeBackend as any).validate();
    }
    if(Array.isArray(this.serviceConfigs)) {
      $dara.Model.validateArray(this.serviceConfigs);
    }
    if(Array.isArray(this.subDomains)) {
      $dara.Model.validateArray(this.subDomains);
    }
    if(Array.isArray(this.systemModelTiers)) {
      $dara.Model.validateArray(this.systemModelTiers);
    }
    if(this.taskDifficultyRouting && typeof (this.taskDifficultyRouting as any).validate === 'function') {
      (this.taskDifficultyRouting as any).validate();
    }
    if(this.taskScenarioRouting && typeof (this.taskScenarioRouting as any).validate === 'function') {
      (this.taskScenarioRouting as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

