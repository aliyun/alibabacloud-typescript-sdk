// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UploadProtectedOriginalPartRequestBody extends $dara.Model {
  /**
   * @remarks
   * The standard Base64-encoded string of the raw bytes of the current part.
   * 
   * This parameter is required.
   * 
   * @example
   * dGVzdA==
   */
  contentBase64?: string;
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
  /**
   * @remarks
   * The sequence number of the part, starting from 1. A maximum of 13 parts are supported.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  partNumber?: number;
  /**
   * @remarks
   * The SHA-256 hash of the raw bytes of the current part, represented as a 64-character lowercase hexadecimal string.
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
   * Each part is 4 MiB in size, except for the last part, which can be smaller than 4 MiB. Parts with the same asset ID and file checksum can be uploaded out of order and retried.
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

