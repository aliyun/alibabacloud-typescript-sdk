// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeIspFlushCacheInstancesResponseBodyIspFlushCacheInstancesQuotaInfo extends $dara.Model {
  /**
   * @remarks
   * The total cache refresh quota available to the instance.
   * 
   * @example
   * 0
   */
  instanceQuota?: number;
  /**
   * @remarks
   * The used cache refresh quota of the instance.
   * 
   * @example
   * 0
   */
  instanceQuotaUsed?: number;
  static names(): { [key: string]: string } {
    return {
      instanceQuota: 'InstanceQuota',
      instanceQuotaUsed: 'InstanceQuotaUsed',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceQuota: 'number',
      instanceQuotaUsed: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeIspFlushCacheInstancesResponseBodyIspFlushCacheInstances extends $dara.Model {
  /**
   * @remarks
   * The time when the instance expires. The time is in UTC and follows the yyyy-MM-ddTHH:mmZ format.
   * 
   * @example
   * 2024-06-14T00:00Z
   */
  expireTime?: string;
  /**
   * @remarks
   * The UNIX timestamp in milliseconds when the instance expires.
   * 
   * @example
   * 1718323200000
   */
  expireTimestamp?: number;
  /**
   * @remarks
   * The ID of the cache refresh instance.
   * 
   * @example
   * instance-123
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the cache refresh instance.
   * 
   * @example
   * updated-name
   */
  instanceName?: string;
  /**
   * @remarks
   * The ISP to which the instance belongs. Valid values: TELECOM.
   * 
   * @example
   * TELECOM
   */
  isp?: string;
  /**
   * @remarks
   * The cache refresh quota information for the instance.
   */
  quotaInfo?: DescribeIspFlushCacheInstancesResponseBodyIspFlushCacheInstancesQuotaInfo;
  /**
   * @remarks
   * The instance status. Valid values: NORMAL for normal, EXHAUSTED for quota exhausted, and EXPIRED for expired.
   * 
   * @example
   * NORMAL
   */
  status?: string;
  /**
   * @remarks
   * The version code of the plan associated with the instance.
   * 
   * @example
   * 1.0
   */
  versionCode?: string;
  static names(): { [key: string]: string } {
    return {
      expireTime: 'ExpireTime',
      expireTimestamp: 'ExpireTimestamp',
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      isp: 'Isp',
      quotaInfo: 'QuotaInfo',
      status: 'Status',
      versionCode: 'VersionCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expireTime: 'string',
      expireTimestamp: 'number',
      instanceId: 'string',
      instanceName: 'string',
      isp: 'string',
      quotaInfo: DescribeIspFlushCacheInstancesResponseBodyIspFlushCacheInstancesQuotaInfo,
      status: 'string',
      versionCode: 'string',
    };
  }

  validate() {
    if(this.quotaInfo && typeof (this.quotaInfo as any).validate === 'function') {
      (this.quotaInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeIspFlushCacheInstancesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ISP cache refresh instances that match the query conditions.
   */
  ispFlushCacheInstances?: DescribeIspFlushCacheInstancesResponseBodyIspFlushCacheInstances[];
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries returned per page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 536E9CAD-DB30-4647-AC87-AA5CC38C5382
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries that match the query conditions.
   * 
   * @example
   * 1
   */
  totalItems?: number;
  /**
   * @remarks
   * The total number of pages that match the query conditions.
   * 
   * @example
   * 1
   */
  totalPages?: number;
  static names(): { [key: string]: string } {
    return {
      ispFlushCacheInstances: 'IspFlushCacheInstances',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalItems: 'TotalItems',
      totalPages: 'TotalPages',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ispFlushCacheInstances: { 'type': 'array', 'itemType': DescribeIspFlushCacheInstancesResponseBodyIspFlushCacheInstances },
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalItems: 'number',
      totalPages: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.ispFlushCacheInstances)) {
      $dara.Model.validateArray(this.ispFlushCacheInstances);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

