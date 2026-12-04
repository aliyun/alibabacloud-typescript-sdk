// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListNetworkLinksResponseBodyDataNetworkLinkInfoListPassthroughProperties extends $dara.Model {
  /**
   * @remarks
   * The security group in the selected VPC.
   * 
   * @example
   * sg-2ze9v7m3p6k8x4t1s2ab
   */
  securityGroup?: string;
  /**
   * @remarks
   * The vSwitch ID.
   * 
   * @example
   * vsw-2ze9v7m3p6k8x4t1s2ab
   */
  vSwitchId?: string;
  static names(): { [key: string]: string } {
    return {
      securityGroup: 'securityGroup',
      vSwitchId: 'vSwitchId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      securityGroup: 'string',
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

export class ListNetworkLinksResponseBodyDataNetworkLinkInfoListReverseaccessProperties extends $dara.Model {
  /**
   * @remarks
   * The destination IP address or domain name and port for reverse access. Multiple destinations are separated by semicolons.
   * 
   * @example
   * 192.0.2.10:443
   */
  target?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-beijing-a
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      target: 'target',
      zoneId: 'zoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      target: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListNetworkLinksResponseBodyDataNetworkLinkInfoList extends $dara.Model {
  /**
   * @remarks
   * The creation time of the network connectivity. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1661914382000
   */
  createTime?: number;
  /**
   * @remarks
   * The name of the network link.
   * 
   * @example
   * analytics-vpc-link
   */
  name?: string;
  /**
   * @remarks
   * The network configuration of the pass-through network connectivity, including the vSwitch and security group. To retrieve this configuration, invoke GetNetworkLink.
   */
  passthroughProperties?: ListNetworkLinksResponseBodyDataNetworkLinkInfoListPassthroughProperties;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-beijing
   */
  region?: string;
  /**
   * @remarks
   * The configuration of the reverse access network connectivity, including the destination address and active zone. To retrieve this configuration, invoke GetNetworkLink.
   */
  reverseaccessProperties?: ListNetworkLinksResponseBodyDataNetworkLinkInfoListReverseaccessProperties;
  /**
   * @remarks
   * The status.
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  /**
   * @remarks
   * The network type.
   * 
   * @example
   * PASSTHROUGH
   */
  type?: string;
  /**
   * @remarks
   * The ID of the VPC associated with the network connectivity.
   * 
   * @example
   * vpc-2ze9v7m3p6k8x4t1s2ab
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'createTime',
      name: 'name',
      passthroughProperties: 'passthroughProperties',
      region: 'region',
      reverseaccessProperties: 'reverseaccessProperties',
      status: 'status',
      type: 'type',
      vpcId: 'vpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'number',
      name: 'string',
      passthroughProperties: ListNetworkLinksResponseBodyDataNetworkLinkInfoListPassthroughProperties,
      region: 'string',
      reverseaccessProperties: ListNetworkLinksResponseBodyDataNetworkLinkInfoListReverseaccessProperties,
      status: 'string',
      type: 'string',
      vpcId: 'string',
    };
  }

  validate() {
    if(this.passthroughProperties && typeof (this.passthroughProperties as any).validate === 'function') {
      (this.passthroughProperties as any).validate();
    }
    if(this.reverseaccessProperties && typeof (this.reverseaccessProperties as any).validate === 'function') {
      (this.reverseaccessProperties as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListNetworkLinksResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of network link information.
   */
  networkLinkInfoList?: ListNetworkLinksResponseBodyDataNetworkLinkInfoList[];
  static names(): { [key: string]: string } {
    return {
      networkLinkInfoList: 'networkLinkInfoList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      networkLinkInfoList: { 'type': 'array', 'itemType': ListNetworkLinksResponseBodyDataNetworkLinkInfoList },
    };
  }

  validate() {
    if(Array.isArray(this.networkLinkInfoList)) {
      $dara.Model.validateArray(this.networkLinkInfoList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListNetworkLinksResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   */
  data?: ListNetworkLinksResponseBodyData;
  /**
   * @remarks
   * The error code returned when the request fails.
   * 
   * @example
   * InvalidArgument
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * The specified parameter is invalid.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code of the request.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0be3e0aa16667684362147582e038f
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListNetworkLinksResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

