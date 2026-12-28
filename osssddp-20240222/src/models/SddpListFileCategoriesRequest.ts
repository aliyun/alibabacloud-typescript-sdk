// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpListFileCategoriesRequest extends $dara.Model {
  /**
   * @remarks
   * A compatibility parameter. The file category list is universal within the specified region. Passing this value does not filter the list by bucket.
   * 
   * @example
   * example-archive
   */
  bucketName?: string;
  /**
   * @remarks
   * The ID of the OSS region to which the bucket belongs. Specify this region when you call the operation.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  bucketRegionId?: string;
  /**
   * @remarks
   * The language for localizable text in the response. Common values include zh_cn for Simplified Chinese and en_us for English.
   * 
   * @example
   * zh_cn
   */
  lang?: string;
  static names(): { [key: string]: string } {
    return {
      bucketName: 'BucketName',
      bucketRegionId: 'BucketRegionId',
      lang: 'Lang',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

