// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateOssUploadResponseBody extends $dara.Model {
  /**
   * @remarks
   * The temporary AccessKey ID for this upload.
   * 
   * @example
   * STS.ABC1****9XYZ
   */
  accessKeyId?: string;
  /**
   * @remarks
   * The temporary AccessKey secret for this upload.
   * 
   * @example
   * a6Ft****s8Qp
   */
  accessKeySecret?: string;
  /**
   * @remarks
   * The destination bucket for this upload.
   * 
   * @example
   * creative-assets-7c82a9
   */
  bucket?: string;
  /**
   * @remarks
   * The destination OSS endpoint for this upload.
   * 
   * @example
   * https://oss-cn-shanghai.aliyuncs.com
   */
  endpoint?: string;
  /**
   * @remarks
   * The expiration time of the temporary upload credential.
   * 
   * @example
   * 2030-01-07T04:00:00Z
   */
  expiration?: string;
  /**
   * @remarks
   * The destination object key for this upload.
   * 
   * @example
   * assets/2030/01/07/08/image/d493ec9b612371f1b3e6bb9d5492a201.png
   */
  objectKey?: string;
  /**
   * @remarks
   * The temporary URL for preview. This value may be empty.
   * 
   * @example
   * https://cdn.example.com/assets/2030/01/07/08/image/d493ec9b612371f1b3e6bb9d5492a201.png
   */
  previewUrl?: string;
  /**
   * @remarks
   * The region associated with the temporary credentials. This value may be empty.
   * 
   * @example
   * cn-shanghai
   */
  region?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * This parameter is required.
   * 
   * @example
   * C7B3E87C-586C-5EB7-AEA8-5A5DFFD7F359
   */
  requestId?: string;
  /**
   * @remarks
   * The security token that is used together with the temporary access key.
   * 
   * @example
   * CAIS****9w==
   */
  securityToken?: string;
  /**
   * @remarks
   * Indicates whether the request was successful. The value is true if the request is successful.
   * 
   * This parameter is required.
   */
  success?: boolean;
  /**
   * @remarks
   * The ID of the upload record. You can use this ID to confirm the upload or reference the file.
   * 
   * @example
   * upl_5811457b1f3949239c7183159b67a2ec
   */
  uploadRecordId?: string;
  static names(): { [key: string]: string } {
    return {
      accessKeyId: 'AccessKeyId',
      accessKeySecret: 'AccessKeySecret',
      bucket: 'Bucket',
      endpoint: 'Endpoint',
      expiration: 'Expiration',
      objectKey: 'ObjectKey',
      previewUrl: 'PreviewUrl',
      region: 'Region',
      requestId: 'RequestId',
      securityToken: 'SecurityToken',
      success: 'Success',
      uploadRecordId: 'UploadRecordId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessKeyId: 'string',
      accessKeySecret: 'string',
      bucket: 'string',
      endpoint: 'string',
      expiration: 'string',
      objectKey: 'string',
      previewUrl: 'string',
      region: 'string',
      requestId: 'string',
      securityToken: 'string',
      success: 'boolean',
      uploadRecordId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

