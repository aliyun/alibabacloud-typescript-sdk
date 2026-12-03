// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CompleteUploadResponseBodyDataError extends $dara.Model {
  /**
   * @remarks
   * 代码。
   * 
   * @example
   * ResourceNotFound
   */
  code?: string;
  /**
   * @remarks
   * 消息。
   * 
   * @example
   * 登录用例已完成
   */
  message?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CompleteUploadResponseBodyDataMaterialRef extends $dara.Model {
  /**
   * @remarks
   * 文件内容的 SHA-256 摘要，使用十六进制字符串表示。
   * 
   * @example
   * b852c87ce9332466257a5514f3955783ab51372e707a6da8026cd14e8c865d9c
   */
  sha256?: string;
  /**
   * @remarks
   * 内容大小，单位为字节。
   * 
   * @example
   * 128
   */
  sizeBytes?: number;
  /**
   * @remarks
   * 上传 ID。
   * 
   * @example
   * 62911584-31ea-5300-a449-e1d87f2cb843
   */
  uploadId?: string;
  static names(): { [key: string]: string } {
    return {
      sha256: 'Sha256',
      sizeBytes: 'SizeBytes',
      uploadId: 'UploadId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sha256: 'string',
      sizeBytes: 'number',
      uploadId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CompleteUploadResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * 实际文件大小，单位为字节。
   * 
   * @example
   * 16
   */
  actualSizeBytes?: number;
  /**
   * @remarks
   * 错误。
   */
  error?: CompleteUploadResponseBodyDataError;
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
   * 文件名称。
   * 
   * @example
   * login.md
   */
  fileName?: string;
  /**
   * @remarks
   * 材料引用。
   */
  materialRef?: CompleteUploadResponseBodyDataMaterialRef;
  /**
   * @remarks
   * 上传文件解析任务的状态。
   * 
   * @example
   * processing
   */
  parseStatus?: string;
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
   * 当前资源或操作的处理状态。
   * 
   * @example
   * RUNNING
   */
  status?: string;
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
   * 服务端核验得到的文件 SHA-256 摘要。
   * 
   * @example
   * b852c87ce9332466257a5514f3955783ab51372e707a6da8026cd14e8c865d9c
   */
  verifiedSha256?: string;
  static names(): { [key: string]: string } {
    return {
      actualSizeBytes: 'ActualSizeBytes',
      error: 'Error',
      expiresAt: 'ExpiresAt',
      fileName: 'FileName',
      materialRef: 'MaterialRef',
      parseStatus: 'ParseStatus',
      purpose: 'Purpose',
      status: 'Status',
      uploadId: 'UploadId',
      verifiedSha256: 'VerifiedSha256',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actualSizeBytes: 'number',
      error: CompleteUploadResponseBodyDataError,
      expiresAt: 'string',
      fileName: 'string',
      materialRef: CompleteUploadResponseBodyDataMaterialRef,
      parseStatus: 'string',
      purpose: 'string',
      status: 'string',
      uploadId: 'string',
      verifiedSha256: 'string',
    };
  }

  validate() {
    if(this.error && typeof (this.error as any).validate === 'function') {
      (this.error as any).validate();
    }
    if(this.materialRef && typeof (this.materialRef as any).validate === 'function') {
      (this.materialRef as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CompleteUploadResponseBody extends $dara.Model {
  /**
   * @remarks
   * 本次操作返回的业务数据，字段含义见下级参数。
   */
  data?: CompleteUploadResponseBodyData;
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
      data: CompleteUploadResponseBodyData,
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

