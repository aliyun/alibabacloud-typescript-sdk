// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DownloadProtectedOriginalResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the asset read in the current request.
   * 
   * @example
   * asset-001
   */
  assetId?: string;
  /**
   * @remarks
   * The standard Base64 encoding of the raw bytes of the original file.
   * 
   * @example
   * dGVzdA==
   */
  contentBase64?: string;
  /**
   * @remarks
   * The file name to be used by the caller when saving the file.
   * 
   * @example
   * guide.txt
   */
  fileName?: string;
  static names(): { [key: string]: string } {
    return {
      assetId: 'assetId',
      contentBase64: 'contentBase64',
      fileName: 'fileName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetId: 'string',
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

export class DownloadProtectedOriginalResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code. SUCCESS is returned if the request succeeds, and the corresponding error code is returned if the request fails.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The bytes unsealed after the current authentication. The original file response must not be cached.
   */
  data?: DownloadProtectedOriginalResponseBodyData;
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
   * The processing result of the request. If the request fails, you can check the cause by using the code.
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
      data: DownloadProtectedOriginalResponseBodyData,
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

