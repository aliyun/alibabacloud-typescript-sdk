// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeInstanceIdsResponseBodyInstanceIds extends $dara.Model {
  /**
   * @remarks
   * The edition of the instance. Valid values:
   * 
   * - **0**: Anti-DDoS Pro or Anti-DDoS Premium (outside the Chinese mainland) Insurance Edition.
   * - **1**: Anti-DDoS Pro or Anti-DDoS Premium (outside the Chinese mainland) Unlimited Edition.
   * - **2**: Anti-DDoS Pro or Anti-DDoS Premium (outside the Chinese mainland) acceleration line.
   * - **3**: Anti-DDoS Pro or Anti-DDoS Premium (outside the Chinese mainland) secure acceleration line.
   * - **9**: Anti-DDoS Pro or Anti-DDoS Premium (the Chinese mainland) Professional Edition.
   * 
   * @example
   * 9
   */
  edition?: number;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * ddoscoo-cn-zvp2eibz****
   */
  instanceId?: string;
  /**
   * @remarks
   * The IP address forwarding mode of the instance. Valid values:
   * 
   * - **fnat**: The IP version of the origin server is the same as that of the client. Requests from IPv4 clients are forwarded to IPv4 origin servers, and requests from IPv6 clients are forwarded to IPv6 origin servers.
   * - **v6tov4**: Requests from both IPv6 and IPv4 clients are forwarded to IPv4 origin servers.
   * 
   * @example
   * fnat
   */
  ipMode?: string;
  /**
   * @remarks
   * The IP protocol version of the instance. Valid values:
   * 
   * - **Ipv4**: IPv4
   * - **Ipv6**: IPv6
   * 
   * @example
   * Ipv4
   */
  ipVersion?: string;
  /**
   * @remarks
   * The remark of the instance.
   * 
   * @example
   * test
   */
  remark?: string;
  static names(): { [key: string]: string } {
    return {
      edition: 'Edition',
      instanceId: 'InstanceId',
      ipMode: 'IpMode',
      ipVersion: 'IpVersion',
      remark: 'Remark',
    };
  }

  static types(): { [key: string]: any } {
    return {
      edition: 'number',
      instanceId: 'string',
      ipMode: 'string',
      ipVersion: 'string',
      remark: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeInstanceIdsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The IDs, editions, remarks, and IP address types of the Anti-DDoS Pro or Anti-DDoS Premium instances.
   */
  instanceIds?: DescribeInstanceIdsResponseBodyInstanceIds[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 310A41FD-0990-5610-92E0-A6A55D7C6444
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceIds: 'InstanceIds',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceIds: { 'type': 'array', 'itemType': DescribeInstanceIdsResponseBodyInstanceIds },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.instanceIds)) {
      $dara.Model.validateArray(this.instanceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

