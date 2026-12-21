// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateC2paBucketSignTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the OSS bucket. The name must be 3 to 63 characters in length. Before you call this operation, you must authorize the service-linked role AliyunServiceRoleForAIDeepSign to read the source files, and access and write the signing results and reports.
   * 
   * This parameter is required.
   * 
   * @example
   * example-bucket
   */
  bucketName?: string;
  /**
   * @remarks
   * The region of the OSS bucket. The value can be up to 64 characters in length and must match the actual region of the bucket. Example: cn-hangzhou.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  bucketRegionId?: string;
  /**
   * @remarks
   * The optional list of custom assertions. Pass a JSON array character string. The original JSON text can be up to 4,096 UTF-8 bytes in length and contain up to 64 assertions. Each item must and can only contain label and data. data supports any JSON value. Objects and arrays can be nested up to 5 levels deep, and JSON integers must be within the signed 64-bit range. The assertions are written into the manifest of the signature file and can be read and authenticated for integrity by label. Each file in the same batch uses the same set of assertions. The content saved during creation continues to be used after the task is paused and resumed. For detailed formats, limits, and examples, refer to the supplementary description of request parameters.
   * 
   * @example
   * [{"label":"com.example.internal","data":{"meta_id":"emp001","generation":{"modelVersion":"2.1","count":3},"tags":["AI-generated","E-commerce"],"enabled":true,"optional":null}}]
   */
  customAssertions?: string;
  /**
   * @remarks
   * The optional name of the software that generates or processes the content. The value can be up to 128 characters in length. Example: Example Studio 1.0. This software information is written into the content credential of the signature file. Each file in the same batch uses the value saved when the task is created. The original value is retained after the task is paused and resumed.
   * 
   * @example
   * Adobe Photoshop 25.0
   */
  softwareAgent?: string;
  /**
   * @remarks
   * The prefix of the objects to be processed. The prefix can be up to 1,023 UTF-8 bytes in length and must be ai-deepsign/ or its subdirectory. If the trailing / is missing, the service automatically appends it, and the completed prefix must also meet the length limit. The service recursively processes non-directory objects under this prefix and supports .jpg, .jpeg, .png, .mp4, .flac, .m4a, .mp3, and .wav extensions, which are case-insensitive. Scanning the root directory of the bucket is not allowed, and the prefix cannot overlap with the output prefix ai-deepsign-signed/.
   * 
   * This parameter is required.
   * 
   * @example
   * ai-deepsign/images/
   */
  sourcePrefix?: string;
  /**
   * @remarks
   * The optional content source type. The value can be up to 128 characters in length. It supports 19 short names and their corresponding full HTTP URIs, which are case-sensitive. Examples: digitalCapture and trainedAlgorithmicMedia. The source declaration is written into the content credential of the signature file. Each file in the same batch uses the value saved when the task is created. If this parameter is left empty, no additional declaration is made. The service denies invalid values during the creation phase. For the complete enumeration and URIs, refer to the supplementary description of request parameters.
   * 
   * @example
   * digitalCapture
   */
  sourceType?: string;
  static names(): { [key: string]: string } {
    return {
      bucketName: 'BucketName',
      bucketRegionId: 'BucketRegionId',
      customAssertions: 'CustomAssertions',
      softwareAgent: 'SoftwareAgent',
      sourcePrefix: 'SourcePrefix',
      sourceType: 'SourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketName: 'string',
      bucketRegionId: 'string',
      customAssertions: 'string',
      softwareAgent: 'string',
      sourcePrefix: 'string',
      sourceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

