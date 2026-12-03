// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateUploadResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * 客户端期望的文件 SHA-256 摘要，用于上传校验。
   * 
   * @example
   * b852c87ce9332466257a5514f3955783ab51372e707a6da8026cd14e8c865d9c
   */
  expectedSha256?: string;
  /**
   * @remarks
   * 过期时刻，示例使用 ISO 8601 格式。
   * 
   * @example
   * 2026-11-12T00:00:00Z
   */
  expiresAt?: string;
  /**
   * @remarks
   * 表单字段。
   */
  formFields?: { [key: string]: string };
  /**
   * @remarks
   * 业务响应的 HTTP 头，例如 Content-Type。
   */
  headers?: { [key: string]: string };
  /**
   * @remarks
   * 方式。
   * 
   * @example
   * PUT
   */
  method?: string;
  /**
   * @remarks
   * 用途。
   * 
   * @example
   * CHAT_ATTACHMENT
   */
  purpose?: string;
  /**
   * @remarks
   * 上传授权要求的文件大小，单位为字节。
   * 
   * @example
   * 128
   */
  requiredSizeBytes?: number;
  /**
   * @remarks
   * 上传 ID。
   * 
   * @example
   * 62911584-31ea-5300-a449-e1d87f2cb843
   */
  uploadId?: string;
  /**
   * @remarks
   * 访问资源的 URL。
   * 
   * @example
   * https://example.com/artifacts/report.json
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      expectedSha256: 'ExpectedSha256',
      expiresAt: 'ExpiresAt',
      formFields: 'FormFields',
      headers: 'Headers',
      method: 'Method',
      purpose: 'Purpose',
      requiredSizeBytes: 'RequiredSizeBytes',
      uploadId: 'UploadId',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expectedSha256: 'string',
      expiresAt: 'string',
      formFields: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      headers: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      method: 'string',
      purpose: 'string',
      requiredSizeBytes: 'number',
      uploadId: 'string',
      url: 'string',
    };
  }

  validate() {
    if(this.formFields) {
      $dara.Model.validateMap(this.formFields);
    }
    if(this.headers) {
      $dara.Model.validateMap(this.headers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateUploadResponseBody extends $dara.Model {
  /**
   * @remarks
   * 本次操作返回的业务数据，字段含义见下级参数。
   */
  data?: CreateUploadResponseBodyData;
  /**
   * @remarks
   * 请求的唯一标识，可用于定位本次调用。
   * 
   * @example
   * 072a44b4-39bf-52c5-8427-55e9e2636c18
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: CreateUploadResponseBodyData,
      requestId: 'string',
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

