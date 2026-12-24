// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpListDashboardBucketsRequest extends $dara.Model {
  /**
   * @example
   * example-archive
   */
  bucketName?: string;
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  bucketRegionId?: string;
  /**
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @example
   * zh_cn
   */
  lang?: string;
  /**
   * @example
   * SensitiveCount desc
   */
  orderBy?: string;
  /**
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @example
   * 2,3
   */
  riskLevels?: string;
  /**
   * @example
   * example
   */
  searchKey?: string;
  static names(): { [key: string]: string } {
    return {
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

