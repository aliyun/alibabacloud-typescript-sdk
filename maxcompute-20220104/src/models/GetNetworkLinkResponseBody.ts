// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetNetworkLinkResponseBodyDataPassthroughProperties extends $dara.Model {
  /**
   * @remarks
   * The ID of the security group used by the passthrough connection.
   * 
   * @example
   * sg-2ze9v7m3p6k8x4t1s2ab
   */
  securityGroup?: string;
  /**
   * @remarks
   * The ID of the vSwitch used by the passthrough connection.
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

export class GetNetworkLinkResponseBodyDataReverseaccessProperties extends $dara.Model {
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
   * The active zone ID of the reverse access network connectivity.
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

export class GetNetworkLinkResponseBodyData extends $dara.Model {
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
   * The name of the network connectivity.
   * 
   * @example
   * analytics-vpc-link
   */
  name?: string;
  /**
   * @remarks
   * The network configurations of the passthrough network connectivity, including the vSwitch and security group.
   */
  passthroughProperties?: GetNetworkLinkResponseBodyDataPassthroughProperties;
  /**
   * @remarks
   * The region ID of the network connectivity.
   * 
   * @example
   * cn-beijing
   */
  region?: string;
  /**
   * @remarks
   * The configurations of the reverse access network connectivity, including the destination address and active zone.
   */
  reverseaccessProperties?: GetNetworkLinkResponseBodyDataReverseaccessProperties;
  /**
   * @remarks
   * The current status of the network connectivity.
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  /**
   * @remarks
   * The type of the network connectivity, such as PASSTHROUGH or reverse access (REVERSEACCESS).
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
      passthroughProperties: GetNetworkLinkResponseBodyDataPassthroughProperties,
      region: 'string',
      reverseaccessProperties: GetNetworkLinkResponseBodyDataReverseaccessProperties,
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

export class GetNetworkLinkResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business data of the network connectivity.
   */
  data?: GetNetworkLinkResponseBodyData;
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
   * The unique identifier of the API request. You can use this ID to troubleshoot issues.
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
      data: GetNetworkLinkResponseBodyData,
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

