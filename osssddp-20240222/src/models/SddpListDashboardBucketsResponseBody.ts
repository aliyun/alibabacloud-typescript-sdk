// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpListDashboardBucketsResponseBodyItemsModelTags extends $dara.Model {
  /**
   * @remarks
   * The model tag ID.
   * 
   * @example
   * 101
   */
  id?: number;
  /**
   * @remarks
   * The model tag name. Available only when the name is included in the response.
   * 
   * @example
   * Sensitive data
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SddpListDashboardBucketsResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The number of objects at each risk level, corresponding to S0 to S10 in sequence, separated by commas (,).
   * 
   * @example
   * 22,0,8,0,0,0,0,0,0,0,0
   */
  countDetails?: string;
  /**
   * @remarks
   * The bucket identifier, which is the same as the Name.
   * 
   * @example
   * example-archive
   */
  id?: string;
  /**
   * @remarks
   * The latest scan time among the recognized objects in the bucket, in the format of a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1797552000000
   */
  lastFinishTime?: number;
  /**
   * @remarks
   * The list of model tags matched in the latest recognition results of the bucket.
   */
  modelTags?: SddpListDashboardBucketsResponseBodyItemsModelTags[];
  /**
   * @remarks
   * The bucket name.
   * 
   * @example
   * example-archive
   */
  name?: string;
  /**
   * @remarks
   * The asset type code. OSS is returned for OSS buckets.
   * 
   * @example
   * OSS
   */
  productCode?: string;
  /**
   * @remarks
   * The ID of the OSS region.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The name of the OSS region.
   * 
   * @example
   * China (Hangzhou)
   */
  regionName?: string;
  /**
   * @remarks
   * The highest risk level of the recognized objects in the bucket. The risk level ID. ID `1` corresponds to `S0`, and IDs `2` to `11` correspond to `S1` to `S10` in sequence. A larger number indicates a higher risk level.
   * 
   * @example
   * 3
   */
  riskLevelId?: number;
  /**
   * @remarks
   * The number of objects in the bucket that match at least one piece of sensitive data.
   * 
   * @example
   * 8
   */
  sensitiveCount?: number;
  /**
   * @remarks
   * The ID of the recognition template used by OSS.
   * 
   * @example
   * 99
   */
  templateId?: number;
  /**
   * @remarks
   * The number of objects included in the recognition result statistics for the bucket.
   * 
   * @example
   * 30
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      countDetails: 'CountDetails',
      id: 'Id',
      lastFinishTime: 'LastFinishTime',
      modelTags: 'ModelTags',
      name: 'Name',
      productCode: 'ProductCode',
      regionId: 'RegionId',
      regionName: 'RegionName',
      riskLevelId: 'RiskLevelId',
      sensitiveCount: 'SensitiveCount',
      templateId: 'TemplateId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      countDetails: 'string',
      id: 'string',
      lastFinishTime: 'number',
      modelTags: { 'type': 'array', 'itemType': SddpListDashboardBucketsResponseBodyItemsModelTags },
      name: 'string',
      productCode: 'string',
      regionId: 'string',
      regionName: 'string',
      riskLevelId: 'number',
      sensitiveCount: 'number',
      templateId: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.modelTags)) {
      $dara.Model.validateArray(this.modelTags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SddpListDashboardBucketsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The current page number returned.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The recognition statistics for each bucket on the current page.
   */
  items?: SddpListDashboardBucketsResponseBodyItems[];
  /**
   * @remarks
   * The number of records per page used for the current pagination.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The unique identifier of the request, which can be used to query call records.
   * 
   * @example
   * 7C1D2A98-8B6C-4213-9139-861EDF84EE39
   */
  requestId?: string;
  /**
   * @remarks
   * The status of the asynchronous query. Processing indicates that the query is in progress, and Completed indicates that the results are ready.
   * 
   * @example
   * Completed
   */
  syncStatus?: string;
  /**
   * @remarks
   * The total number of records that meet the current query conditions.
   * 
   * @example
   * 12
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      items: 'Items',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      syncStatus: 'SyncStatus',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      items: { 'type': 'array', 'itemType': SddpListDashboardBucketsResponseBodyItems },
      pageSize: 'number',
      requestId: 'string',
      syncStatus: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

