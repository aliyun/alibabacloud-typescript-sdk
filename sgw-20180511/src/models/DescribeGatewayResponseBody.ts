// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGatewayResponseBodyElasticNodes extends $dara.Model {
  elasticNode?: string[];
  static names(): { [key: string]: string } {
    return {
      elasticNode: 'ElasticNode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      elasticNode: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.elasticNode)) {
      $dara.Model.validateArray(this.elasticNode);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeGatewayResponseBody extends $dara.Model {
  /**
   * @remarks
   * The time when the gateway was activated. The timestamp is in seconds.
   * 
   * @example
   * 1578986214
   */
  activatedTime?: number;
  /**
   * @remarks
   * The purchase and payment URL for the subscription gateway when the payment is incomplete.
   * 
   * @example
   * https://expense.console.aliyun.com/?returnExpense=true#/order/list/
   */
  buyURL?: string;
  /**
   * @remarks
   * **[Deprecated]**
   * 
   * @example
   * 500
   */
  capacity?: number;
  /**
   * @remarks
   * The category of the gateway. Default value: `Aliyun`.
   * 
   * @example
   * Aliyun
   */
  category?: string;
  /**
   * @remarks
   * The status code. A status code of 200 indicates that the request is successful.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The instance ID of the subscription gateway in the sales system.
   * 
   * @example
   * gw-000fhosecoziy6ri****
   */
  commonBuyInstanceId?: string;
  /**
   * @remarks
   * The time when the gateway was created. The timestamp is in seconds.
   * 
   * @example
   * 1532099461
   */
  createdTime?: number;
  /**
   * @remarks
   * **[Deprecated]**
   * 
   * @example
   * 120
   */
  dataLoadInterval?: number;
  /**
   * @remarks
   * **[Deprecated]**
   * 
   * @example
   * Deprecated
   */
  dataLoadType?: string;
  /**
   * @remarks
   * The description of the gateway.
   * 
   * @example
   * For testing
   */
  description?: string;
  /**
   * @remarks
   * The ECS instance ID.
   * 
   * @example
   * i-uf62406gy5vyao4y8***
   */
  ecsInstanceId?: string;
  /**
   * @remarks
   * **[Deprecated]**
   * 
   * @example
   * false
   */
  elasticGateway?: boolean;
  elasticNodes?: DescribeGatewayResponseBodyElasticNodes;
  /**
   * @remarks
   * The expiration status of the subscription gateway. Valid values:
   * 
   * - 0: normal
   * 
   * - 1: expiring
   *  
   * - 2: expired
   * 
   * @example
   * 0
   */
  expireStatus?: number;
  /**
   * @remarks
   * The expiration time of the subscription gateway. The timestamp is in milliseconds.
   * 
   * @example
   * 1532530021
   */
  expiredTime?: number;
  /**
   * @remarks
   * The specifications of the gateway. This parameter is returned only if the gateway is a cloud gateway. Valid values:
   * 
   * - Basic: basic
   * 
   * - Standard: standard
   * 
   * - Enhanced: enhanced
   * 
   * - Advanced: advanced
   * 
   * @example
   * Basic
   */
  gatewayClass?: string;
  /**
   * @remarks
   * The gateway ID.
   * 
   * @example
   * gw-0000ewknguw5o96vn***
   */
  gatewayId?: string;
  /**
   * @remarks
   * The region of the gateway.
   * 
   * @example
   * cn-hangzhou
   */
  gatewayRegionId?: string;
  /**
   * @remarks
   * The type of the gateway. Valid values:
   * 
   * - File: file gateway
   * 
   * - Iscsi: block gateway
   * 
   * @example
   * File
   */
  gatewayType?: string;
  /**
   * @remarks
   * The version of the gateway.
   * 
   * @example
   * 1.0.39
   */
  gatewayVersion?: string;
  /**
   * @remarks
   * Indicates whether the gateway is a high-availability gateway.
   * 
   * @example
   * false
   */
  highAvailability?: boolean;
  /**
   * @remarks
   * The mount IP address.
   * 
   * @example
   * 172.19.55.65
   */
  innerIp?: string;
  /**
   * @remarks
   * The IPv6 address.
   * 
   * @example
   * 2408:4004::ffff:ffff:ffff:ffff:ffff:ffff
   */
  innerIpv6Ip?: string;
  /**
   * @remarks
   * The public IP address.
   * 
   * @example
   * `47.101.**.**`
   */
  ip?: string;
  /**
   * @remarks
   * Indicates whether the gateway is a pay-as-you-go gateway. Valid values:
   * 
   * - true: The gateway is a pay-as-you-go gateway.
   * 
   * - false: The gateway is a subscription gateway.
   * 
   * @example
   * true
   */
  isPostPaid?: boolean;
  /**
   * @remarks
   * Indicates whether an upfront gateway is released upon expiration. Valid values:
   * 
   * - true: The gateway is automatically released and directly accepted.
   * 
   * - false: The billing method of the upfront gateway is automatically changed to the pay-as-you-go pattern upon expiration.
   * 
   * @example
   * false
   */
  isReleaseAfterExpiration?: boolean;
  /**
   * @remarks
   * The error keyword.
   * 
   * @example
   * InternalError
   */
  lastErrorKey?: string;
  /**
   * @remarks
   * The location of the gateway. Valid values:
   * 
   * - Cloud: cloud gateway
   * 
   * - On_Premise: on-premises gateway
   * 
   * @example
   * Cloud
   */
  location?: string;
  /**
   * @remarks
   * **[Deprecated]**
   * 
   * @example
   * 30
   */
  maxThroughput?: number;
  /**
   * @remarks
   * The description of the request result.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The name of the gateway.
   * 
   * @example
   * alex***
   */
  name?: string;
  /**
   * @remarks
   * The Internet bandwidth for data, in Mbit/s. This parameter is returned if the gateway is a cloud gateway.
   * 
   * @example
   * 5
   */
  publicNetworkBandwidth?: number;
  /**
   * @remarks
   * The renewal URL for the subscription gateway.
   * 
   * @example
   * https://common-buy.aliyun.com/?commodityCode=hcs_sgw_csg_pre&orderType=RENEW&instanceId=ca-0007va9bnideidndn***#/renew
   */
  renewURL?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 736C7733-FCED-4AFB-8407-C325F210CE03
   */
  requestId?: string;
  /**
   * @remarks
   * The vSwitch ID of the secondary node for the high-availability gateway.
   * 
   * @example
   * vsw-bp1xw499jo5****
   */
  secondaryVSwitchId?: string;
  /**
   * @remarks
   * The status of the gateway. Valid values:
   * 
   * - Initialized: initialized
   * 
   * - Deactivated: deactivated
   * 
   * - Activated: activated
   * 
   * - Deploying: deploying
   * 
   * - Running: running
   * 
   * - Stopping: stopping
   * 
   * - Stopped: stopped
   * 
   * - Starting: starting
   * 
   * - Rebooting: rebooting
   * 
   * - Deleting: deleting
   * 
   * - Failed: failed
   * 
   * - Upgrading: upgrading
   * 
   * - Modifying: modifying
   * 
   * - Unknown: no heartbeat received for a long time
   * 
   * @example
   * Initialized
   */
  status?: string;
  /**
   * @remarks
   * The ID of the gateway cluster.
   * 
   * @example
   * sb-000dt67z4ijqfocpy***
   */
  storageBundleId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * 
   * - true: yes
   * 
   * - false: no
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * t-0000iwdggbharrw6r***
   */
  taskId?: string;
  /**
   * @remarks
   * See the GatewayType parameter.
   * 
   * @example
   * File
   */
  type?: string;
  /**
   * @remarks
   * <props="china">The actual specifications of the gateway in untrusted ([Cloud Box](https://www.alibabacloud.com/help/en/csg/user-guide/whatis-csg-on-cloud-box)) scenarios.
   * 
   * <props="intl">The actual specifications of the gateway in untrusted ([Cloud Box](https://www.alibabacloud.com/help/zh/csg/product-overview/whatis-csg-on-cloud-box)) scenarios.
   * 
   * @example
   * ecs.g6.large
   */
  untrustedEnvInstanceType?: string;
  /**
   * @remarks
   * <props="china">The OSS endpoint of the gateway in untrusted ([Cloud Box](https://www.alibabacloud.com/help/en/csg/user-guide/whatis-csg-on-cloud-box)) scenarios.
   * 
   * <props="intl">The OSS endpoint of the gateway in untrusted ([Cloud Box](https://www.alibabacloud.com/help/zh/csg/product-overview/whatis-csg-on-cloud-box)) scenarios.
   * 
   * @example
   * oss-cn-hangzhou.aliyuncs.com
   */
  untrustedEnvOssEndpoint?: string;
  /**
   * @remarks
   * The vSwitch ID.
   * 
   * @example
   * vsw-bp1b3mvml55ziekq7e***
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The VPC ID.
   * 
   * @example
   * vpc-uf6j237kxmsw08auey***
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      activatedTime: 'ActivatedTime',
      buyURL: 'BuyURL',
      capacity: 'Capacity',
      category: 'Category',
      code: 'Code',
      commonBuyInstanceId: 'CommonBuyInstanceId',
      createdTime: 'CreatedTime',
      dataLoadInterval: 'DataLoadInterval',
      dataLoadType: 'DataLoadType',
      description: 'Description',
      ecsInstanceId: 'EcsInstanceId',
      elasticGateway: 'ElasticGateway',
      elasticNodes: 'ElasticNodes',
      expireStatus: 'ExpireStatus',
      expiredTime: 'ExpiredTime',
      gatewayClass: 'GatewayClass',
      gatewayId: 'GatewayId',
      gatewayRegionId: 'GatewayRegionId',
      gatewayType: 'GatewayType',
      gatewayVersion: 'GatewayVersion',
      highAvailability: 'HighAvailability',
      innerIp: 'InnerIp',
      innerIpv6Ip: 'InnerIpv6Ip',
      ip: 'Ip',
      isPostPaid: 'IsPostPaid',
      isReleaseAfterExpiration: 'IsReleaseAfterExpiration',
      lastErrorKey: 'LastErrorKey',
      location: 'Location',
      maxThroughput: 'MaxThroughput',
      message: 'Message',
      name: 'Name',
      publicNetworkBandwidth: 'PublicNetworkBandwidth',
      renewURL: 'RenewURL',
      requestId: 'RequestId',
      secondaryVSwitchId: 'SecondaryVSwitchId',
      status: 'Status',
      storageBundleId: 'StorageBundleId',
      success: 'Success',
      taskId: 'TaskId',
      type: 'Type',
      untrustedEnvInstanceType: 'UntrustedEnvInstanceType',
      untrustedEnvOssEndpoint: 'UntrustedEnvOssEndpoint',
      vSwitchId: 'VSwitchId',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      activatedTime: 'number',
      buyURL: 'string',
      capacity: 'number',
      category: 'string',
      code: 'string',
      commonBuyInstanceId: 'string',
      createdTime: 'number',
      dataLoadInterval: 'number',
      dataLoadType: 'string',
      description: 'string',
      ecsInstanceId: 'string',
      elasticGateway: 'boolean',
      elasticNodes: DescribeGatewayResponseBodyElasticNodes,
      expireStatus: 'number',
      expiredTime: 'number',
      gatewayClass: 'string',
      gatewayId: 'string',
      gatewayRegionId: 'string',
      gatewayType: 'string',
      gatewayVersion: 'string',
      highAvailability: 'boolean',
      innerIp: 'string',
      innerIpv6Ip: 'string',
      ip: 'string',
      isPostPaid: 'boolean',
      isReleaseAfterExpiration: 'boolean',
      lastErrorKey: 'string',
      location: 'string',
      maxThroughput: 'number',
      message: 'string',
      name: 'string',
      publicNetworkBandwidth: 'number',
      renewURL: 'string',
      requestId: 'string',
      secondaryVSwitchId: 'string',
      status: 'string',
      storageBundleId: 'string',
      success: 'boolean',
      taskId: 'string',
      type: 'string',
      untrustedEnvInstanceType: 'string',
      untrustedEnvOssEndpoint: 'string',
      vSwitchId: 'string',
      vpcId: 'string',
    };
  }

  validate() {
    if(this.elasticNodes && typeof (this.elasticNodes as any).validate === 'function') {
      (this.elasticNodes as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

