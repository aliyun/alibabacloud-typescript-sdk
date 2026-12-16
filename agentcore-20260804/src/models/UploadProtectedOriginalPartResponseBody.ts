// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UploadProtectedOriginalPartResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The SHA-256 hash of the raw bytes of the complete file, represented as a 64-character lowercase hexadecimal string.
   * 
   * @example
   * 9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
   */
  fileSha256?: string;
  /**
   * @remarks
   * The total number of bytes after decoding. Valid values: 1 to 52428800.
   * 
   * @example
   * 4
   */
  fileSize?: number;
  /**
   * @remarks
   * The total number of parts calculated based on a size of 4 MiB per part. The last part can be smaller.
   * 
   * @example
   * 1
   */
  partCount?: number;
  /**
   * @remarks
   * The sequence number of the part, starting from 1. A maximum of 13 parts are supported.
   * 
   * @example
   * 1
   */
  partNumber?: number;
  /**
   * @remarks
   * The SHA-256 hash of the raw bytes of the current part, represented as a 64-character lowercase hexadecimal string.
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
   * The business status code. Returns SUCCESS if the request succeeds, or the corresponding error code if the request fails.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * Confirms only that the current part is saved. Submit the original file after all parts are uploaded.
   */
  data?: UploadProtectedOriginalPartResponseBodyData;
  /**
   * @remarks
   * The HTTP status code returned for the request.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The processing result of the request. If the request fails, you can check the cause based on the code.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The unique identifier of the request. Provide this ID when you troubleshoot issues.
   * 
   * @example
   * A4B61D85-7B55-4CE2-A1AC-117D60F34026
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. A value of true indicates that the current part is saved. After all parts are uploaded, call CompleteProtectedOriginalUpload to merge the original file.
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

