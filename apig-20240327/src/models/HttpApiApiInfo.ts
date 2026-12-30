// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AuthConfig } from "./AuthConfig";
import { HttpApiApiInfoDeployCntMapValue } from "./HttpApiApiInfoDeployCntMapValue";
import { HttpApiDeployConfig } from "./HttpApiDeployConfig";
import { HttpApiVersionInfo } from "./HttpApiVersionInfo";
import { HttpApiDomainInfo } from "./HttpApiDomainInfo";
import { HttpApiBackendMatchConditions } from "./HttpApiBackendMatchConditions";


export class HttpApiApiInfoEnvironmentsGatewayInfo extends $dara.Model {
  /**
   * @remarks
   * The gateway instance edition. Valid values: Professional, Serverless, MultiTenantServerless, and Unknown.
   * 
   * @example
   * MultiTenantServerless
   */
  gatewayEdition?: string;
  /**
   * @remarks
   * The gateway instance ID.
   * 
   * @example
   * gw-xxx
   */
  gatewayId?: string;
  /**
   * @remarks
   * The gateway instance name.
   * 
   * @example
   * test
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayEdition: 'gatewayEdition',
      gatewayId: 'gatewayId',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayEdition: 'string',
      gatewayId: 'string',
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

export class HttpApiApiInfoEnvironmentsPublishedDomains extends $dara.Model {
  /**
   * @remarks
   * The domain name ID. This parameter is not returned if it cannot be mapped to an existing domain name record.
   * 
   * @example
   * d-xxx
   */
  domainId?: string;
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * www.example.com
   */
  name?: string;
  /**
   * @remarks
   * The network type. Valid values: Internet and Intranet. This parameter is returned only for the default domain name of the environment.
   * 
   * @example
   * Internet
   */
  networkType?: string;
  /**
   * @remarks
   * The access protocol. Valid values: HTTP and HTTPS.
   * 
   * @example
   * HTTPS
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

export class HttpApiApiInfoEnvironmentsServiceConfigs extends $dara.Model {
  /**
   * @remarks
   * The service ID.
   * 
   * @example
   * gs-xxx
   */
  gatewayServiceId?: string;
  /**
   * @remarks
   * The matching condition.
   */
  match?: HttpApiBackendMatchConditions;
  /**
   * @remarks
   * The service name.
   * 
   * @example
   * demo-service
   */
  name?: string;
  /**
   * @remarks
   * The service port.
   * 
   * @example
   * 8080
   */
  port?: string;
  /**
   * @remarks
   * The protocol.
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
   * The service version.
   * 
   * @example
   * v1
   */
  version?: string;
  /**
   * @remarks
   * The weight.
   * 
   * @example
   * 100
   */
  weight?: number;
  static names(): { [key: string]: string } {
    return {
      gatewayServiceId: 'gatewayServiceId',
      match: 'match',
      name: 'name',
      port: 'port',
      protocol: 'protocol',
      serviceId: 'serviceId',
      version: 'version',
      weight: 'weight',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayServiceId: 'string',
      match: HttpApiBackendMatchConditions,
      name: 'string',
      port: 'string',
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
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class HttpApiApiInfoEnvironmentsSubDomains extends $dara.Model {
  /**
   * @remarks
   * The domain name ID.
   * 
   * @example
   * d-xxx
   */
  domainId?: string;
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * www.example.com
   */
  name?: string;
  /**
   * @remarks
   * The network type.
   * 
   * @example
   * Internet
   */
  networkType?: string;
  /**
   * @remarks
   * The access protocol.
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

export class HttpApiApiInfoEnvironments extends $dara.Model {
  /**
   * @remarks
   * The environment alias.
   * 
   * @example
   * test
   */
  alias?: string;
  /**
   * @remarks
   * The API deployment instance ID. This is returned only for REST APIs. Each deployment within the same gateway has a unique ID.
   * 
   * @example
   * ai-xxx
   */
  apiInstanceId?: string;
  /**
   * @remarks
   * The deployment scenario.
   * 
   * @example
   * SingleService
   */
  backendScene?: string;
  /**
   * @remarks
   * The backend type.
   * 
   * @example
   * Service
   */
  backendType?: string;
  /**
   * @remarks
   * The ID of the API revision used in the current deployment. This parameter is not returned if no revision exists.
   * 
   * @example
   * apr-xxx
   */
  currentRevisionId?: string;
  /**
   * @remarks
   * The custom domain name information.
   */
  customDomains?: HttpApiDomainInfo[];
  /**
   * @remarks
   * The cause of the most recent deployment failure.
   * 
   * @example
   * service not found
   */
  deployErrorMessage?: string;
  /**
   * @remarks
   * The deployment status of the API in the current environment.
   * 
   * @example
   * Deployed
   */
  deployStatus?: string;
  /**
   * @remarks
   * The environment ID.
   * 
   * @example
   * env-xxx
   */
  environmentId?: string;
  /**
   * @remarks
   * The gateway instance information for the current environment.
   */
  gatewayInfo?: HttpApiApiInfoEnvironmentsGatewayInfo;
  /**
   * @remarks
   * The environment name.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * The domain names actually published in the current deployment. An empty array indicates that no domain names are published. If this parameter is not returned, the domain names cannot be obtained.
   */
  publishedDomains?: HttpApiApiInfoEnvironmentsPublishedDomains[];
  /**
   * @remarks
   * The existing service configuration.
   */
  serviceConfigs?: HttpApiApiInfoEnvironmentsServiceConfigs[];
  /**
   * @remarks
   * The list of default domain names for the environment.
   */
  subDomains?: HttpApiApiInfoEnvironmentsSubDomains[];
  /**
   * @remarks
   * Specifies whether to display only the default domain names of the environment that are successfully published. If this parameter is set to true and no default domain name is returned, it indicates that no default entry is published. If this parameter is not returned, the original semantics of candidate domain names for the environment apply.
   * 
   * @example
   * true
   */
  subDomainsPublished?: boolean;
  static names(): { [key: string]: string } {
    return {
      alias: 'alias',
      apiInstanceId: 'apiInstanceId',
      backendScene: 'backendScene',
      backendType: 'backendType',
      currentRevisionId: 'currentRevisionId',
      customDomains: 'customDomains',
      deployErrorMessage: 'deployErrorMessage',
      deployStatus: 'deployStatus',
      environmentId: 'environmentId',
      gatewayInfo: 'gatewayInfo',
      name: 'name',
      publishedDomains: 'publishedDomains',
      serviceConfigs: 'serviceConfigs',
      subDomains: 'subDomains',
      subDomainsPublished: 'subDomainsPublished',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alias: 'string',
      apiInstanceId: 'string',
      backendScene: 'string',
      backendType: 'string',
      currentRevisionId: 'string',
      customDomains: { 'type': 'array', 'itemType': HttpApiDomainInfo },
      deployErrorMessage: 'string',
      deployStatus: 'string',
      environmentId: 'string',
      gatewayInfo: HttpApiApiInfoEnvironmentsGatewayInfo,
      name: 'string',
      publishedDomains: { 'type': 'array', 'itemType': HttpApiApiInfoEnvironmentsPublishedDomains },
      serviceConfigs: { 'type': 'array', 'itemType': HttpApiApiInfoEnvironmentsServiceConfigs },
      subDomains: { 'type': 'array', 'itemType': HttpApiApiInfoEnvironmentsSubDomains },
      subDomainsPublished: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.customDomains)) {
      $dara.Model.validateArray(this.customDomains);
    }
    if(this.gatewayInfo && typeof (this.gatewayInfo as any).validate === 'function') {
      (this.gatewayInfo as any).validate();
    }
    if(Array.isArray(this.publishedDomains)) {
      $dara.Model.validateArray(this.publishedDomains);
    }
    if(Array.isArray(this.serviceConfigs)) {
      $dara.Model.validateArray(this.serviceConfigs);
    }
    if(Array.isArray(this.subDomains)) {
      $dara.Model.validateArray(this.subDomains);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class HttpApiApiInfoIngressInfoEnvironmentInfo extends $dara.Model {
  /**
   * @remarks
   * The environment ID.
   * 
   * @example
   * env-xxx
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

export class HttpApiApiInfoIngressInfoK8sClusterInfo extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * 
   * @example
   * ca435c77cba1547cca9311957bcxxxxxx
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

export class HttpApiApiInfoIngressInfo extends $dara.Model {
  /**
   * @remarks
   * The environment context.
   */
  environmentInfo?: HttpApiApiInfoIngressInfoEnvironmentInfo;
  /**
   * @remarks
   * The Ingress class to listen on.
   * 
   * @example
   * mse
   */
  ingressClass?: string;
  /**
   * @remarks
   * The Kubernetes cluster information.
   */
  k8sClusterInfo?: HttpApiApiInfoIngressInfoK8sClusterInfo;
  /**
   * @remarks
   * Specifies whether to update the address in the Ingress status.
   * 
   * @example
   * true
   */
  overrideIngressIp?: boolean;
  /**
   * @remarks
   * The source ID.
   * 
   * @example
   * src-xxx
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
      environmentInfo: HttpApiApiInfoIngressInfoEnvironmentInfo,
      ingressClass: 'string',
      k8sClusterInfo: HttpApiApiInfoIngressInfoK8sClusterInfo,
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

export class HttpApiApiInfo extends $dara.Model {
  /**
   * @remarks
   * The list of agent protocols.
   */
  agentProtocols?: string[];
  /**
   * @remarks
   * The list of AI protocols.
   */
  aiProtocols?: string[];
  /**
   * @remarks
   * The authentication configuration.
   */
  authConfig?: AuthConfig;
  /**
   * @remarks
   * The base path of the API.
   * 
   * @example
   * /v1
   */
  basePath?: string;
  /**
   * @remarks
   * The publishing status of API operations.
   */
  deployCntMap?: { [key: string]: HttpApiApiInfoDeployCntMapValue };
  /**
   * @remarks
   * The list of API deployment configurations.
   */
  deployConfigs?: HttpApiDeployConfig[];
  /**
   * @remarks
   * The description of the API.
   * 
   * @example
   * Test-only API
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether authentication is enabled.
   * 
   * @example
   * true
   */
  enableAuth?: boolean;
  /**
   * @remarks
   * The publish environment context of the API.
   */
  environments?: HttpApiApiInfoEnvironments[];
  /**
   * @remarks
   * The ID of the gateway instance to which the API belongs.
   * 
   * @example
   * gw-cpv4sqdl****
   */
  gatewayId?: string;
  /**
   * @remarks
   * The ID of the HTTP API.
   * 
   * @example
   * api-xxx
   */
  httpApiId?: string;
  /**
   * @remarks
   * The information about the HTTP Ingress API.
   */
  ingressInfo?: HttpApiApiInfoIngressInfo;
  /**
   * @remarks
   * The model category.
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
   * The list of API protocols.
   */
  protocols?: string[];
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
   * The API type.
   * 
   * @example
   * Rest
   */
  type?: string;
  /**
   * @remarks
   * The versioning information of the API.
   */
  versionInfo?: HttpApiVersionInfo;
  static names(): { [key: string]: string } {
    return {
      agentProtocols: 'agentProtocols',
      aiProtocols: 'aiProtocols',
      authConfig: 'authConfig',
      basePath: 'basePath',
      deployCntMap: 'deployCntMap',
      deployConfigs: 'deployConfigs',
      description: 'description',
      enableAuth: 'enableAuth',
      environments: 'environments',
      gatewayId: 'gatewayId',
      httpApiId: 'httpApiId',
      ingressInfo: 'ingressInfo',
      modelCategory: 'modelCategory',
      name: 'name',
      protocols: 'protocols',
      resourceGroupId: 'resourceGroupId',
      type: 'type',
      versionInfo: 'versionInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentProtocols: { 'type': 'array', 'itemType': 'string' },
      aiProtocols: { 'type': 'array', 'itemType': 'string' },
      authConfig: AuthConfig,
      basePath: 'string',
      deployCntMap: { 'type': 'map', 'keyType': 'string', 'valueType': HttpApiApiInfoDeployCntMapValue },
      deployConfigs: { 'type': 'array', 'itemType': HttpApiDeployConfig },
      description: 'string',
      enableAuth: 'boolean',
      environments: { 'type': 'array', 'itemType': HttpApiApiInfoEnvironments },
      gatewayId: 'string',
      httpApiId: 'string',
      ingressInfo: HttpApiApiInfoIngressInfo,
      modelCategory: 'string',
      name: 'string',
      protocols: { 'type': 'array', 'itemType': 'string' },
      resourceGroupId: 'string',
      type: 'string',
      versionInfo: HttpApiVersionInfo,
    };
  }

  validate() {
    if(Array.isArray(this.agentProtocols)) {
      $dara.Model.validateArray(this.agentProtocols);
    }
    if(Array.isArray(this.aiProtocols)) {
      $dara.Model.validateArray(this.aiProtocols);
    }
    if(this.authConfig && typeof (this.authConfig as any).validate === 'function') {
      (this.authConfig as any).validate();
    }
    if(this.deployCntMap) {
      $dara.Model.validateMap(this.deployCntMap);
    }
    if(Array.isArray(this.deployConfigs)) {
      $dara.Model.validateArray(this.deployConfigs);
    }
    if(Array.isArray(this.environments)) {
      $dara.Model.validateArray(this.environments);
    }
    if(this.ingressInfo && typeof (this.ingressInfo as any).validate === 'function') {
      (this.ingressInfo as any).validate();
    }
    if(Array.isArray(this.protocols)) {
      $dara.Model.validateArray(this.protocols);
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

