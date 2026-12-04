// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeOfficeSiteIpv6InfoResponseBodyIpv6Info extends $dara.Model {
  /**
   * @remarks
   * The IPv6 Internet bandwidth configured for the office network.
   * 
   * @example
   * 2
   */
  bandwidth?: number;
  /**
   * @remarks
   * The billing method for the IPv6 Internet bandwidth.
   * 
   * @example
   * PayByBandwidth
   */
  internetChargeType?: string;
  /**
   * @remarks
   * The ID of the IPv6 gateway associated with the office network.
   * 
   * @example
   * ipv6gw-hp3rwmtmfhgis****
   */
  ipv6GatewayId?: string;
  static names(): { [key: string]: string } {
    return {
      bandwidth: 'Bandwidth',
      internetChargeType: 'InternetChargeType',
      ipv6GatewayId: 'Ipv6GatewayId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bandwidth: 'number',
      internetChargeType: 'string',
      ipv6GatewayId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeOfficeSiteIpv6InfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The IPv6 gateway and Internet bandwidth configurations of the office network.
   */
  ipv6Info?: DescribeOfficeSiteIpv6InfoResponseBodyIpv6Info;
  /**
   * @remarks
   * The unique identifier of the request.
   * 
   * @example
   * A87DBB05-653A-5E4B-B72B-5F4A1E07****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      ipv6Info: 'Ipv6Info',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ipv6Info: DescribeOfficeSiteIpv6InfoResponseBodyIpv6Info,
      requestId: 'string',
    };
  }

  validate() {
    if(this.ipv6Info && typeof (this.ipv6Info as any).validate === 'function') {
      (this.ipv6Info as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

