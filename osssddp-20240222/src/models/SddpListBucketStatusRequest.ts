// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpListBucketStatusRequest extends $dara.Model {
  /**
   * @remarks
   * Filters buckets by Data Security Center authorization status. Valid values:
   * - 1: Queries buckets for which an identification task is created. This is suitable for verifying covered assets.
   * - 0: Queries buckets for which no identification task is created. This is suitable for identifying coverage gaps.
   * If this parameter is not specified, all statuses are queried.
   * 
   * @example
   * 1
   */
  authStatus?: number;
  /**
   * @remarks
   * Filters buckets by name using partial match. If this parameter is left empty, all status records in the region are queried.
   * 
   * @example
   * example
   */
  bucketName?: string;
  /**
   * @remarks
   * The OSS region ID of the bucket. Select this region when you call the operation.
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
   * The language of the localized text in the response. Common values are zh_cn (Simplified Chinese) and en_us (English).
   * 
   * @example
   * zh_cn
   */
  lang?: string;
  /**
   * @remarks
   * The maximum number of entries to return per page. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  static names(): { [key: string]: string } {
    return {
      authStatus: 'AuthStatus',
      bucketName: 'BucketName',
      bucketRegionId: 'BucketRegionId',
      currentPage: 'CurrentPage',
      lang: 'Lang',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authStatus: 'number',
      bucketName: 'string',
      bucketRegionId: 'string',
      currentPage: 'number',
      lang: 'string',
      pageSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

