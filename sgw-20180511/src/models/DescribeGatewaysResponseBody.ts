// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGatewaysResponseBodyGatewaysGatewayElasticNodes extends $dara.Model {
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

export class DescribeGatewaysResponseBodyGatewaysGateway extends $dara.Model {
  activatedTime?: number;
  buyURL?: string;
  capacity?: number;
  category?: string;
  commonBuyInstanceId?: string;
  createdTime?: number;
  dataLoadInterval?: number;
  dataLoadType?: string;
  description?: string;
  ecsInstanceId?: string;
  elasticGateway?: boolean;
  elasticNodes?: DescribeGatewaysResponseBodyGatewaysGatewayElasticNodes;
  expireStatus?: number;
  expiredTime?: number;
  gatewayClass?: string;
  gatewayId?: string;
  gatewayRegionId?: string;
  gatewayType?: string;
  gatewayVersion?: string;
  highAvailability?: boolean;
  innerIp?: string;
  innerIpv6Ip?: string;
  ip?: string;
  isPostPaid?: boolean;
  isReleaseAfterExpiration?: boolean;
  lastErrorKey?: string;
  location?: string;
  maxThroughput?: number;
  name?: string;
  publicNetworkBandwidth?: number;
  renewURL?: string;
  secondaryVSwitchId?: string;
  status?: string;
  storageBundleId?: string;
  taskId?: string;
  type?: string;
  untrustedEnvInstanceType?: string;
  vSwitchId?: string;
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      activatedTime: 'ActivatedTime',
      buyURL: 'BuyURL',
      capacity: 'Capacity',
      category: 'Category',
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
      name: 'Name',
      publicNetworkBandwidth: 'PublicNetworkBandwidth',
      renewURL: 'RenewURL',
      secondaryVSwitchId: 'SecondaryVSwitchId',
      status: 'Status',
      storageBundleId: 'StorageBundleId',
      taskId: 'TaskId',
      type: 'Type',
      untrustedEnvInstanceType: 'UntrustedEnvInstanceType',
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
      commonBuyInstanceId: 'string',
      createdTime: 'number',
      dataLoadInterval: 'number',
      dataLoadType: 'string',
      description: 'string',
      ecsInstanceId: 'string',
      elasticGateway: 'boolean',
      elasticNodes: DescribeGatewaysResponseBodyGatewaysGatewayElasticNodes,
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
      name: 'string',
      publicNetworkBandwidth: 'number',
      renewURL: 'string',
      secondaryVSwitchId: 'string',
      status: 'string',
      storageBundleId: 'string',
      taskId: 'string',
      type: 'string',
      untrustedEnvInstanceType: 'string',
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

export class DescribeGatewaysResponseBodyGateways extends $dara.Model {
  gateway?: DescribeGatewaysResponseBodyGatewaysGateway[];
  static names(): { [key: string]: string } {
    return {
      gateway: 'Gateway',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gateway: { 'type': 'array', 'itemType': DescribeGatewaysResponseBodyGatewaysGateway },
    };
  }

  validate() {
    if(Array.isArray(this.gateway)) {
      $dara.Model.validateArray(this.gateway);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeGatewaysResponseBody extends $dara.Model {
  /**
   * @remarks
   * The HTTP status code. A status code of 200 indicates that the request was successful.
   * 
   * @example
   * 200
   */
  code?: string;
  gateways?: DescribeGatewaysResponseBodyGateways;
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
   * The page number of the gateway list.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries returned per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 2C4A8287-66F4-45F9-84E3-866E4232C763
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of gateways in the specified gateway cluster.
   * 
   * @example
   * 2
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      gateways: 'Gateways',
      message: 'Message',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      gateways: DescribeGatewaysResponseBodyGateways,
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(this.gateways && typeof (this.gateways as any).validate === 'function') {
      (this.gateways as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

