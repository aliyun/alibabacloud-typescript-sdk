// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEndpointByRegionResponseBodyDataClassic extends $dara.Model {
  /**
   * @remarks
   * The endpoint used to access the MaxCompute service over the Alibaba Cloud product interconnect network.
   * 
   * @example
   * https://service.cn-hangzhou-intranet.maxcompute.aliyun-inc.com/api
   */
  mcEndpoint?: string;
  /**
   * @remarks
   * The endpoint used for Tunnel data transfer over the Alibaba Cloud product interconnect network.
   * 
   * @example
   * https://dt.cn-hangzhou-intranet.maxcompute.aliyun-inc.com
   */
  tunnelEndpoint?: string;
  static names(): { [key: string]: string } {
    return {
      mcEndpoint: 'mcEndpoint',
      tunnelEndpoint: 'tunnelEndpoint',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mcEndpoint: 'string',
      tunnelEndpoint: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListEndpointByRegionResponseBodyDataExternal extends $dara.Model {
  /**
   * @remarks
   * The endpoint for public network access to the MaxCompute service.
   * 
   * @example
   * https://service.cn-hangzhou.maxcompute.aliyun.com/api
   */
  mcEndpoint?: string;
  /**
   * @remarks
   * The endpoint used for Tunnel data transfer over the Internet.
   * 
   * @example
   * https://dt.cn-hangzhou.maxcompute.aliyun.com
   */
  tunnelEndpoint?: string;
  static names(): { [key: string]: string } {
    return {
      mcEndpoint: 'mcEndpoint',
      tunnelEndpoint: 'tunnelEndpoint',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mcEndpoint: 'string',
      tunnelEndpoint: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListEndpointByRegionResponseBodyDataVpc extends $dara.Model {
  /**
   * @remarks
   * The endpoint used to access the MaxCompute service over a VPC.
   * 
   * @example
   * https://service.cn-hangzhou-vpc.maxcompute.aliyun-inc.com/api
   */
  mcEndpoint?: string;
  /**
   * @remarks
   * The endpoint used for Tunnel data transfer over a VPC.
   * 
   * @example
   * https://dt.cn-hangzhou-vpc.maxcompute.aliyun-inc.com
   */
  tunnelEndpoint?: string;
  static names(): { [key: string]: string } {
    return {
      mcEndpoint: 'mcEndpoint',
      tunnelEndpoint: 'tunnelEndpoint',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mcEndpoint: 'string',
      tunnelEndpoint: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListEndpointByRegionResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The MaxCompute service and Tunnel endpoints for the Alibaba Cloud product interconnect network. The API retains the classic field name.
   */
  classic?: ListEndpointByRegionResponseBodyDataClassic;
  /**
   * @remarks
   * The MaxCompute service and Tunnel endpoints for the Internet.
   */
  external?: ListEndpointByRegionResponseBodyDataExternal;
  /**
   * @remarks
   * The ID of the MaxCompute region to which these endpoints belong.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The MaxCompute service and Tunnel endpoints for Virtual Private Cloud (VPC).
   */
  vpc?: ListEndpointByRegionResponseBodyDataVpc;
  static names(): { [key: string]: string } {
    return {
      classic: 'classic',
      external: 'external',
      region: 'region',
      vpc: 'vpc',
    };
  }

  static types(): { [key: string]: any } {
    return {
      classic: ListEndpointByRegionResponseBodyDataClassic,
      external: ListEndpointByRegionResponseBodyDataExternal,
      region: 'string',
      vpc: ListEndpointByRegionResponseBodyDataVpc,
    };
  }

  validate() {
    if(this.classic && typeof (this.classic as any).validate === 'function') {
      (this.classic as any).validate();
    }
    if(this.external && typeof (this.external as any).validate === 'function') {
      (this.external as any).validate();
    }
    if(this.vpc && typeof (this.vpc as any).validate === 'function') {
      (this.vpc as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListEndpointByRegionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The MaxCompute service and Tunnel endpoints for various network types in the region.
   */
  data?: ListEndpointByRegionResponseBodyData;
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
   * The HTTP status code returned when the request fails.
   * 
   * @example
   * 400
   */
  httpCode?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * EFAB5AA9-394A-5B28-81FB-A32F03C4DD13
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
      data: ListEndpointByRegionResponseBodyData,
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

