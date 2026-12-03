// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DedicatedIpPoolListResponseBodyIpPoolsIps extends $dara.Model {
  /**
   * @remarks
   * The instance ID.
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
   * us-east-1b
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

export class DedicatedIpPoolListResponseBodyIpPools extends $dara.Model {
  /**
   * @remarks
   * The time when the IP pool was created. The time follows the ISO 8601 standard in UTC and is accurate to seconds.
   * 
   * @example
   * 2025-05-23T07:41:43Z
   */
  createTime?: string;
  /**
   * @remarks
   * The ID of the IP pool.
   * 
   * @example
   * 55xxxcff-ff22-4c00-854b-8997xxxxxx3a
   */
  id?: string;
  /**
   * @remarks
   * The number of source IP addresses.
   * 
   * @example
   * 1
   */
  ipCount?: number;
  /**
   * @remarks
   * The list of IP addresses.
   */
  ips?: DedicatedIpPoolListResponseBodyIpPoolsIps[];
  /**
   * @remarks
   * The name of the IP pool.
   * 
   * @example
   * demo-ip-pool
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      id: 'Id',
      ipCount: 'IpCount',
      ips: 'Ips',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      id: 'string',
      ipCount: 'number',
      ips: { 'type': 'array', 'itemType': DedicatedIpPoolListResponseBodyIpPoolsIps },
      name: 'string',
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

export class DedicatedIpPoolListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  currentPage?: string;
  /**
   * @remarks
   * Indicates whether more pages are available.
   * 
   * @example
   * false
   */
  hasMore?: boolean;
  /**
   * @remarks
   * The list of IP pools.
   */
  ipPools?: DedicatedIpPoolListResponseBodyIpPools[];
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 01A0AD1B-88B4-5A4F-88CE-110A1220F303
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries that match the query conditions.
   * 
   * @example
   * 5
   */
  totalCounts?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      hasMore: 'HasMore',
      ipPools: 'IpPools',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCounts: 'TotalCounts',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'string',
      hasMore: 'boolean',
      ipPools: { 'type': 'array', 'itemType': DedicatedIpPoolListResponseBodyIpPools },
      pageSize: 'string',
      requestId: 'string',
      totalCounts: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.ipPools)) {
      $dara.Model.validateArray(this.ipPools);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

