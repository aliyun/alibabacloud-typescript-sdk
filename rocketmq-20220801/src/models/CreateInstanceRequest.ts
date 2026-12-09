// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateInstanceRequestAclInfo extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable password-free access for VPC connections under the intelligent identity recognition type.
   * - true: Enables password-free access.
   * - false: Disables password-free access.
   * 
   * @example
   * false
   */
  defaultVpcAuthFree?: boolean;
  static names(): { [key: string]: string } {
    return {
      defaultVpcAuthFree: 'defaultVpcAuthFree',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultVpcAuthFree: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateInstanceRequestNetworkInfoInternetInfo extends $dara.Model {
  /**
   * @remarks
   * The Internet bandwidth. Unit: Mbit/s.
   * 
   * This parameter is required only when the Internet billing method is pay-by-bandwidth.
   * 
   * Valid values: 1 to 1000.
   * 
   * @example
   * 100
   */
  flowOutBandwidth?: number;
  /**
   * @remarks
   * The Internet billing method.
   * 
   * This parameter is required.
   * 
   * @example
   * uninvolved
   */
  flowOutType?: string;
  /**
   * @remarks
   * Specifies whether to enable public network access.
   * 
   * By default, instances support VPC access. If public network access is enabled, ApsaraMQ for RocketMQ (MSMQ) queue charges for public network downstream bandwidth. For billing details, see [Public network access fees](https://help.aliyun.com/document_detail/427240.html).
   * 
   * This parameter is required.
   * 
   * @example
   * disable
   */
  internetSpec?: string;
  /**
   * @remarks
   * The IP address whitelist for public network access. Only public network endpoints support IP address whitelists. VPC endpoints do not support this feature.
   * 
   * - If you do not configure an IP address whitelist, all CIDR blocks are allowed to access the ApsaraMQ for RocketMQ (MSMQ) queue broker over the public network by default.
   * - If you configure an IP address whitelist, only the IP addresses in the whitelist are allowed to access the ApsaraMQ for RocketMQ (MSMQ) queue broker over the public network.
   * 
   * @deprecated
   */
  ipWhitelist?: string[];
  static names(): { [key: string]: string } {
    return {
      flowOutBandwidth: 'flowOutBandwidth',
      flowOutType: 'flowOutType',
      internetSpec: 'internetSpec',
      ipWhitelist: 'ipWhitelist',
    };
  }

  static types(): { [key: string]: any } {
    return {
      flowOutBandwidth: 'number',
      flowOutType: 'string',
      internetSpec: 'string',
      ipWhitelist: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.ipWhitelist)) {
      $dara.Model.validateArray(this.ipWhitelist);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateInstanceRequestNetworkInfoVpcInfoVSwitches extends $dara.Model {
  /**
   * @remarks
   * The ID of the vSwitch to which the instance is associated.
   * 
   * @example
   * vsw-uf6gwtbn6etadpv*******
   */
  vSwitchId?: string;
  static names(): { [key: string]: string } {
    return {
      vSwitchId: 'vSwitchId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      vSwitchId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateInstanceRequestNetworkInfoVpcInfo extends $dara.Model {
  /**
   * @remarks
   * The IDs of the security groups.
   * 
   * @example
   * sg-bp17hpmgz96tvnsdy6so
   */
  securityGroupIds?: string;
  /**
   * @remarks
   * The ID of the vSwitch to which the instance is associated. If multiple vSwitches are specified, separate the IDs with vertical bars (|).
   * 
   * > After an ApsaraMQ for RocketMQ (MSMQ) queue instance is created, the selected vSwitch cannot be changed. To change the associated vSwitch, you must release the purchased ApsaraMQ for RocketMQ (MSMQ) queue instance and purchase a new one.
   * 
   * <notice>This field is deprecated. Use the vSwitches field instead.</notice>
   * 
   * @example
   * vsw-uf6gwtbn6etadpv*******
   * 
   * @deprecated
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The list of vSwitches.
   * 
   * > After an ApsaraMQ for RocketMQ (MSMQ) queue instance is created, the selected vSwitch cannot be changed. To change the associated vSwitch, you must release the purchased ApsaraMQ for RocketMQ (MSMQ) queue instance and purchase a new one.
   * 
   * <notice>Required field. Because the vSwitchId field is deprecated, use this field to configure the vSwitch Settings.</notice>
   */
  vSwitches?: CreateInstanceRequestNetworkInfoVpcInfoVSwitches[];
  /**
   * @remarks
   * The ID of the VPC to which the instance to be created is associated.
   * 
   * > After an ApsaraMQ for RocketMQ (MSMQ) queue instance is created, the selected VPC cannot be changed. To change the associated VPC, you must release the purchased ApsaraMQ for RocketMQ (MSMQ) queue instance and purchase a new one.
   * 
   * This parameter is required.
   * 
   * @example
   * vpc-wz9qt50xhtj9krb******
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      securityGroupIds: 'securityGroupIds',
      vSwitchId: 'vSwitchId',
      vSwitches: 'vSwitches',
      vpcId: 'vpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      securityGroupIds: 'string',
      vSwitchId: 'string',
      vSwitches: { 'type': 'array', 'itemType': CreateInstanceRequestNetworkInfoVpcInfoVSwitches },
      vpcId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.vSwitches)) {
      $dara.Model.validateArray(this.vSwitches);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateInstanceRequestNetworkInfo extends $dara.Model {
  /**
   * @remarks
   * The public network configuration information.
   * 
   * This parameter is required.
   */
  internetInfo?: CreateInstanceRequestNetworkInfoInternetInfo;
  /**
   * @remarks
   * The VPC configuration information.
   * 
   * This parameter is required.
   */
  vpcInfo?: CreateInstanceRequestNetworkInfoVpcInfo;
  static names(): { [key: string]: string } {
    return {
      internetInfo: 'internetInfo',
      vpcInfo: 'vpcInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      internetInfo: CreateInstanceRequestNetworkInfoInternetInfo,
      vpcInfo: CreateInstanceRequestNetworkInfoVpcInfo,
    };
  }

  validate() {
    if(this.internetInfo && typeof (this.internetInfo as any).validate === 'function') {
      (this.internetInfo as any).validate();
    }
    if(this.vpcInfo && typeof (this.vpcInfo as any).validate === 'function') {
      (this.vpcInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateInstanceRequestProductInfo extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable the adaptive elasticity capability. A value of true indicates that the capability is enabled, and a value of false indicates that the capability is disabled.
   */
  adaptiveElasticity?: boolean;
  /**
   * @remarks
   * Specifies is the burstable elastic capability beyond the base specification enabled.
   * 
   * After you enable the burstable elastic capability, ApsaraMQ for RocketMQ allows the instance to exceed the TPS limit of the base specification within a certain range. You are charged additional fees for the burstable specification that exceeds the base specification. For more information about billing, see [Computing capability fees](https://help.aliyun.com/document_detail/427237.html).
   * 
   * > Only instances of specific specifications support the burstable elastic specification capability. For more information about the supported instances, see [Instance specifications](https://help.aliyun.com/document_detail/444715.html).
   * 
   * @example
   * true
   */
  autoScaling?: boolean;
  /**
   * @remarks
   * The capacity mode.
   * 
   * @example
   * provisioned
   */
  capacityType?: string;
  /**
   * @remarks
   * The CPU architecture. This parameter is supported only by non-Serverless instances (subscription and pay-as-you-go instances). Among them, only Professional Edition and Platinum Edition instances support Hygon.
   * 
   * @example
   * general
   */
  chipType?: string;
  /**
   * @remarks
   * The cross-region replication mode.
   * 
   * @example
   * async_cross_az
   */
  drReplicationMode?: string;
  /**
   * @remarks
   * The message retention period. Unit: hours.
   * 
   * For more information about the valid values, see the limit value for the message retention period in Resource quotas in [Limits](https://help.aliyun.com/document_detail/440347.html).
   * 
   * The log broker in ApsaraMQ for RocketMQ is fully serverless and elastic, and you are charged based on the actual storage space used. You can control the storage capacity of messages by adjusting the message retention period. For more information, see [Storage fees](https://help.aliyun.com/document_detail/427238.html).
   * 
   * @example
   * 72
   */
  messageRetentionTime?: number;
  /**
   * @remarks
   * The computing specification for sending and receiving messages. For more information about the maximum TPS for sending and receiving messages, see [Instance specifications](https://help.aliyun.com/document_detail/444715.html).
   * 
   * @example
   * rmq.s2.2xlarge
   */
  msgProcessSpec?: string;
  /**
   * @remarks
   * The provisioned capacity.
   * 
   * @example
   * 5000
   */
  provisionedCapacity?: number;
  /**
   * @remarks
   * The ratio of the message sending TPS to the total message sending and receiving TPS of the instance.
   * 
   * For example, if the maximum message sending and receiving TPS of the instance is 1,000 messages per second and the message sending ratio is 0.8, the maximum message sending TPS is 800 messages per second, and the maximum message receiving TPS is 200 messages per second.
   * 
   * Valid values: 0.05 to 0.95. Default value: 0.5.
   * 
   * @example
   * 0.5
   */
  sendReceiveRatio?: number;
  /**
   * @remarks
   * Specifies whether to enable storage encryption.
   * 
   * @example
   * false
   */
  storageEncryption?: boolean;
  /**
   * @remarks
   * The storage encryption key.
   * 
   * @example
   * key-abcdefgh12345678ijkl
   */
  storageSecretKey?: string;
  /**
   * @remarks
   * Specifies whether to enable the message trace feature. Valid values: true: enables the message trace feature. false: disables the message trace feature. This parameter takes effect only for Serverless instances. If you enable the message trace feature, you are charged for message traces. For more information about billing, see the Serverless billing documentation. For pay-as-you-go and subscription instances, this parameter does not take effect, and the message trace feature is enabled by default regardless of the parameter value.
   * 
   * @example
   * true
   */
  traceOn?: boolean;
  static names(): { [key: string]: string } {
    return {
      adaptiveElasticity: 'adaptiveElasticity',
      autoScaling: 'autoScaling',
      capacityType: 'capacityType',
      chipType: 'chipType',
      drReplicationMode: 'drReplicationMode',
      messageRetentionTime: 'messageRetentionTime',
      msgProcessSpec: 'msgProcessSpec',
      provisionedCapacity: 'provisionedCapacity',
      sendReceiveRatio: 'sendReceiveRatio',
      storageEncryption: 'storageEncryption',
      storageSecretKey: 'storageSecretKey',
      traceOn: 'traceOn',
    };
  }

  static types(): { [key: string]: any } {
    return {
      adaptiveElasticity: 'boolean',
      autoScaling: 'boolean',
      capacityType: 'string',
      chipType: 'string',
      drReplicationMode: 'string',
      messageRetentionTime: 'number',
      msgProcessSpec: 'string',
      provisionedCapacity: 'number',
      sendReceiveRatio: 'number',
      storageEncryption: 'boolean',
      storageSecretKey: 'string',
      traceOn: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateInstanceRequestTags extends $dara.Model {
  /**
   * @remarks
   * The key of the resource tag.
   * 
   * @example
   * xxxKey
   */
  key?: string;
  /**
   * @remarks
   * The value of the resource tag.
   * 
   * @example
   * xxxValue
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

export class CreateInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The access control information.
   */
  aclInfo?: CreateInstanceRequestAclInfo;
  /**
   * @remarks
   * Specifies whether to enable auto-renewal. This parameter takes effect only when the billing method of the instance is set to Subscription.
   * 
   * @example
   * true
   */
  autoRenew?: boolean;
  /**
   * @remarks
   * The auto-renewal epoch. This parameter takes effect only when auto-renewal is enabled. Unit: months.
   * 
   * Valid values:
   * 
   * - By month: 1, 2, 3, 6, and 12.
   * 
   * @example
   * 3
   */
  autoRenewPeriod?: number;
  /**
   * @remarks
   * The commodity code.
   * 
   * <props="china">- ons_rmqsub_public_cn: Subscription instance
   * 
   * <props="china">- ons_rmqpost_public_cn: Pay-as-you-go instance
   * 
   * <props="china">- ons_rmqsrvlesspost_public_cn: Serverless instance
   * 
   * <props="intl">- ons_rmqpost_public_intl: Pay-as-you-go
   * 
   * <props="intl">- ons_rmqsub_public_intl: Subscription
   * <props="intl">- ons_rmqsrvlesspost_public_intl: Serverless instance
   * This parameter is required for Serverless instances.
   * 
   * @example
   * ons_ rmqpost_public_cn
   * 
   * @deprecated
   */
  commodityCode?: string;
  /**
   * @remarks
   * The name of the instance to be created.
   * 
   * If you do not specify this parameter, the instance ID is used as the instance name.
   * 
   * @example
   * rmq-cn-72u3048uxxx
   */
  instanceName?: string;
  /**
   * @remarks
   * The network configuration information.
   * 
   * This parameter is required.
   */
  networkInfo?: CreateInstanceRequestNetworkInfo;
  /**
   * @remarks
   * The billing method of the instance. ApsaraMQ for RocketMQ supports subscription and pay-as-you-go billing methods.
   * 
   * For more information, see [Billable methods](https://help.aliyun.com/document_detail/427234.html).
   * 
   * This parameter is required.
   * 
   * @example
   * Subscription
   */
  paymentType?: string;
  /**
   * @remarks
   * The subscription duration. This parameter takes effect only when the billing method of the instance is set to Subscription.
   * 
   * Valid values:
   * 
   * - By month: 1, 2, 3, 4, 5, and 6.
   * 
   * - By year: 1, 2, and 3.
   * 
   * @example
   * 3
   */
  period?: number;
  /**
   * @remarks
   * The minimum unit of the subscription duration.
   * 
   * @example
   * Month
   */
  periodUnit?: string;
  /**
   * @remarks
   * The specification information of the instance.
   */
  productInfo?: CreateInstanceRequestProductInfo;
  /**
   * @remarks
   * The remarks of the instance.
   * 
   * @example
   * This is the remark for test.
   */
  remark?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-aekzy6pist7uuna
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The primary series code of the instance. For more information about the differences between primary series, see [Product selection](https://help.aliyun.com/document_detail/444722.html).
   * 
   * This parameter is required.
   * 
   * @example
   * standard
   */
  seriesCode?: string;
  /**
   * @remarks
   * The service code of the service to which the instance belongs. The service code for ApsaraMQ for RocketMQ is rmq.
   * 
   * This parameter is required.
   * 
   * @example
   * rmq
   */
  serviceCode?: string;
  /**
   * @remarks
   * The subseries code of the instance. For more information about the differences between subseries, see [Product selection](https://help.aliyun.com/document_detail/444722.html).
   * 
   * If the primary series is set to ultimate (Platinum Edition), the subseries can only be set to cluster_ha (Cluster High-availability Edition).
   * >Notice: After the instance is created, the subseries cannot be changed.
   * 
   * This parameter is required.
   * 
   * @example
   * cluster_ha
   */
  subSeriesCode?: string;
  /**
   * @remarks
   * The list of resource tags.
   */
  tags?: CreateInstanceRequestTags[];
  /**
   * @remarks
   * Ensures the idempotence of the request. The value is generated by the client and must be unique across different requests. The value can be up to 64 ASCII characters in length.
   * 
   * @example
   * c2c5d1274a8d4317a13bc5b0d4******
   */
  clientToken?: string;
  static names(): { [key: string]: string } {
    return {
      aclInfo: 'aclInfo',
      autoRenew: 'autoRenew',
      autoRenewPeriod: 'autoRenewPeriod',
      commodityCode: 'commodityCode',
      instanceName: 'instanceName',
      networkInfo: 'networkInfo',
      paymentType: 'paymentType',
      period: 'period',
      periodUnit: 'periodUnit',
      productInfo: 'productInfo',
      remark: 'remark',
      resourceGroupId: 'resourceGroupId',
      seriesCode: 'seriesCode',
      serviceCode: 'serviceCode',
      subSeriesCode: 'subSeriesCode',
      tags: 'tags',
      clientToken: 'clientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aclInfo: CreateInstanceRequestAclInfo,
      autoRenew: 'boolean',
      autoRenewPeriod: 'number',
      commodityCode: 'string',
      instanceName: 'string',
      networkInfo: CreateInstanceRequestNetworkInfo,
      paymentType: 'string',
      period: 'number',
      periodUnit: 'string',
      productInfo: CreateInstanceRequestProductInfo,
      remark: 'string',
      resourceGroupId: 'string',
      seriesCode: 'string',
      serviceCode: 'string',
      subSeriesCode: 'string',
      tags: { 'type': 'array', 'itemType': CreateInstanceRequestTags },
      clientToken: 'string',
    };
  }

  validate() {
    if(this.aclInfo && typeof (this.aclInfo as any).validate === 'function') {
      (this.aclInfo as any).validate();
    }
    if(this.networkInfo && typeof (this.networkInfo as any).validate === 'function') {
      (this.networkInfo as any).validate();
    }
    if(this.productInfo && typeof (this.productInfo as any).validate === 'function') {
      (this.productInfo as any).validate();
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

