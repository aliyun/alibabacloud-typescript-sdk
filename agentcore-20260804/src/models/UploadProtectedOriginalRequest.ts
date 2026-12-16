// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UploadProtectedOriginalRequestBody extends $dara.Model {
  /**
   * @remarks
   * The standard Base64 encoding of the original bytes of the file.
   * 
   * This parameter is required.
   * 
   * @example
   * dGVzdA==
   */
  contentBase64?: string;
  /**
   * @remarks
   * The name and supported extension of the original document.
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
   * The content is transmitted in Base64 encoding. The decoded original file size ranges from 1 byte to 8 MiB.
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

