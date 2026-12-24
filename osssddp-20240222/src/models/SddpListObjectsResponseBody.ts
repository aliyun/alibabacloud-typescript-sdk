// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpListObjectsResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The name of the OSS bucket.
   * 
   * @example
   * example-archive
   */
  bucketName?: string;
  /**
   * @remarks
   * The file category code. You can call the SddpListFileCategories operation to obtain it.
   * 
   * @example
   * 3
   */
  fileCategoryCode?: number;
  /**
   * @remarks
   * The name of the file category.
   * 
   * @example
   * Document
   */
  fileCategoryName?: string;
  /**
   * @remarks
   * The object identifier, which is the same as Name.
   * 
   * @example
   * reports/2026/summary.pdf
   */
  id?: string;
  /**
   * @remarks
   * The latest scan time of the object, which is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1797552000000
   */
  lastScanTime?: number;
  /**
   * @remarks
   * The full name of the object, which is the object key. It includes the directory prefix and is case-sensitive.
   * 
   * @example
   * reports/2026/summary.pdf
   */
  name?: string;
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
   * The risk level of the object recognition result. ID `1` corresponds to `S0`, and IDs `2` to `11` correspond to `S1` to `S10` in sequence. A larger number indicates a higher risk level.
   * 
   * @example
   * 3
   */
  riskLevelId?: number;
  /**
   * @remarks
   * The number of recognition rules hit by the object.
   * 
   * @example
   * 3
   */
  ruleCount?: number;
  /**
   * @remarks
   * The number of sensitive data entries hit in the object.
   * 
   * @example
   * 12
   */
  sensitiveCount?: number;
  /**
   * @remarks
   * The size of the object, in bytes.
   * 
   * @example
   * 1048576
   */
  size?: number;
  static names(): { [key: string]: string } {
    return {
      bucketName: 'BucketName',
      fileCategoryCode: 'FileCategoryCode',
      fileCategoryName: 'FileCategoryName',
      id: 'Id',
      lastScanTime: 'LastScanTime',
      name: 'Name',
      regionId: 'RegionId',
      riskLevelId: 'RiskLevelId',
      ruleCount: 'RuleCount',
      sensitiveCount: 'SensitiveCount',
      size: 'Size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketName: 'string',
      fileCategoryCode: 'number',
      fileCategoryName: 'string',
      id: 'string',
      lastScanTime: 'number',
      name: 'string',
      regionId: 'string',
      riskLevelId: 'number',
      ruleCount: 'number',
      sensitiveCount: 'number',
      size: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SddpListObjectsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The page number of the returned page.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The OSS object recognition results on the current page.
   */
  items?: SddpListObjectsResponseBodyItems[];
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
   * Indicates whether there is a next page under the current filter conditions. A value of true indicates that more data is available, and a value of false indicates that the last page is returned.
   */
  truncated?: boolean;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      items: 'Items',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      truncated: 'Truncated',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      items: { 'type': 'array', 'itemType': SddpListObjectsResponseBodyItems },
      pageSize: 'number',
      requestId: 'string',
      truncated: 'boolean',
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

