// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAgentFileDownloadResponseBodyDataDownload extends $dara.Model {
  /**
   * @remarks
   * The expiration time of the session or temporary URL, in RFC 3339 format.
   * 
   * @example
   * 2026-11-30T02:30:00Z
   */
  expiresAt?: string;
  /**
   * @remarks
   * The recommended file name for the download.
   * 
   * @example
   * notes.txt
   */
  name?: string;
  /**
   * @remarks
   * The size of the file, in bytes.
   * 
   * @example
   * 256
   */
  sizeBytes?: number;
  /**
   * @remarks
   * The short-term download URL of the file or archive.
   * 
   * @example
   * https://files.example.invalid/d/f1
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      expiresAt: 'expiresAt',
      name: 'name',
      sizeBytes: 'sizeBytes',
      url: 'url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expiresAt: 'string',
      name: 'string',
      sizeBytes: 'number',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentFileDownloadResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The information about the downloadable file or archive, including the temporary URL, file name, size, and expiration time.
   */
  download?: CreateAgentFileDownloadResponseBodyDataDownload;
  /**
   * @remarks
   * The download mode. DIRECT indicates that the download URL is returned directly for a single file. TASK indicates that an archive task is returned for packaged downloads.
   * 
   * @example
   * DIRECT
   */
  mode?: string;
  /**
   * @remarks
   * The ID of the asynchronous task. You can call the GetAgentFileTask operation in the same file space to query the progress and result.
   * 
   * @example
   * ta1
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      download: 'download',
      mode: 'mode',
      taskId: 'taskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      download: CreateAgentFileDownloadResponseBodyDataDownload,
      mode: 'string',
      taskId: 'string',
    };
  }

  validate() {
    if(this.download && typeof (this.download as any).validate === 'function') {
      (this.download as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentFileDownloadResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business result code.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The business result of the agent file download request.
   */
  data?: CreateAgentFileDownloadResponseBodyData;
  /**
   * @remarks
   * The HTTP status code returned by the operation.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The result description of the call.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The unique identifier of the request, which can be used to locate the call record.
   * 
   * @example
   * req-example
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call was successful.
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
      data: CreateAgentFileDownloadResponseBodyData,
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

