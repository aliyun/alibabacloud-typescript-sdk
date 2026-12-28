// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpListObjectsRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the OSS bucket.
   * 
   * This parameter is required.
   * 
   * @example
   * example-archive
   */
  bucketName?: string;
  /**
   * @remarks
   * The ID of the OSS region where the bucket resides. Specify this region when you call this operation.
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
   * The file category code. You can call the SddpListFileCategories operation to obtain the available codes and names, and then use a code to filter objects of a specific category. If this parameter is not specified, objects of all file categories are queried.
   * 
   * @example
   * 3
   */
  fileCategoryCode?: number;
  /**
   * @remarks
   * The language of the localizable text in the response. Common values are zh_cn (Simplified Chinese) and en_us (English).
   * 
   * @example
   * zh_cn
   */
  lang?: string;
  /**
   * @remarks
   * Filters results by performing a contains match on the object name. The value can be up to 4,096 characters in length.
   * 
   * @example
   * reports/
   */
  name?: string;
  /**
   * @remarks
   * The sorting format consists of a field name, a space, and a direction. asc indicates ascending order, and desc indicates descending order. Sort by Size to view larger objects, by SensitiveCount to view objects that contain more sensitive data, and by RuleCount to view objects with more rule hits. If multiple objects hit the same value, they are sorted in ascending order by object name.
   * 
   * @example
   * Size desc
   */
  orderBy?: string;
  /**
   * @remarks
   * The maximum number of entries to return per page. Valid values: 1 to 100. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * Filters results by the risk level ID of the object. ID 1 corresponds to S0, and IDs 2 to 11 correspond to S1 to S10 in sequence. Separate multiple IDs with commas (,). For example, you can set this parameter to 3,4 to query objects at the S2 or S3 risk level. If this parameter is not specified, no risk level filter is applied.
   * 
   * @example
   * 2,3
   */
  riskLevels?: string;
  /**
   * @remarks
   * Filters results by the IDs of the matched recognition rules. Separate multiple numeric IDs with commas (,). Objects that match any of the specified rules are returned.
   * 
   * @example
   * 2601,2602
   */
  ruleIds?: string;
  static names(): { [key: string]: string } {
    return {
      bucketName: 'BucketName',
      bucketRegionId: 'BucketRegionId',
      currentPage: 'CurrentPage',
      fileCategoryCode: 'FileCategoryCode',
      lang: 'Lang',
      name: 'Name',
      orderBy: 'OrderBy',
      pageSize: 'PageSize',
      riskLevels: 'RiskLevels',
      ruleIds: 'RuleIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketName: 'string',
      bucketRegionId: 'string',
      currentPage: 'number',
      fileCategoryCode: 'number',
      lang: 'string',
      name: 'string',
      orderBy: 'string',
      pageSize: 'number',
      riskLevels: 'string',
      ruleIds: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

