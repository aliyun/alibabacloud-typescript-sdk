// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpListTasksRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the OSS region to which the bucket belongs. Specify this region when you call this operation.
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
   * The language of the localizable text in the response. Common values are zh_cn (Simplified Chinese) and en_us (English).
   * 
   * @example
   * zh_cn
   */
  lang?: string;
  /**
   * @remarks
   * The keyword used to filter tasks by fuzzy match on the task name. The task name usually corresponds to the bucket name.
   * 
   * @example
   * example
   */
  name?: string;
  /**
   * @remarks
   * The maximum number of entries to return per page. Valid values: 1 to 100. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  static names(): { [key: string]: string } {
    return {
      bucketRegionId: 'BucketRegionId',
      currentPage: 'CurrentPage',
      lang: 'Lang',
      name: 'Name',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketRegionId: 'string',
      currentPage: 'number',
      lang: 'string',
      name: 'string',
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

