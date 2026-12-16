// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CompleteProtectedOriginalUploadRequestBody extends $dara.Model {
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
  /**
   * @remarks
   * The SHA-256 hash of the raw bytes of the complete file, represented as a 64-character lowercase hexadecimal string.
   * 
   * This parameter is required.
   * 
   * @example
   * 9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
   */
  fileSha256?: string;
  /**
   * @remarks
   * The total number of bytes after decoding. Valid values: 1 to 52428800.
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
   * The original document information. You must use the same asset ID, file size, and checksum as those used when uploading the chunks.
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

