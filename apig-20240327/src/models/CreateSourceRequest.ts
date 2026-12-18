// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSourceRequestK8sSourceConfigAuthorizeSecurityGroupRules extends $dara.Model {
  /**
   * @remarks
   * The description of the security group authorization rule.
   * 
   * @example
   * Staging gateway access security group
   */
  description?: string;
  /**
   * @remarks
   * The list of port ranges for the security group rule.
   */
  portRanges?: string[];
  /**
   * @remarks
   * The security group ID.
   * 
   * @example
   * sg-bp14w4fa4j***
   */
  securityGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      portRanges: 'portRanges',
      securityGroupId: 'securityGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      portRanges: { 'type': 'array', 'itemType': 'string' },
      securityGroupId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.portRanges)) {
      $dara.Model.validateArray(this.portRanges);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateSourceRequestK8sSourceConfig extends $dara.Model {
  /**
   * @remarks
   * The list of gateway security group authorization rule configurations.
   */
  authorizeSecurityGroupRules?: CreateSourceRequestK8sSourceConfigAuthorizeSecurityGroupRules[];
  /**
   * @remarks
   * The Container Service cluster ID.
   * 
   * @example
   * c3fbe6caaaece4062b*****
   */
  clusterId?: string;
  static names(): { [key: string]: string } {
    return {
      authorizeSecurityGroupRules: 'authorizeSecurityGroupRules',
      clusterId: 'clusterId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authorizeSecurityGroupRules: { 'type': 'array', 'itemType': CreateSourceRequestK8sSourceConfigAuthorizeSecurityGroupRules },
      clusterId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.authorizeSecurityGroupRules)) {
      $dara.Model.validateArray(this.authorizeSecurityGroupRules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateSourceRequestNacosSourceConfig extends $dara.Model {
  /**
   * @remarks
   * The Nacos instance ID.
   * 
   * @example
   * mse-cn-0dw3w***
   */
  instanceId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'instanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateSourceRequest extends $dara.Model {
  /**
   * @remarks
   * The gateway ID. Note: This parameter is required. If you do not provide this parameter, the API returns a 400 InvalidParameter.IsEmpty error.
   * 
   * @example
   * gw-cq7l5s5lhtgi6q***
   */
  gatewayId?: string;
  /**
   * @remarks
   * The Container Service source configuration.
   */
  k8sSourceConfig?: CreateSourceRequestK8sSourceConfig;
  /**
   * @remarks
   * The MSE Nacos source configuration.
   */
  nacosSourceConfig?: CreateSourceRequestNacosSourceConfig;
  /**
   * @remarks
   * The ID of the resource group to which the source belongs.
   * 
   * @example
   * rg-xxx
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The source type. Valid values:
   * - MSE_NACOS: MSE Nacos.
   * - K8S: Container Service.
   * 
   * @example
   * MSE_NACOS
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayId: 'gatewayId',
      k8sSourceConfig: 'k8sSourceConfig',
      nacosSourceConfig: 'nacosSourceConfig',
      resourceGroupId: 'resourceGroupId',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayId: 'string',
      k8sSourceConfig: CreateSourceRequestK8sSourceConfig,
      nacosSourceConfig: CreateSourceRequestNacosSourceConfig,
      resourceGroupId: 'string',
      type: 'string',
    };
  }

  validate() {
    if(this.k8sSourceConfig && typeof (this.k8sSourceConfig as any).validate === 'function') {
      (this.k8sSourceConfig as any).validate();
    }
    if(this.nacosSourceConfig && typeof (this.nacosSourceConfig as any).validate === 'function') {
      (this.nacosSourceConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

