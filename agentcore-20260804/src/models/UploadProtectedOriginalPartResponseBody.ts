// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UploadProtectedOriginalPartResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * 完整文件原始字节的 SHA-256，64 位小写十六进制。
   * 
   * @example
   * 9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
   */
  fileSha256?: string;
  /**
   * @remarks
   * 解码后的总字节数，范围为 1 至 52428800。
   * 
   * @example
   * 4
   */
  fileSize?: number;
  /**
   * @remarks
   * 按 4 MiB 计算，末片可以更小。
   * 
   * @example
   * 1
   */
  partCount?: number;
  /**
   * @remarks
   * 从 1 开始，最多 13 片。
   * 
   * @example
   * 1
   */
  partNumber?: number;
  /**
   * @remarks
   * 本片原始字节的 SHA-256，64 位小写十六进制。
   * 
   * @example
   * 9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
   */
  partSha256?: string;
  static names(): { [key: string]: string } {
    return {
      fileSha256: 'fileSha256',
      fileSize: 'fileSize',
      partCount: 'partCount',
      partNumber: 'partNumber',
      partSha256: 'partSha256',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileSha256: 'string',
      fileSize: 'number',
      partCount: 'number',
      partNumber: 'number',
      partSha256: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UploadProtectedOriginalPartResponseBody extends $dara.Model {
  /**
   * @remarks
   * 请求成功时返回 SUCCESS，失败时返回对应的错误码。
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * 只确认本片已保存。全部分片上传后再提交原件。
   */
  data?: UploadProtectedOriginalPartResponseBodyData;
  /**
   * @remarks
   * 本次请求返回的 HTTP 状态码。
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * 请求的处理结果。请求失败时，可结合 code 查看原因。
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * 本次请求的唯一标识。排查问题时，请提供此 ID。
   * 
   * @example
   * A4B61D85-7B55-4CE2-A1AC-117D60F34026
   */
  requestId?: string;
  /**
   * @remarks
   * 返回 true 表示当前分片已保存。全部分片上传成功后，请调用 CompleteProtectedOriginalUpload 合并原件。
   * 
   * @example
   * true
   */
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
      data: UploadProtectedOriginalPartResponseBodyData,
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

