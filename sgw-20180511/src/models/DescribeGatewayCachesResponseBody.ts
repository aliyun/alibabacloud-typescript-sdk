// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGatewayCachesResponseBodyCachesCache extends $dara.Model {
  buyURL?: string;
  cacheId?: string;
  cacheType?: string;
  expireStatus?: number;
  expiredTime?: number;
  iops?: number;
  isDirectExpand?: string;
  isNoPartition?: boolean;
  isUsed?: boolean;
  localFilePath?: string;
  performanceLevel?: string;
  renewURL?: string;
  sizeInGB?: number;
  subscriptionInstanceId?: string;
  static names(): { [key: string]: string } {
    return {
      buyURL: 'BuyURL',
      cacheId: 'CacheId',
      cacheType: 'CacheType',
      expireStatus: 'ExpireStatus',
      expiredTime: 'ExpiredTime',
      iops: 'Iops',
      isDirectExpand: 'IsDirectExpand',
      isNoPartition: 'IsNoPartition',
      isUsed: 'IsUsed',
      localFilePath: 'LocalFilePath',
      performanceLevel: 'PerformanceLevel',
      renewURL: 'RenewURL',
      sizeInGB: 'SizeInGB',
      subscriptionInstanceId: 'SubscriptionInstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      buyURL: 'string',
      cacheId: 'string',
      cacheType: 'string',
      expireStatus: 'number',
      expiredTime: 'number',
      iops: 'number',
      isDirectExpand: 'string',
      isNoPartition: 'boolean',
      isUsed: 'boolean',
      localFilePath: 'string',
      performanceLevel: 'string',
      renewURL: 'string',
      sizeInGB: 'number',
      subscriptionInstanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeGatewayCachesResponseBodyCaches extends $dara.Model {
  cache?: DescribeGatewayCachesResponseBodyCachesCache[];
  static names(): { [key: string]: string } {
    return {
      cache: 'Cache',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cache: { 'type': 'array', 'itemType': DescribeGatewayCachesResponseBodyCachesCache },
    };
  }

  validate() {
    if(Array.isArray(this.cache)) {
      $dara.Model.validateArray(this.cache);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeGatewayCachesResponseBody extends $dara.Model {
  caches?: DescribeGatewayCachesResponseBodyCaches;
  /**
   * @remarks
   * The status code. A status code of 200 indicates that the request is successful.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The message that is returned.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 40797B4D-09D9-482E-B163-CCB568BADE35
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      caches: 'Caches',
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      caches: DescribeGatewayCachesResponseBodyCaches,
      code: 'string',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.caches && typeof (this.caches as any).validate === 'function') {
      (this.caches as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

