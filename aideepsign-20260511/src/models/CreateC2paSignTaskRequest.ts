// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateC2paSignTaskRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to allow overwriting when the target object already exists. This parameter is optional. The default value is false, which means the creation is rejected if the target object already exists. Set this parameter to true to allow overwriting existing objects, which supports in-place signing where the target object key can be the same as the source.
   * 
   * @example
   * false
   */
  allowOverwrite?: boolean;
  /**
   * @remarks
   * The name of the user\"s OSS bucket where the source file is located. This parameter, together with BucketRegionId and ObjectKey, forms the bucket source. Either this parameter or FileUrl is required.
   * 
   * @example
   * example-bucket
   */
  bucketName?: string;
  /**
   * @remarks
   * The region ID of the user\"s OSS bucket where the source file is located. This parameter, together with BucketName and ObjectKey, forms the bucket source. Either this parameter or FileUrl is required. Example: cn-hangzhou.
   * 
   * @example
   * cn-hangzhou
   */
  bucketRegionId?: string;
  /**
   * @remarks
   * The ID of the certificate credential that the current account is authorized to use. This parameter is optional. When this parameter is specified, CAWG identity signing is enabled. If this parameter is left empty, standard C2PA signing is used.
   * 
   * @example
   * CAWG-DEMO
   */
  cawgCredentialId?: string;
  /**
   * @remarks
   * The list of custom assertions. This parameter is optional. Pass a JSON array character string. The original JSON text can be up to 4,096 UTF-8 bytes in length and contain up to 64 assertions. Each item must and can only contain label and data. data supports any JSON value. Objects and arrays can be nested up to 5 levels deep. JSON integers must be within the signed 64-bit range. The assertions are written into the manifest of the signature file and can be read and authenticated for integrity by label. For detailed formats, limits, and examples, refer to the supplementary description of request parameters.
   * 
   * @example
   * [{"label":"com.example.internal","data":{"meta_id":"emp001","generation":{"modelVersion":"2.1","count":3},"tags":["AI-generated","E-commerce"],"enabled":true,"optional":null}}]
   */
  customAssertions?: string;
  /**
   * @remarks
   * The absolute HTTP or HTTPS URL of signature file to be signed. The URL can be up to 4,096 characters in length and cannot contain URL user info. The URL path must end with a .jpg, .jpeg, .png, .mp4, .flac, .m4a, .mp3, or .wav file name. Signature file extension is case-insensitive. The URL query is not used for file name identification. The source URL must be accessible by the service and directly return an HTTP 200 status code. Redirection is not supported. The size of a single file cannot exceed 800 MiB.
   * 
   * @example
   * https://example.com/images/photo.png?token=xxx
   */
  fileUrl?: string;
  /**
   * @remarks
   * The complete HTTP or HTTPS URL of the ingredient that the service can directly download. This parameter is optional. If this parameter is omitted, left empty, or if the ingredient download fails or exceeds the size limit, the signing continues as if no external ingredient was provided.
   * 
   * @example
   * https://example.com/images/photo.png?token=xxx
   */
  ingredientFileUrl?: string;
  /**
   * @remarks
   * The object key of the source file in the user\"s OSS bucket. This parameter, together with BucketRegionId and BucketName, forms the bucket source. Either this parameter or FileUrl is required.
   * 
   * @example
   * ai-deepsign/example.png
   */
  objectKey?: string;
  /**
   * @remarks
   * The name of the software that generated or processed the content. This parameter is optional. The value can be up to 128 characters in length, such as Example Studio 1.0. This software information is written into the content credentials of the signature file and is independent of SourceType and CustomAssertions.
   * 
   * @example
   * Alibaba Cloud Qwen ImageGen
   */
  softwareAgent?: string;
  /**
   * @remarks
   * The content source type. This parameter is optional. The value can be up to 128 characters in length. It supports 19 short names and their corresponding complete HTTP URIs, and is case-sensitive. Examples include digitalCapture and trainedAlgorithmicMedia. The source declaration is written into the content credentials of the signature file. If this parameter is not specified, no additional source type is declared. The service denies invalid values during the creation phase. For the complete enumeration and URIs, refer to the supplementary description of request parameters.
   * 
   * @example
   * trainedAlgorithmicMedia
   */
  sourceType?: string;
  /**
   * @remarks
   * The name of the user\"s OSS bucket to which the signing result is written. This parameter is optional. If this parameter is empty, the result is written to an internal bucket of the service and returned through SignedFileUrl.
   * 
   * @example
   * example-target-bucket
   */
  targetBucketName?: string;
  /**
   * @remarks
   * The region ID of the target user\"s OSS bucket to which the signing result is written. This parameter is optional. If this parameter is empty, the source BucketRegionId is reused for same-region writes. For cross-region writes, this parameter must be explicitly specified.
   * 
   * @example
   * cn-shanghai
   */
  targetBucketRegion?: string;
  /**
   * @remarks
   * The complete object key of the signing artifact written to the user\"s bucket. This parameter is optional and must be provided together with TargetBucketName. It must start with ai-deepsign-signed/ and be a complete object name with an extension, not a directory prefix. The server does not append the _signed suffix or a trailing slash.
   * 
   * @example
   * ai-deepsign-signed/2026/photo.png
   */
  targetObjectKey?: string;
  static names(): { [key: string]: string } {
    return {
      allowOverwrite: 'AllowOverwrite',
      bucketName: 'BucketName',
      bucketRegionId: 'BucketRegionId',
      cawgCredentialId: 'CawgCredentialId',
      customAssertions: 'CustomAssertions',
      fileUrl: 'FileUrl',
      ingredientFileUrl: 'IngredientFileUrl',
      objectKey: 'ObjectKey',
      softwareAgent: 'SoftwareAgent',
      sourceType: 'SourceType',
      targetBucketName: 'TargetBucketName',
      targetBucketRegion: 'TargetBucketRegion',
      targetObjectKey: 'TargetObjectKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowOverwrite: 'boolean',
      bucketName: 'string',
      bucketRegionId: 'string',
      cawgCredentialId: 'string',
      customAssertions: 'string',
      fileUrl: 'string',
      ingredientFileUrl: 'string',
      objectKey: 'string',
      softwareAgent: 'string',
      sourceType: 'string',
      targetBucketName: 'string',
      targetBucketRegion: 'string',
      targetObjectKey: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

