// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DetectOssObjectRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the OSS bucket where the target object is located. Specify only the bucket name. Keep it consistent with the value used during submission when querying.
   * 
   * This parameter is required.
   * 
   * @example
   * example-bucket
   */
  bucketName?: string;
  /**
   * @remarks
   * The ID of the region where the bucket is located. It must be the same as the region where the API is called. Use the region used during task submission when querying.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-zhangjiakou
   */
  bucketRegionId?: string;
  /**
   * @remarks
   * The language of the request. Valid values: zh_cn for Simplified Chinese and en_us for American English.
   * 
   * @example
   * zh_cn
   */
  lang?: string;
  /**
   * @remarks
   * The full name of the object in the bucket, including the directory prefix. The name is case-sensitive. Do not add oss:// or the bucket name. Keep it consistent with the value used during submission when querying.
   * 
   * This parameter is required.
   * 
   * @example
   * examples/devices.csv
   */
  objectKey?: string;
  /**
   * @remarks
   * The ID of the detection result. Omit this parameter when submitting a new task. When querying, specify the ResultId returned by the first call. Do not specify RequestId.
   * 
   * @example
   * 832bce4f-2bb5-40cb-9777-b4502ac955af
   */
  resultId?: string;
  /**
   * @remarks
   * The ID of the detection template. This parameter is required during submission and must be a positive integer. You can call ListTemplates, select a template available to the current account from the returned Items, and specify its Id. You can omit this parameter when querying. If specified, it must be the same as the value used during submission.
   * 
   * @example
   * 10
   */
  templateId?: number;
  static names(): { [key: string]: string } {
    return {
      bucketName: 'BucketName',
      bucketRegionId: 'BucketRegionId',
      lang: 'Lang',
      objectKey: 'ObjectKey',
      resultId: 'ResultId',
      templateId: 'TemplateId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketName: 'string',
      bucketRegionId: 'string',
      lang: 'string',
      objectKey: 'string',
      resultId: 'string',
      templateId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

