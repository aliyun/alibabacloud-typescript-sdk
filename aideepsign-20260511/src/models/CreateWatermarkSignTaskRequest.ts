// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateWatermarkSignTaskRequest extends $dara.Model {
  /**
   * @remarks
   * Optional. Specifies whether to allow overwriting when the target object already exists. Default value: false. If set to false, the creation is rejected when the target object exists. If set to true, existing objects can be overwritten, which supports in-place signing where the target object key can be the same as the source.
   * 
   * @example
   * false
   */
  allowOverwrite?: boolean;
  /**
   * @remarks
   * The idempotency parameter.
   * 
   * @example
   * 12xxx33
   */
  clientToken?: string;
  /**
   * @remarks
   * Optional. The custom C2PA assertions in the JSON array string format. You can specify up to 64 assertions, and each assertion cannot exceed 4,096 bytes.
   * 
   * @example
   * [{"label":"com.xxx.internal","data":{"meta_id":"emp001","generation":{"modelVersion":"2.1","count":3},"tags":["AI-generated","E-commerce"],"enabled":true,"optional":null}}]
   */
  customAssertions?: string;
  /**
   * @remarks
   * The file type. Valid values:
   * - image: Image.
   * - video: Video.
   * - audio: Audio.
   * 
   * This parameter is required.
   * 
   * @example
   * video
   */
  fileType?: string;
  /**
   * @remarks
   * The URL of the file to be processed. The file can be an image, video, or audio file. Only HTTP and HTTPS protocols are supported. The source file extension is validated based on the intersection of C2PA signing capabilities and watermark level capabilities. For images, only .jpg, .jpeg, and .png are supported. For videos, only .mp4 is supported, with a duration of up to 10 minutes and a size of up to 100 MB. For audio, only .flac, .m4a, .mp3, and .wav are supported.
   * 
   * @example
   * https://example.com/images/photo.png?token=xxx
   */
  fileUrl?: string;
  /**
   * @remarks
   * Optional. The complete HTTP or HTTPS URL of the external C2PA ingredient that the service can directly download. If this parameter is omitted, left empty, or if the ingredient download fails or exceeds the size limit, the signing process continues without the external ingredient.
   * 
   * @example
   * https://example.com/images/photo.png?token=xxx
   */
  ingredientFileUrl?: string;
  /**
   * @remarks
   * The watermark embedding strength. Valid values: 0 to 3. Default value: 2. A higher strength indicates better robustness but lower visual quality.
   * 
   * This parameter is required.
   * 
   * @example
   * "2"
   */
  level?: string;
  /**
   * @remarks
   * The extended parameters in the "key:value" string format. Supported keys:
   * 
   * * embed_frame_step (integer ≥ 1): The frame sampling interval. A value of N indicates that a watermark is embedded in one out of every N frames. Default value: 1, which means watermarks are embedded in all frames.
   * 
   * Precautions:
   * 
   * 1. embed_frame_step is valid only for videos. If it is passed for non-video files, an InvalidParam error is returned.
   * 2. Unknown keys are ignored. If the key-value format is invalid, an InvalidParam error is returned. This parameter is not required for extraction.
   * 
   * @example
   * "embed_frame_step:2"
   */
  reserved?: string;
  /**
   * @remarks
   * Optional. The name of the software that generated the content, used for C2PA tracing.
   * 
   * @example
   * Adobe Photoshop 25.0
   */
  softwareAgent?: string;
  /**
   * @remarks
   * Optional. The content source type for C2PA tracing. Maximum length: 128 characters. It supports 19 short names and their corresponding complete HTTP URIs, and is case-sensitive. Examples: digitalCapture and trainedAlgorithmicMedia. The source declaration is written into the content credentials of the signature file. If this parameter is not specified, no additional declaration is made. The service will deny invalid values during the creation phase. For the complete enumeration and URIs, refer to the supplementary description of request parameters.
   * 
   * @example
   * digitalCapture
   */
  sourceType?: string;
  /**
   * @remarks
   * Optional. The name of the user\"s OSS bucket to which the signing result is written. If this parameter is left empty, the result is written to an internal bucket of the service and returned through SignedFileUrl.
   * 
   * @example
   * test-bucket
   */
  targetBucketName?: string;
  /**
   * @remarks
   * The region ID of the user\"s OSS bucket. This parameter is required when TargetBucketName is not empty. Example: cn-hangzhou.
   * 
   * @example
   * cn-hangzhou
   */
  targetBucketRegion?: string;
  /**
   * @remarks
   * Optional. The complete object key of the signing result written to the user\"s bucket. This parameter must be provided together with TargetBucketName. It must start with ai-deepsign-signed/ and be a complete object name with an extension, not a directory prefix. The server does not append the _signed suffix or a trailing slash.
   * 
   * @example
   * ai-deepsign-signed/2026/photo.png
   */
  targetObjectKey?: string;
  /**
   * @remarks
   * The watermark content.
   * 
   * This parameter is required.
   * 
   * @example
   * wm-e2e-85970647
   */
  watermarkContent?: string;
  static names(): { [key: string]: string } {
    return {
      allowOverwrite: 'AllowOverwrite',
      clientToken: 'ClientToken',
      customAssertions: 'CustomAssertions',
      fileType: 'FileType',
      fileUrl: 'FileUrl',
      ingredientFileUrl: 'IngredientFileUrl',
      level: 'Level',
      reserved: 'Reserved',
      softwareAgent: 'SoftwareAgent',
      sourceType: 'SourceType',
      targetBucketName: 'TargetBucketName',
      targetBucketRegion: 'TargetBucketRegion',
      targetObjectKey: 'TargetObjectKey',
      watermarkContent: 'WatermarkContent',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowOverwrite: 'boolean',
      clientToken: 'string',
      customAssertions: 'string',
      fileType: 'string',
      fileUrl: 'string',
      ingredientFileUrl: 'string',
      level: 'string',
      reserved: 'string',
      softwareAgent: 'string',
      sourceType: 'string',
      targetBucketName: 'string',
      targetBucketRegion: 'string',
      targetObjectKey: 'string',
      watermarkContent: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

