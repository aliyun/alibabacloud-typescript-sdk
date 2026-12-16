// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AgentServiceConfig } from "./AgentServiceConfig";
import { AiServiceConfig } from "./AiServiceConfig";
import { ServiceHealthCheck } from "./ServiceHealthCheck";
import { LabelDetail } from "./LabelDetail";


export class ServiceOutlierDetection extends $dara.Model {
  /**
   * @remarks
   * The base ejection time in seconds. Valid values: 1 to 3600.
   * 
   * @example
   * 30
   */
  baseEjectionTime?: number;
  /**
   * @remarks
   * Specifies whether to enable the feature.
   * 
   * @example
   * false
   */
  enable?: boolean;
  /**
   * @remarks
   * The minimum number of hosts. The value must be greater than or equal to 0.
   * 
   * @example
   * 1
   */
  failurePercentageMinimumHosts?: number;
  /**
   * @remarks
   * The failure percentage threshold. Valid values: 1 to 100.
   * 
   * @example
   * 80
   */
  failurePercentageThreshold?: number;
  /**
   * @remarks
   * The detection interval in seconds. Valid values: 1 to 3600.
   * 
   * @example
   * 30
   */
  interval?: number;
  static names(): { [key: string]: string } {
    return {
      baseEjectionTime: 'baseEjectionTime',
      enable: 'enable',
      failurePercentageMinimumHosts: 'failurePercentageMinimumHosts',
      failurePercentageThreshold: 'failurePercentageThreshold',
      interval: 'interval',
    };
  }

