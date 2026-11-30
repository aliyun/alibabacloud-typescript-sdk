// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateOssUploadResponseBody extends $dara.Model {
  /**
   * @remarks
   * 本次上传专用 STS 临时 AccessKeyId；不得记录到日志。
   */
  accessKeyId?: string;
  /**
   * @remarks
   * 本次上传专用 STS 临时密钥；不得持久化或记录到日志。
   */
  accessKeySecret?: string;
  /**
   * @remarks
   * 本次上传目标 Bucket；调用方使用签发结果，不自行指定。
   */
  bucket?: string;
  /**
   * @remarks
   * 本次上传目标 OSS Endpoint。
   */
  endpoint?: string;
  /**
   * @remarks
   * 临时上传凭证过期时间。
   */
  expiration?: string;
  /**
   * @remarks
   * 本次上传目标对象键。
   */
  objectKey?: string;
  /**
   * @remarks
   * 预览临时地址，可能为空。
   */
  previewUrl?: string;
  /**
   * @remarks
   * 临时凭证附带的区域，可能为空。
   */
  region?: string;
  /**
   * @remarks
   * 本次请求标识。
   * 
   * This parameter is required.
   */
  requestId?: string;
  /**
   * @remarks
   * 本次上传专用 STS SecurityToken。
   */
  securityToken?: string;
  /**
   * @remarks
   * POP 成功响应固定为 true；由 PopResponseAdvice 在 DTO 外补充。
   * 
   * This parameter is required.
   */
  success?: boolean;
  /**
   * @remarks
   * 上传记录业务句柄；值是服务端返回的字符串，不是自增主键。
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

