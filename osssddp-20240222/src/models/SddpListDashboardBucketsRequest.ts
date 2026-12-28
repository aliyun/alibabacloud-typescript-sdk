// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpListDashboardBucketsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to perform an asynchronous query. By default, the query is synchronous. If you set this parameter to true and the SyncStatus is Processing, poll the API with the same parameters.
   */
  asyncQuery?: boolean;
  /**
   * @remarks
   * Limits the scope of recognition results by the exact bucket name. If omitted, all eligible buckets in the region are queried.
   * 
   * @example
   * example-archive
   */
  bucketName?: string;
  /**
   * @remarks
   * The ID of the OSS region to which the bucket belongs. Select this region when you call the operation.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  bucketRegionId?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The language of the localizable text in the response. Common values are zh_cn for Simplified Chinese and en_us for English.
   * 
   * @example
   * zh_cn
   */
  lang?: string;
  /**
   * @remarks
   * The sorting format, which consists of a field name, a space, and a direction. Use asc for ascending order and desc for descending order. Sort by RiskLevelId to prioritize high-risk buckets, by SensitiveCount to locate buckets with more sensitive objects, or by LastFinishTime to view recently scanned buckets. If omitted, the results are sorted by SensitiveCount in descending order, and then by name in ascending order for identical values.
   * 
   * @example
   * SensitiveCount desc
   */
  orderBy?: string;
  /**
   * @remarks
   * The maximum number of records to return per page. Valid values: 1 to 100. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * Filters by the highest risk level ID of the bucket. ID 1 corresponds to S0, and IDs 2 to 11 correspond to S1 to S10 in sequence. Separate multiple IDs with commas (,). For example, 3,4 queries S2 or S3. If omitted, no risk level is specified.
   * 
   * @example
   * 2,3
   */
  riskLevels?: string;
  /**
   * @remarks
   * Matches by the inclusion of the keyword in the bucket name. Maximum length: 4,096 characters.
   * 
   * @example
   * example
   */
  searchKey?: string;
  static names(): { [key: string]: string } {
    return {
      asyncQuery: 'AsyncQuery',
      bucketName: 'BucketName',
      bucketRegionId: 'BucketRegionId',
      currentPage: 'CurrentPage',
      lang: 'Lang',
      orderBy: 'OrderBy',
      pageSize: 'PageSize',
      riskLevels: 'RiskLevels',
      searchKey: 'SearchKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      asyncQuery: 'boolean',
      bucketName: 'string',
      bucketRegionId: 'string',
      currentPage: 'number',
      lang: 'string',
      orderBy: 'string',
      pageSize: 'number',
      riskLevels: 'string',
      searchKey: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