  static types(): { [key: string]: any } {
    return {
      baseEjectionTime: 'number',
      enable: 'boolean',
      failurePercentageMinimumHosts: 'number',
      failurePercentageThreshold: 'number',
      interval: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ServicePorts extends $dara.Model {
  /**
   * @remarks
   * The port name.
   * 
   * @example
   * user-service
   */
  name?: string;
  /**
   * @remarks
   * The port number.
   * 
   * @example
   * 8080
   */
  port?: number;
  /**
   * @remarks
   * The protocol. Valid values: TCP and UDP.
   * 
   * @example
   * TCP
   */
  protocol?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      port: 'port',
      protocol: 'protocol',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      port: 'number',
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

export class ServiceServiceMetaData extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the current service is referenced by the explicit DFP ExtProc binding of the gateway.
   */
  dfpReferenced?: boolean;
  /**
   * @remarks
   * Specifies whether the current service is referenced by the ExtProc configuration of the same user and gateway.
   */
  extProc?: boolean;
  static names(): { [key: string]: string } {
    return {
      dfpReferenced: 'dfpReferenced',
      extProc: 'extProc',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dfpReferenced: 'boolean',
      extProc: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ServiceVersionsLabels extends $dara.Model {
  /**
   * @remarks
   * The label key.
   * 
   * @example
   * version
   */
  key?: string;
  /**
   * @remarks
   * The label value.
   * 
   * @example
   * v1
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'key',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ServiceVersions extends $dara.Model {
  /**
   * @remarks
   * The list of version labels.
   */
  labels?: ServiceVersionsLabels[];
  /**
   * @remarks
   * The version name.
   * 
   * @example
   * v1
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      labels: 'labels',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      labels: { 'type': 'array', 'itemType': ServiceVersionsLabels },
      name: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.labels)) {
      $dara.Model.validateArray(this.labels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class Service extends $dara.Model {
  /**
   * @remarks
   * The address information, such as an IP address or domain name list.
   */
  addresses?: string[];
  /**
   * @remarks
   * The agent service configuration.
   */
  agentServiceConfig?: AgentServiceConfig;
  /**
   * @remarks
   * The AI service configuration.
   */
  aiServiceConfig?: AiServiceConfig;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 1725617840096
   */
  createTimestamp?: number;
  /**
   * @remarks
   * The list of DNS servers.
   */
  dnsServers?: string[];
  /**
   * @remarks
   * The CloudFlow execution method.
   * 
   * @example
   * StartExecution
   */
  expressType?: string;
  /**
   * @remarks
   * The gateway instance ID.
   * 
   * @example
   * gw-xxxx
   */
  gatewayId?: string;
  /**
   * @remarks
   * The service group name.
   * 
   * @example
   * publich
   */
  groupName?: string;
  /**
   * @remarks
   * The health check configuration.
   */
  healthCheck?: ServiceHealthCheck;
  /**
   * @remarks
   * The health check status. Valid values: Healthy and Unhealthy.
   * 
   * @example
   * Healthy
   */
  healthStatus?: string;
  /**
   * @remarks
   * The healthy panic threshold.
   * 
   * @example
   * 1
   */
  healthyPanicThreshold?: number;
  /**
   * @remarks
   * The label information of the service.
   */
  labelDetails?: LabelDetail[];
  /**
   * @remarks
   * The model provider resource ID.
   * 
   * @example
   * mp-xxxx
   */
  modelProviderId?: string;
  /**
   * @remarks
   * The service name.
   * 
   * @example
   * user-service
   */
  name?: string;
  /**
   * @remarks
   * The namespace.
   * 
   * @example
   * PUBLIC
   */
  namespace?: string;
  /**
   * @remarks
   * The outlier instance ejection configuration.
   */
  outlierDetection?: ServiceOutlierDetection;
  /**
   * @remarks
   * The ejected endpoints.
   */
  outlierEndpoints?: string[];
  /**
   * @remarks
   * The list of port information.
   */
  ports?: ServicePorts[];
  /**
   * @remarks
   * The Terms of Service.
   * 
   * @example
   * HTTP
   */
  protocol?: string;
  /**
   * @remarks
   * The function qualifier.
   * 
   * @example
   * LATEST
   */
  qualifier?: string;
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
   * The masked error code in the runtime details.
   * 
   * @example
   * RuntimeEndpointTimeout
   */
  runtimeDetailErrorCode?: string;
  /**
   * @remarks
   * The runtime detail status.
   * 
   * @example
   * Available
   */
  runtimeDetailStatus?: string;
  /**
   * @remarks
   * The fully qualified domain name (FQDN) of the service.
   * 
   * @example
   * order-service.default.svc.cluster.local
   */
  serviceFQDN?: string;
  /**
   * @remarks
   * The unique service ID.
   * 
   * @example
   * svc-cr6pk4tlhtgm***
   */
  serviceId?: string;
  /**
   * @remarks
   * The ExtProc reference status in the service list. This parameter is not returned if the relationship read fails.
   */
  serviceMetaData?: ServiceServiceMetaData;
  /**
   * @remarks
   * The service source type.
   * 
   * @example
   * MSE_NACOS
   */
  sourceType?: string;
  /**
   * @remarks
   * The unhealthy endpoints.
   */
  unhealthyEndpoints?: string[];
  /**
   * @remarks
   * The update time.
   * 
   * @example
   * 1725868548440
   */
  updateTimestamp?: number;
  /**
   * @remarks
   * Specifies whether to access backend services through a VPC. If this parameter is not returned, the historical egress rules are used.
   */
  useSocks5Proxy?: boolean;
  /**
   * @remarks
   * The list of service versions.
   */
  versions?: ServiceVersions[];
  static names(): { [key: string]: string } {
    return {
      addresses: 'addresses',
      agentServiceConfig: 'agentServiceConfig',
      aiServiceConfig: 'aiServiceConfig',
      createTimestamp: 'createTimestamp',
      dnsServers: 'dnsServers',
      expressType: 'expressType',
      gatewayId: 'gatewayId',
      groupName: 'groupName',
      healthCheck: 'healthCheck',
      healthStatus: 'healthStatus',
      healthyPanicThreshold: 'healthyPanicThreshold',
      labelDetails: 'labelDetails',
      modelProviderId: 'modelProviderId',
      name: 'name',
      namespace: 'namespace',
      outlierDetection: 'outlierDetection',
      outlierEndpoints: 'outlierEndpoints',
      ports: 'ports',
      protocol: 'protocol',
      qualifier: 'qualifier',
      resourceGroupId: 'resourceGroupId',
      runtimeDetailErrorCode: 'runtimeDetailErrorCode',
      runtimeDetailStatus: 'runtimeDetailStatus',
      serviceFQDN: 'serviceFQDN',
      serviceId: 'serviceId',
      serviceMetaData: 'serviceMetaData',
      sourceType: 'sourceType',
      unhealthyEndpoints: 'unhealthyEndpoints',
      updateTimestamp: 'updateTimestamp',
      useSocks5Proxy: 'useSocks5Proxy',
      versions: 'versions',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addresses: { 'type': 'array', 'itemType': 'string' },
      agentServiceConfig: AgentServiceConfig,
      aiServiceConfig: AiServiceConfig,
      createTimestamp: 'number',
      dnsServers: { 'type': 'array', 'itemType': 'string' },
      expressType: 'string',
      gatewayId: 'string',
      groupName: 'string',
      healthCheck: ServiceHealthCheck,
      healthStatus: 'string',
      healthyPanicThreshold: 'number',
      labelDetails: { 'type': 'array', 'itemType': LabelDetail },
      modelProviderId: 'string',
      name: 'string',
      namespace: 'string',
      outlierDetection: ServiceOutlierDetection,
      outlierEndpoints: { 'type': 'array', 'itemType': 'string' },
      ports: { 'type': 'array', 'itemType': ServicePorts },
      protocol: 'string',
      qualifier: 'string',
      resourceGroupId: 'string',
      runtimeDetailErrorCode: 'string',
      runtimeDetailStatus: 'string',
      serviceFQDN: 'string',
      serviceId: 'string',
      serviceMetaData: ServiceServiceMetaData,
      sourceType: 'string',
      unhealthyEndpoints: { 'type': 'array', 'itemType': 'string' },
      updateTimestamp: 'number',
      useSocks5Proxy: 'boolean',
      versions: { 'type': 'array', 'itemType': ServiceVersions },
    };
  }

  validate() {
    if(Array.isArray(this.addresses)) {
      $dara.Model.validateArray(this.addresses);
    }
    if(this.agentServiceConfig && typeof (this.agentServiceConfig as any).validate === 'function') {
      (this.agentServiceConfig as any).validate();
    }
    if(this.aiServiceConfig && typeof (this.aiServiceConfig as any).validate === 'function') {
      (this.aiServiceConfig as any).validate();
    }
    if(Array.isArray(this.dnsServers)) {
      $dara.Model.validateArray(this.dnsServers);
    }
    if(this.healthCheck && typeof (this.healthCheck as any).validate === 'function') {
      (this.healthCheck as any).validate();
    }
    if(Array.isArray(this.labelDetails)) {
      $dara.Model.validateArray(this.labelDetails);
    }
    if(this.outlierDetection && typeof (this.outlierDetection as any).validate === 'function') {
      (this.outlierDetection as any).validate();
    }
    if(Array.isArray(this.outlierEndpoints)) {
      $dara.Model.validateArray(this.outlierEndpoints);
    }
    if(Array.isArray(this.ports)) {
      $dara.Model.validateArray(this.ports);
    }
    if(this.serviceMetaData && typeof (this.serviceMetaData as any).validate === 'function') {
      (this.serviceMetaData as any).validate();
    }
    if(Array.isArray(this.unhealthyEndpoints)) {
      $dara.Model.validateArray(this.unhealthyEndpoints);
    }
    if(Array.isArray(this.versions)) {
      $dara.Model.validateArray(this.versions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

