// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DownloadProtectedOriginalPartResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the asset read in this request.
   * 
   * @example
   * asset-001
   */
  assetId?: string;
  /**
   * @remarks
   * The standard Base64 encoding of the original bytes of the current part.
   * 
   * @example
   * dGVzdA==
   */
  contentBase64?: string;
  /**
   * @remarks
   * The file name used by the caller when saving the file.
   * 
   * @example
   * guide.txt
   */
  fileName?: string;
  /**
   * @remarks
   * The SHA-256 hash of the original bytes of the complete file, represented as a 64-character lowercase hexadecimal string.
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
   * The total number of parts calculated based on 4 MiB per part. The last part can be smaller.
   * 
   * @example
   * 1
   */
  partCount?: number;
  /**
   * @remarks
   * The sequence number of the part. Valid values: 1 to 13.
   * 
   * @example
   * 1
   */
  partNumber?: number;
  /**
   * @remarks
   * The SHA-256 hash of the original bytes of the current part, represented as a 64-character lowercase hexadecimal string.
   * 
   * @example
   * 9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
   */
  partSha256?: string;
  static names(): { [key: string]: string } {
    return {
      assetId: 'assetId',
      contentBase64: 'contentBase64',
      fileName: 'fileName',
      fileSha256: 'fileSha256',
      fileSize: 'fileSize',
      partCount: 'partCount',
      partNumber: 'partNumber',
      partSha256: 'partSha256',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetId: 'string',
      contentBase64: 'string',
      fileName: 'string',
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

export class DownloadProtectedOriginalPartResponseBody extends $dara.Model {
  /**
   * @remarks
   * Returns SUCCESS if the request succeeds, or the corresponding error code if the request fails.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The bytes unsealed after the current authentication. Do not cache responses for original files.
   */
  data?: DownloadProtectedOriginalPartResponseBodyData;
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
   * Indicates whether the request is successful.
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
      data: DownloadProtectedOriginalPartResponseBodyData,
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

