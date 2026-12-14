// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetJobWorkspaceFileUrlResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The temporary HTTPS download URL of the file. You can use an HTTP GET request to download the file content.
   * 
   * This parameter is required.
   * 
   * @example
   * https://example-bucket.oss-cn-hangzhou.aliyuncs.com/output/report.md?OSSAccessKeyId=TMP.example&Expires=1767226500&Signature=exampleSig
   */
  downloadUrl?: string;
  /**
   * @remarks
   * The expiration time of the credential or download link, in ISO 8601 format (UTC).
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-01-01T00:15:00Z
   */
  expiresAt?: string;
  /**
   * @remarks
   * The relative path of the file in the workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * output/report.md
   */
  path?: string;
  static names(): { [key: string]: string } {
    return {
      downloadUrl: 'downloadUrl',
      expiresAt: 'expiresAt',
      path: 'path',
    };
  }

  static types(): { [key: string]: any } {
    return {
      downloadUrl: 'string',
      expiresAt: 'string',
      path: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetJobWorkspaceFileUrlResponseBody extends $dara.Model {
  /**
   * @remarks
   * The download link information for the scheduled job artifact file.
   * 
   * This parameter is required.
   * 
   * @example
   * {"path":"output/report.md","downloadUrl":"https://example-bucket.oss-cn-hangzhou.aliyuncs.com/output/report.md?OSSAccessKeyId=TMP.example&Expires=1767226500&Signature=exampleSig","expiresAt":"2026-01-01T00:15:00Z"}
   */
  data?: GetJobWorkspaceFileUrlResponseBodyData;
  /**
   * @remarks
   * The request ID, which is used to locate and troubleshoot issues.
   * 
   * This parameter is required.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. A value of true indicates success.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetJobWorkspaceFileUrlResponseBodyData,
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

