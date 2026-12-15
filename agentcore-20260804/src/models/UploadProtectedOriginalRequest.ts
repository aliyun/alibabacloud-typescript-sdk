// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UploadProtectedOriginalRequestBody extends $dara.Model {
  /**
   * @remarks
   * 文件原始字节的标准 Base64 编码。
   * 
   * This parameter is required.
   * 
   * @example
   * dGVzdA==
   */
  contentBase64?: string;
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
  static names(): { [key: string]: string } {
    return {
      contentBase64: 'contentBase64',
      fileName: 'fileName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contentBase64: 'string',
      fileName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UploadProtectedOriginalRequest extends $dara.Model {
  /**
   * @remarks
   * 传输使用 Base64，解码后的原始文件为 1 字节至 50 MiB。
   * 
   * This parameter is required.
   */
  body?: UploadProtectedOriginalRequestBody;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: UploadProtectedOriginalRequestBody,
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

