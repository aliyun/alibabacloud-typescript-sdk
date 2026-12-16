// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateOssUploadResponseBodyUploadCredentials extends $dara.Model {
  /**
   * @remarks
   * The Security Token Service (STS) temporary AccessKey ID.
   * 
   * @example
   * STS.Nxxxxxxxxxxxxxxxxxxxxxxxx
   */
  accessKeyId?: string;
  /**
   * @remarks
   * The STS temporary AccessKey secret.
   * 
   * @example
   * KZo1********
   */
  accessKeySecret?: string;
  /**
   * @remarks
   * The name of the OSS bucket.
   * 
   * @example
   * yike-shared-cn-shanghai-1
   */
  bucket?: string;
  /**
   * @remarks
   * The expiration time of the credentials. The time is in UTC and follows the ISO 8601 standard. The actual return value prevails.
   * 
   * @example
   * 2026-11-20T01:32:40Z
   */
  expiration?: string;
  /**
   * @remarks
   * The PostObject policy, which is Base64-encoded. This field is returned when CredentialType is set to POST_POLICY.
   * 
   * @example
   * eyJleHBpcmF0aW9uIjoiMjAxMy0xMi0wMVQxMjowMDowMFoiLCJjb25kaXRpb25zIjpbWyJjb250ZW50LWxlbmd0aC1yYW5nZSIsIDAsIDEwNDg1NzYwXSx7ImJ1Y2tldCI6ImFoYWhhIn0sIHsiQSI6ICJhIn0seyJrZXkiOiAiQUJDIn1dfQ==
   */
  policy?: string;
  /**
   * @remarks
   * The AccessKey ID used for the signature. This field is returned when CredentialType is set to POST_POLICY.
   * 
   * @example
   * 44CF9590006BF252****
   */
  postAccessKeyId?: string;
  /**
   * @remarks
   * The target endpoint for the POST request. This field is returned when CredentialType is set to POST_POLICY.
   * 
   * @example
   * https://examplebucket.oss-cn-hangzhou.aliyuncs.com
   */
  postEndpoint?: string;
  /**
   * @remarks
   * The OSS region, such as cn-shanghai.
   * 
   * @example
   * cn-shanghai
   */
  region?: string;
  /**
   * @remarks
   * The STS security token.
   * 
   * @example
   * CAIS********
   */
  securityToken?: string;
  /**
   * @remarks
   * The PostObject signature. This field is returned when CredentialType is set to POST_POLICY.
   * 
   * @example
   * kZoYNv66bsmc10+dcGKw5x2P****
   */
  signature?: string;
  /**
   * @remarks
   * The presigned PUT URL. This field is returned when CredentialType is set to PRESIGNED_URL.
   * 
   * @example
   * https://exampleobject.oss-cn-hangzhou.aliyuncs.com/exampleobject.txt?x-oss-date=20241112T083238Z&x-oss-expires=3599&x-oss-signature-version=OSS4-HMAC-SHA256&x-oss-credential=LTAI****************%2F20241112%2Fcn-hangzhou%2Foss%2Faliyun_v4_request&x-oss-signature=ed5a******************************************************
   */
  signedUrl?: string;
  static names(): { [key: string]: string } {
    return {
      accessKeyId: 'AccessKeyId',
      accessKeySecret: 'AccessKeySecret',
      bucket: 'Bucket',
      expiration: 'Expiration',
      policy: 'Policy',
      postAccessKeyId: 'PostAccessKeyId',
      postEndpoint: 'PostEndpoint',
      region: 'Region',
      securityToken: 'SecurityToken',
      signature: 'Signature',
      signedUrl: 'SignedUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessKeyId: 'string',
      accessKeySecret: 'string',
      bucket: 'string',
      expiration: 'string',
      policy: 'string',
      postAccessKeyId: 'string',
      postEndpoint: 'string',
      region: 'string',
      securityToken: 'string',
      signature: 'string',
      signedUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateOssUploadResponseBody extends $dara.Model {
  /**
   * @remarks
   * The name of the OSS object.
   */
  objectKey?: string;
  /**
   * @remarks
   * **The OSS presigned GET URL.** It is valid for 24 hours and uses the public endpoint. If signature generation fails, null is returned, which does not affect direct upload using the credentials.
   * 
   * @example
   * https://yike-shared-pre-2.oss-cn-shanghai.aliyuncs.com/yike-v1/ge2tqn-o5zv6m/2026/11/18/13/upload/media/hkyo9v003.mp4?Expires=1795095160&OSSAccessKeyId=STS.Nxxxxxxxxxxxxxxxxxxxxxxxx&Signature=xxxxxxxxxxx%3D
   */
  ossUrl?: string;
  /**
   * @remarks
   * **The request ID.**
   * 
   * @example
   * F99F2AE5-***-BBD18F101455
   */
  requestId?: string;
  /**
   * @remarks
   * The upload credentials. Some fields may be empty depending on the CredentialType.
   */
  uploadCredentials?: CreateOssUploadResponseBodyUploadCredentials;
  static names(): { [key: string]: string } {
    return {
      objectKey: 'ObjectKey',
      ossUrl: 'OssUrl',
      requestId: 'RequestId',
      uploadCredentials: 'UploadCredentials',
    };
  }

  static types(): { [key: string]: any } {
    return {
      objectKey: 'string',
      ossUrl: 'string',
      requestId: 'string',
      uploadCredentials: CreateOssUploadResponseBodyUploadCredentials,
    };
  }

  validate() {
    if(this.uploadCredentials && typeof (this.uploadCredentials as any).validate === 'function') {
      (this.uploadCredentials as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

