// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeInboundEndpointsResponseBodyInboundEndpointsInboundEndpointIpConfigsIpConfig extends $dara.Model {
  azId?: string;
  cidrBlock?: string;
  ip?: string;
  vSwitchId?: string;
  static names(): { [key: string]: string } {
    return {
      azId: 'AzId',
      cidrBlock: 'CidrBlock',
      ip: 'Ip',
      vSwitchId: 'VSwitchId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      azId: 'string',
      cidrBlock: 'string',
      ip: 'string',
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

export class DescribeInboundEndpointsResponseBodyInboundEndpointsInboundEndpointIpConfigs extends $dara.Model {
  ipConfig?: DescribeInboundEndpointsResponseBodyInboundEndpointsInboundEndpointIpConfigsIpConfig[];
  static names(): { [key: string]: string } {
    return {
      ipConfig: 'IpConfig',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ipConfig: { 'type': 'array', 'itemType': DescribeInboundEndpointsResponseBodyInboundEndpointsInboundEndpointIpConfigsIpConfig },
    };
  }

  validate() {
    if(Array.isArray(this.ipConfig)) {
      $dara.Model.validateArray(this.ipConfig);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeInboundEndpointsResponseBodyInboundEndpointsInboundEndpoint extends $dara.Model {
  createTime?: string;
  createTimestamp?: number;
  endpointType?: string;
  id?: string;
  ipConfigs?: DescribeInboundEndpointsResponseBodyInboundEndpointsInboundEndpointIpConfigs;
  name?: string;
  securityGroupId?: string;
  specVersion?: string;
  status?: string;
  updateTime?: string;
  updateTimestamp?: number;
  vpcId?: string;
  vpcName?: string;
  vpcRegionId?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      createTimestamp: 'CreateTimestamp',
      endpointType: 'EndpointType',
      id: 'Id',
      ipConfigs: 'IpConfigs',
      name: 'Name',
      securityGroupId: 'SecurityGroupId',
      specVersion: 'SpecVersion',
      status: 'Status',
      updateTime: 'UpdateTime',
      updateTimestamp: 'UpdateTimestamp',
      vpcId: 'VpcId',
      vpcName: 'VpcName',
      vpcRegionId: 'VpcRegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      createTimestamp: 'number',
      endpointType: 'string',
      id: 'string',
      ipConfigs: DescribeInboundEndpointsResponseBodyInboundEndpointsInboundEndpointIpConfigs,
      name: 'string',
      securityGroupId: 'string',
      specVersion: 'string',
      status: 'string',
      updateTime: 'string',
      updateTimestamp: 'number',
      vpcId: 'string',
      vpcName: 'string',
      vpcRegionId: 'string',
    };
  }

  validate() {
    if(this.ipConfigs && typeof (this.ipConfigs as any).validate === 'function') {
      (this.ipConfigs as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeInboundEndpointsResponseBodyInboundEndpoints extends $dara.Model {
  inboundEndpoint?: DescribeInboundEndpointsResponseBodyInboundEndpointsInboundEndpoint[];
  static names(): { [key: string]: string } {
    return {
      inboundEndpoint: 'InboundEndpoint',
    };
  }

  static types(): { [key: string]: any } {
    return {
      inboundEndpoint: { 'type': 'array', 'itemType': DescribeInboundEndpointsResponseBodyInboundEndpointsInboundEndpoint },
    };
  }

  validate() {
    if(Array.isArray(this.inboundEndpoint)) {
      $dara.Model.validateArray(this.inboundEndpoint);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeInboundEndpointsResponseBody extends $dara.Model {
  inboundEndpoints?: DescribeInboundEndpointsResponseBodyInboundEndpoints;
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 2
   */
  pageNumber?: number;
  /**
   * @remarks
   * The page size.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 39CB16E5-4180-49F2-A060-23C0ECEB80D9
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of items.
   * 
   * @example
   * 100
   */
  totalItems?: number;
  /**
   * @remarks
   * The total number of pages.
   * 
   * @example
   * 1
   */
  totalPages?: number;
  static names(): { [key: string]: string } {
    return {
      inboundEndpoints: 'InboundEndpoints',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalItems: 'TotalItems',
      totalPages: 'TotalPages',
    };
  }

  static types(): { [key: string]: any } {
    return {
      inboundEndpoints: DescribeInboundEndpointsResponseBodyInboundEndpoints,
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalItems: 'number',
      totalPages: 'number',
    };
  }

  validate() {
    if(this.inboundEndpoints && typeof (this.inboundEndpoints as any).validate === 'function') {
      (this.inboundEndpoints as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

