// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BeginAssetUploadResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * 本次上传所属资产的稳定 ID。
   * 
   * @example
   * asset-001
   */
  assetId?: string;
  /**
   * @remarks
   * 平台校验或推导后的原件 MIME 类型；返回上传签名时与 headers 中的 Content-Type 一致，上传必须原样携带。
   * 
   * @example
   * application/pdf
   */
  contentType?: string;
  /**
   * @remarks
   * 上传地址的过期时间，采用 ISO 8601 格式，时区为 UTC。
   * 
   * @example
   * 2026-10-27T02:15:00Z
   */
  expiresAt?: string;
  /**
   * @remarks
   * PUT 上传时必须原样携带的请求头，包括 Content-Type。请勿修改或省略参与签名的请求头。
   * 
   * @example
   * {"Content-Type":"application/pdf"}
   */
  headers?: { [key: string]: string };
  /**
   * @remarks
   * 当前上传或处理状态。新建会话为 UPLOADING，复用会话时返回实际状态。
   * 
   * @example
   * UPLOADING
   */
  status?: string;
  /**
   * @remarks
   * 上传会话标识。PUT 成功后，调用 CompleteAssetUpload 时须原样传入。
   * 
   * @example
   * upload-001
   */
  uploadId?: string;
  /**
   * @remarks
   * 临时 PUT 上传地址，仅在上传会话有效且状态为 UPLOADING 时返回。请勿记录签名地址。
   * 
   * @example
   * https://example.com/tenants/1234567890123456/workspaces/ws-001/kb/kb-001/assets/asset-001/original/upload-001/source?signature=REDACTED
   */
  uploadUrl?: string;
  static names(): { [key: string]: string } {
    return {
      assetId: 'assetId',
      contentType: 'contentType',
      expiresAt: 'expiresAt',
      headers: 'headers',
      status: 'status',
      uploadId: 'uploadId',
      uploadUrl: 'uploadUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetId: 'string',
      contentType: 'string',
      expiresAt: 'string',
      headers: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      status: 'string',
      uploadId: 'string',
      uploadUrl: 'string',
    };
  }

  validate() {
    if(this.headers) {
      $dara.Model.validateMap(this.headers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BeginAssetUploadResponseBody extends $dara.Model {
  /**
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * 返回 assetId、uploadId 和当前 status。仅有效的 UPLOADING 会话返回上传地址。携带 sourceETag 复用会话且状态为 PENDING、PROCESSING 或 COMPLETED 时，无需再次上传或确认。未携带 sourceETag、使用相同 clientToken 重试并收到 PENDING 时，请重试 CompleteAssetUpload。
   */
  data?: BeginAssetUploadResponseBodyData;
  /**
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @example
   * success
   */
  message?: string;
  /**
   * @example
   * 01A00000-0000-0000-0000-000000000001
   */
  requestId?: string;
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      httpStatusCode: 'httpStatusCode',
      message: 'message',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: BeginAssetUploadResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

