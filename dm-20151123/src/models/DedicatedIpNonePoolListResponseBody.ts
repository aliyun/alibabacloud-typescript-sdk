// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DedicatedIpNonePoolListResponseBodyIps extends $dara.Model {
  /**
   * @remarks
   * The instance ID of the purchased instance.
   * 
   * @example
   * dmipsg15cdc5517xxxxxx696b25f47xxx8627f
   */
  id?: string;
  /**
   * @remarks
   * The IP address.
   * 
   * @example
   * 172.20.2.246
   */
  ip?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * ap-southeast-1a
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      ip: 'Ip',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      ip: 'string',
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

export class DedicatedIpNonePoolListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The information about the IP addresses that are not added to the IP pool.
   */
  ips?: DedicatedIpNonePoolListResponseBodyIps[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 53A4BD94-03B9-5D53-B8D7-19F200908C81
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      ips: 'Ips',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ips: { 'type': 'array', 'itemType': DedicatedIpNonePoolListResponseBodyIps },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.ips)) {
      $dara.Model.validateArray(this.ips);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

