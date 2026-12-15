// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CompleteProtectedOriginalUploadRequestBody extends $dara.Model {
  /**
   * @remarks
   * 原件名称及受支持的扩展名。
   * 
   * This parameter is required.
   * 
   * @example
   * guide.txt
   */
  fileName?: string;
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
  static names(): { [key: string]: string } {
    return {
      fileName: 'fileName',
      fileSha256: 'fileSha256',
      fileSize: 'fileSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileName: 'string',
      fileSha256: 'string',
      fileSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CompleteProtectedOriginalUploadRequest extends $dara.Model {
  /**
   * @remarks
   * 使用上传分片时相同的资产 ID、文件大小和校验值。
   * 
   * This parameter is required.
   */
  body?: CompleteProtectedOriginalUploadRequestBody;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: CompleteProtectedOriginalUploadRequestBody,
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

