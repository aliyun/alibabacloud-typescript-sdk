// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AgentServiceConfig } from "./AgentServiceConfig";
import { AiServiceConfig } from "./AiServiceConfig";


export class CreateServiceRequestServiceConfigsValidationOptions extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to skip the AI chat completion validation.
   */
  skipVerifyAIChatCompletion?: boolean;
  static names(): { [key: string]: string } {
    return {
      skipVerifyAIChatCompletion: 'skipVerifyAIChatCompletion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      skipVerifyAIChatCompletion: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateServiceRequestServiceConfigs extends $dara.Model {
  /**
   * @remarks
   * The list of domain names or fixed addresses.
   */
  addresses?: string[];
  /**
   * @remarks
   * The Agent service configuration. This parameter is required when sourceType is set to AGENT.
   */
  agentServiceConfig?: AgentServiceConfig;
  /**
   * @remarks
   * The AI service configuration. This parameter is required when sourceType is set to AI.
   */
  aiServiceConfig?: AiServiceConfig;
  /**
   * @remarks
   * The list of DNS server addresses.
   */
  dnsServers?: string[];
  /**
   * @remarks
   * The service expression type, which identifies the special type or mode of the service.
   * 
   * @example
   * Standard
   */
  expressType?: string;
  /**
   * @remarks
   * The service group name. This parameter is required when sourceType is set to MSE_NACOS.
   * 
   * @example
   * DEFAULT_GROUP
   */
  groupName?: string;
  /**
   * @remarks
   * The model provider ID. This parameter is applicable only to AI services.
   * 
   * @example
   * mp-xxx****
   */
  modelProviderId?: string;
  /**
   * @remarks
   * The service name. This parameter is required for FC3.
   * 
   * @example
   * user-service
   */
  name?: string;
  /**
   * @remarks
   * The namespace of the service.
   * - If sourceType is set to K8S, this parameter specifies the namespace where the Kubernetes service resides.
   * - If sourceType is set to MSE_NACOS, this parameter specifies the namespace in Nacos.
   * This parameter is required when sourceType is set to K8S or MSE_NACOS.
   * 
   * @example
   * PUBLIC
   */
  namespace?: string;
  /**
   * @remarks
   * The function version or alias.
   * 
   * @example
   * LATEST
   */
  qualifier?: string;
  /**
   * @remarks
   * The service source ID. This parameter is required in scenarios with multiple Nacos instances.
   * 
   * @example
   * nacos-instance-001
   */
  sourceId?: string;
  /**
   * @remarks
   * Specifies whether to access backend services through a VPC. If not specified, the default value is determined by the service type.
   */
  useSocks5Proxy?: boolean;
  /**
   * @remarks
   * The validation options, which include configuration options related to service validation.
   */
  validationOptions?: CreateServiceRequestServiceConfigsValidationOptions;
  static names(): { [key: string]: string } {
    return {
      addresses: 'addresses',
      agentServiceConfig: 'agentServiceConfig',
      aiServiceConfig: 'aiServiceConfig',
      dnsServers: 'dnsServers',
      expressType: 'expressType',
      groupName: 'groupName',
      modelProviderId: 'modelProviderId',
      name: 'name',
      namespace: 'namespace',
      qualifier: 'qualifier',
      sourceId: 'sourceId',
      useSocks5Proxy: 'useSocks5Proxy',
      validationOptions: 'validationOptions',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addresses: { 'type': 'array', 'itemType': 'string' },
      agentServiceConfig: AgentServiceConfig,
      aiServiceConfig: AiServiceConfig,
      dnsServers: { 'type': 'array', 'itemType': 'string' },
      expressType: 'string',
      groupName: 'string',
      modelProviderId: 'string',
      name: 'string',
      namespace: 'string',
      qualifier: 'string',
      sourceId: 'string',
      useSocks5Proxy: 'boolean',
      validationOptions: CreateServiceRequestServiceConfigsValidationOptions,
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
    if(this.validationOptions && typeof (this.validationOptions as any).validate === 'function') {
      (this.validationOptions as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateServiceRequest extends $dara.Model {
  /**
   * @remarks
   * The gateway ID.
   * 
   * @example
   * gw-cq7l5s5lhtg***
   */
  gatewayId?: string;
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
   * The list of service configurations. At least one service configuration must be included.
   */
  serviceConfigs?: CreateServiceRequestServiceConfigs[];
  /**
   * @remarks
   * The service source. Valid values:
   * - MSE_NACOS: Services in MSE Nacos
   * - K8S: Services in a Container Service for Kubernetes cluster
   * - VIP: Fixed address services
   * - DNS: DNS domain name services
   * - FC3: Services in Function Compute
   * - SAE_K8S_SERVICE: SAE Kubernetes services
   * - AI: AI services
   * - AGENT: Agent services
   * 
   * @example
   * MSE_NACOS
   */
  sourceType?: string;
  /**
   * @remarks
   * The client token. You can generate a globally unique value (a UUID is recommended) with a maximum length of 64 characters to ensure idempotency. If the first request succeeds, repeated requests with the same ClientToken and identical parameters within approximately 24 hours directly return the serviceIds created in the first request without creating services again. If a repeated request has the same ClientToken but different parameters, the IdempotentParameterMismatch error is returned. If the first request is still being processed, the IdempotentProcessing error is returned. If this parameter is not specified, idempotency control is disabled, and the behavior is consistent with the existing version.
   * 
   * @example
   * create-service-client-token-001
   */
  clientToken?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayId: 'gatewayId',
      resourceGroupId: 'resourceGroupId',
      serviceConfigs: 'serviceConfigs',
      sourceType: 'sourceType',
      clientToken: 'clientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayId: 'string',
      resourceGroupId: 'string',
      serviceConfigs: { 'type': 'array', 'itemType': CreateServiceRequestServiceConfigs },
      sourceType: 'string',
      clientToken: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.serviceConfigs)) {
      $dara.Model.validateArray(this.serviceConfigs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

