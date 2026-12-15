// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UploadProtectedOriginalPartRequestBody extends $dara.Model {
  /**
   * @remarks
   * 当前分片原始字节的标准 Base64 编码。
   * 
   * This parameter is required.
   * 
   * @example
   * dGVzdA==
   */
  contentBase64?: string;
  /**
   * @remarks
   * 完整文件原始字节的 SHA-256，64 位小写十六进制。
   * 
   * This parameter is required.
   * 
   * @example
   * 9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
   */
  fileSha256?: string;
  /**
   * @remarks
   * 解码后的总字节数，范围为 1 至 52428800。
   * 
   * This parameter is required.
   * 
   * @example
   * 4
   */
  fileSize?: number;
  /**
   * @remarks
   * 从 1 开始，最多 13 片。
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  partNumber?: number;
  /**
   * @remarks
   * 本片原始字节的 SHA-256，64 位小写十六进制。
   * 
   * This parameter is required.
   * 
   * @example
   * 9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
   */
  partSha256?: string;
  static names(): { [key: string]: string } {
    return {
      contentBase64: 'contentBase64',
      fileSha256: 'fileSha256',
      fileSize: 'fileSize',
      partNumber: 'partNumber',
      partSha256: 'partSha256',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contentBase64: 'string',
      fileSha256: 'string',
      fileSize: 'number',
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

export class UploadProtectedOriginalPartRequest extends $dara.Model {
  /**
   * @remarks
   * 每片 4 MiB，末片可小于 4 MiB。同一资产 ID 和文件校验值可以乱序上传和重试。
   * 
   * This parameter is required.
   */
  body?: UploadProtectedOriginalPartRequestBody;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: UploadProtectedOriginalPartRequestBody,
    };
  }

  validate() {
    if(this.body && typeof (this.body as any).validate === 'function') {
      (this.body as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

