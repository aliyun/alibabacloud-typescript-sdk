// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DownloadProtectedOriginalResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * 本次读取的资产 ID。
   * 
   * @example
   * asset-001
   */
  assetId?: string;
  /**
   * @remarks
   * 原件原始字节的标准 Base64 编码。
   * 
   * @example
   * dGVzdA==
   */
  contentBase64?: string;
  /**
   * @remarks
   * 供调用方保存时使用。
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
   * 请求成功时返回 SUCCESS，失败时返回对应的错误码。
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * 本次鉴权后解封的字节。原件响应不应被缓存。
   */
  data?: DownloadProtectedOriginalResponseBodyData;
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
   * 请求成功时返回 true，失败时返回 false。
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

