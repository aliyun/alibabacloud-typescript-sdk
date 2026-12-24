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
   * The file category code. You can call the SddpListFileCategories operation to obtain the available codes and names, and then use a code to filter objects of a specific category. If this parameter is not specified, objects of all file categories are queried.
   * 
   * @example
   * 3
   */
  fileCategoryCode?: number;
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
   * Filters objects by matching a substring in the object name. The maximum length is 4,096 characters.
   * 
   * @example
   * reports/
   */
  name?: string;
  /**
   * @remarks
   * The sorting format consists of a field name, a space, and a direction. asc indicates ascending order, and desc indicates descending order. Sorting by Size is used to view larger objects, sorting by SensitiveCount is used to view objects with more sensitive data, and sorting by RuleCount is used to view objects with more rule hits. Objects with the same value are sorted in ascending order of object name.
   * 
   * @example
   * Size desc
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
   * Filters objects by risk level ID. ID 1 corresponds to S0, and IDs 2 to 11 correspond to S1 to S10 in sequence. Separate multiple IDs with commas (,). For example, 3,4 queries objects with a risk level of S2 or S3. If this parameter is not specified, risk levels are not limited.
   * 
   * @example
   * 2,3
   */
  riskLevels?: string;
  /**
   * @remarks
   * Filters objects by the IDs of the hit recognition rules. Separate multiple numeric IDs with commas (,). Objects that hit any of the specified rules are selected.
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

