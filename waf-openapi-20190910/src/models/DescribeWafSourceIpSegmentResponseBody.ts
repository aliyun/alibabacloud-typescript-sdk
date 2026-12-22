// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeWafSourceIpSegmentResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of CIDR blocks of back-to-origin IP addresses used by IPv6 protection clusters.
   * 
   * @example
   * 39.XXX.XXX.0/24,……,2408:400a:XXXX:XXXX::/56
   */
  ipV6s?: string;
  /**
   * @remarks
   * The list of CIDR blocks of back-to-origin IP addresses used by IPv4 protection clusters.
   * 
   * @example
   * 47.XXX.XXX.192/26,……,47.XXX.XXX.0/24
   */
  ips?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * AB2F5E31-EE96-4FD7-9560-45FF****77FF
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      ipV6s: 'IpV6s',
      ips: 'Ips',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ipV6s: 'string',
      ips: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

