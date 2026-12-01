// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSitePairsResponseBodySitePairsSitePairReplicationStatistics extends $dara.Model {
  critical?: number;
  healthy?: number;
  notApplicable?: number;
  warning?: number;
  static names(): { [key: string]: string } {
    return {
      critical: 'Critical',
      healthy: 'Healthy',
      notApplicable: 'NotApplicable',
      warning: 'Warning',
    };
  }

  static types(): { [key: string]: any } {
    return {
      critical: 'number',
      healthy: 'number',
      notApplicable: 'number',
      warning: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSitePairsResponseBodySitePairsSitePair extends $dara.Model {
  cloudSiteName?: string;
  createdTime?: number;
  localSiteName?: string;
  primarySiteId?: string;
  primarySiteName?: string;
  replicationStatistics?: DescribeSitePairsResponseBodySitePairsSitePairReplicationStatistics;
  secondarySiteId?: string;
  secondarySiteName?: string;
  serverCount?: number;
  sitePairId?: string;
  sitePairType?: string;
  version?: string;
  static names(): { [key: string]: string } {
    return {
      cloudSiteName: 'CloudSiteName',
      createdTime: 'CreatedTime',
      localSiteName: 'LocalSiteName',
      primarySiteId: 'PrimarySiteId',
      primarySiteName: 'PrimarySiteName',
      replicationStatistics: 'ReplicationStatistics',
      secondarySiteId: 'SecondarySiteId',
      secondarySiteName: 'SecondarySiteName',
      serverCount: 'ServerCount',
      sitePairId: 'SitePairId',
      sitePairType: 'SitePairType',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cloudSiteName: 'string',
      createdTime: 'number',
      localSiteName: 'string',
      primarySiteId: 'string',
      primarySiteName: 'string',
      replicationStatistics: DescribeSitePairsResponseBodySitePairsSitePairReplicationStatistics,
      secondarySiteId: 'string',
      secondarySiteName: 'string',
      serverCount: 'number',
      sitePairId: 'string',
      sitePairType: 'string',
      version: 'string',
    };
  }

  validate() {
    if(this.replicationStatistics && typeof (this.replicationStatistics as any).validate === 'function') {
      (this.replicationStatistics as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSitePairsResponseBodySitePairs extends $dara.Model {
  sitePair?: DescribeSitePairsResponseBodySitePairsSitePair[];
  static names(): { [key: string]: string } {
    return {
      sitePair: 'sitePair',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sitePair: { 'type': 'array', 'itemType': DescribeSitePairsResponseBodySitePairsSitePair },
    };
  }

  validate() {
    if(Array.isArray(this.sitePair)) {
      $dara.Model.validateArray(this.sitePair);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSitePairsResponseBody extends $dara.Model {
  /**
   * @remarks
   * Status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * Error message.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * Current page number.
   * 
   * @example
   * 5
   */
  pageNumber?: number;
  /**
   * @remarks
   * Number of entries per page for paged query. Default value is 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * Request ID
   * 
   * @example
   * 24CFBF97-EAD7-5D53-8D50-7F9E9D20C3A3
   */
  requestId?: string;
  sitePairs?: DescribeSitePairsResponseBodySitePairs;
  /**
   * @remarks
   * Indicates whether the operation succeeded.
   * 
   * @example
   * True
   */
  success?: boolean;
  /**
   * @remarks
   * Total quantity.
   * 
   * @example
   * 28
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      sitePairs: 'SitePairs',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      sitePairs: DescribeSitePairsResponseBodySitePairs,
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(this.sitePairs && typeof (this.sitePairs as any).validate === 'function') {
      (this.sitePairs as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

