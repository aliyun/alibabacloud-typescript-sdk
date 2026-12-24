// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpListBucketStatusRequest extends $dara.Model {
  /**
   * @remarks
   * Filters buckets by the Data Security Center authorization status. A value of `1` queries buckets for which recognition tasks are created, which is suitable for verifying covered assets. A value of `0` queries buckets for which no recognition tasks are created, which is suitable for identifying coverage gaps. If omitted, all statuses are queried.
   * 
   * @example
   * 1
   */
  authStatus?: number;
  /**
   * @remarks
   * Filters buckets by inclusion matching on the bucket name. If left empty, all status records in the region are queried.
   * 
   * @example
   * example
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
   * The language of the localized text in the response. Common values are zh_cn for Simplified Chinese and en_us for English.
   * 
   * @example
   * zh_cn
   */
  lang?: string;
  /**
   * @remarks
   * The maximum number of records to return per page. Valid values: 1 to 100. Default value: 20.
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

