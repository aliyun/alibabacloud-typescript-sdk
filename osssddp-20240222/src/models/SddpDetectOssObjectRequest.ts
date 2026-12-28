// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpDetectOssObjectRequest extends $dara.Model {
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
  /**
   * @remarks
   * The full name of the object, including the directory prefix. The object key is case-sensitive.
   * 
   * This parameter is required.
   * 
   * @example
   * reports/2026/summary.pdf
   */
  objectKey?: string;
  /**
   * @remarks
   * Omit this parameter when you submit a task for the first time. When you query the results, specify the ResultId returned by the submit operation.
   * 
   * @example
   * 6ba7b811-9dad-41d1-80b4-00c04fd430c8
   */
  resultId?: string;
  static names(): { [key: string]: string } {
    return {
      bucketName: 'BucketName',
      bucketRegionId: 'BucketRegionId',
      lang: 'Lang',
      objectKey: 'ObjectKey',
      resultId: 'ResultId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketName: 'string',
      bucketRegionId: 'string',
      lang: 'string',
      objectKey: 'string',
      resultId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

