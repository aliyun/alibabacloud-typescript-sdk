// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListOssObjectRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the user\"s OSS bucket. You must authorize the service-linked role AliyunServiceRoleForAIDeepSign to access the bucket in advance.
   * 
   * This parameter is required.
   * 
   * @example
   * example-bucket
   */
  bucketName?: string;
  /**
   * @remarks
   * The region of the user\"s OSS bucket. It must match the actual region of the bucket.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  bucketRegionId?: string;
  /**
   * @remarks
   * The prefix of the input directory. Valid values are ai-deepsign/ or its subdirectories. If the trailing slash is omitted, the service appends it before querying. The maximum length after appending is 1,023 UTF-8 bytes.
   * 
   * This parameter is required.
   * 
   * @example
   * ai-deepsign/images/
   */
  sourcePrefix?: string;
  static names(): { [key: string]: string } {
    return {
      bucketName: 'BucketName',
      bucketRegionId: 'BucketRegionId',
      sourcePrefix: 'SourcePrefix',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketName: 'string',
      bucketRegionId: 'string',
      sourcePrefix: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

