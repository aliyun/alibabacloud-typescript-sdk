// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConfirmUploadResponseBody extends $dara.Model {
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
   * 文件大小，字节。
   */
  fileSize?: number;
  /**
   * @remarks
   * 媒资业务 ID。
   */
  mediaId?: string;
  /**
   * @remarks
   * 本次上传目标对象键。
   */
  objectKey?: string;
  /**
   * @remarks
   * 本次请求标识。
   * 
   * This parameter is required.
   */
  requestId?: string;
  /**
   * @remarks
   * 状态；不同模块的枚举见状态说明。
   */
  status?: string;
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
      bucket: 'Bucket',
      endpoint: 'Endpoint',
      fileSize: 'FileSize',
      mediaId: 'MediaId',
      objectKey: 'ObjectKey',
      requestId: 'RequestId',
      status: 'Status',
      success: 'Success',
      uploadRecordId: 'UploadRecordId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucket: 'string',
      endpoint: 'string',
      fileSize: 'number',
      mediaId: 'string',
      objectKey: 'string',
      requestId: 'string',
      status: 'string',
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

