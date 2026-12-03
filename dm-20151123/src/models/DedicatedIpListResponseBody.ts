// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DedicatedIpListResponseBodyIpsIpExt extends $dara.Model {
  /**
   * @remarks
   * Indicates whether auto-renewal is enabled.
   * 
   * @example
   * false
   */
  autoRenewal?: boolean;
  /**
   * @remarks
   * Indicates whether emails have been sent.
   * 
   * @example
   * true
   */
  hasSendMail?: boolean;
  /**
   * @remarks
   * The time when the warm-up status was changed. The time is in the ISO 8601 standard in UTC and accurate to milliseconds.
   * 
   * @example
   * 2025-08-07T07:23:49.329Z
   */
  lastWarmUpTypeChangedTime?: string;
  static names(): { [key: string]: string } {
    return {
      autoRenewal: 'AutoRenewal',
      hasSendMail: 'HasSendMail',
      lastWarmUpTypeChangedTime: 'LastWarmUpTypeChangedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoRenewal: 'boolean',
      hasSendMail: 'boolean',
      lastWarmUpTypeChangedTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DedicatedIpListResponseBodyIps extends $dara.Model {
  /**
   * @remarks
   * The expiration time. The time is in the ISO 8601 standard in UTC and accurate to seconds.
   * 
   * @example
   * 2025-06-12T09:19:20Z
   */
  expiredTime?: string;
  /**
   * @remarks
   * The IP address ID, which is the same as the purchased instance ID.
   * 
   * @example
   * dmipsg15cdc5517xxxxxx696b25f47xxx8627f
   */
  id?: string;
  /**
   * @remarks
   * The purchased instance ID.
   * 
   * @example
   * dmipsg15cdc5517xxxxxx696b25f47xxx8627f
   */
  instanceId?: string;
  /**
   * @remarks
   * IP
   * 
   * @example
   * 121.77.140.211
   */
  ip?: string;
  /**
   * @remarks
   * The extended information.
   */
  ipExt?: DedicatedIpListResponseBodyIpsIpExt;
  /**
   * @remarks
   * The name of the IP pool to which the IP address belongs.
   * 
   * @example
   * demo-ip-pool
   */
  ipPoolName?: string;
  /**
   * @remarks
   * The time when the IP address was purchased. The time is in the ISO 8601 standard in UTC and accurate to seconds.
   * 
   * @example
   * 2025-05-12T09:19:20Z
   */
  startTime?: string;
  /**
   * @remarks
   * The status of the IP address.
   * 
   * @example
   * sold
   */
  status?: string;
  /**
   * @remarks
   * The warm-up status.
   * 
   * @example
   * finish
   */
  warmupStatus?: string;
  /**
   * @remarks
   * The warm-up method.
   * 
   * @example
   * cusSelfManager
   */
  warmupType?: string;
  /**
   * @remarks
   * The zone ID of the IP address.
   * 
   * - ap-southeast-1a
   * - ap-southeast-1b
   * - cn-hangzhou-k
   * - cn-shanghai-l
   * - eu-central-1a
   * - eu-central-1b
   * - us-east-1a
   * - us-east-1b
   * 
   * @example
   * ap-southeast-1a
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      expiredTime: 'ExpiredTime',
      id: 'Id',
      instanceId: 'InstanceId',
      ip: 'Ip',
      ipExt: 'IpExt',
      ipPoolName: 'IpPoolName',
      startTime: 'StartTime',
      status: 'Status',
      warmupStatus: 'WarmupStatus',
      warmupType: 'WarmupType',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expiredTime: 'string',
      id: 'string',
      instanceId: 'string',
      ip: 'string',
      ipExt: DedicatedIpListResponseBodyIpsIpExt,
      ipPoolName: 'string',
      startTime: 'string',
      status: 'string',
      warmupStatus: 'string',
      warmupType: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    if(this.ipExt && typeof (this.ipExt as any).validate === 'function') {
      (this.ipExt as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DedicatedIpListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  currentPage?: number;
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
   * The list of IP addresses.
   */
  ips?: DedicatedIpListResponseBodyIps[];
  /**
   * @remarks
   * The number of entries per page.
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
   * 3F6950C8-BF20-5E72-9D01-3DF908520C01
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of purchased IP addresses.
   * 
   * @example
   * 5
   */
  totalCounts?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      hasMore: 'HasMore',
      ips: 'Ips',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCounts: 'TotalCounts',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      hasMore: 'boolean',
      ips: { 'type': 'array', 'itemType': DedicatedIpListResponseBodyIps },
      pageSize: 'number',
      requestId: 'string',
      totalCounts: 'number',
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

