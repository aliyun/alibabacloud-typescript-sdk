// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpGetBucketStatisticsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to query asynchronously. The default value is synchronous query. If you set this parameter to true and the SyncStatus is Processing, poll the operation with the same parameters.
   */
  asyncQuery?: boolean;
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
   * The language of the localizable text in the response. Common values are zh_cn (Simplified Chinese) and en_us (English).
   * 
   * @example
   * zh_cn
   */
  lang?: string;
  static names(): { [key: string]: string } {
    return {
      asyncQuery: 'AsyncQuery',
      bucketName: 'BucketName',
      bucketRegionId: 'BucketRegionId',
      lang: 'Lang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      asyncQuery: 'boolean',
      bucketName: 'string',
      bucketRegionId: 'string',
      lang: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

