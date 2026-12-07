// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAgentFileTaskResponseBodyDataDownload extends $dara.Model {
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
   * The recommended file name for downloading.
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

export class GetAgentFileTaskResponseBodyDataResults extends $dara.Model {
  /**
   * @remarks
   * The business error code returned when the deletion of the item fails.
   * 
   * @example
   * ACCESS_DENIED
   */
  code?: string;
  /**
   * @remarks
   * The list of paths that failed to be deleted during recursive deletion.
   */
  failedPaths?: string[];
  /**
   * @remarks
   * The path of the item in the selected file space. Directory paths end with a forward slash (/).
   * 
   * @example
   * /data/notes.txt
   */
  path?: string;
  /**
   * @remarks
   * The deletion result status of a single item.
   * 
   * @example
   * DELETED
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      failedPaths: 'failedPaths',
      path: 'path',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      failedPaths: { 'type': 'array', 'itemType': 'string' },
      path: 'string',
      status: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.failedPaths)) {
      $dara.Model.validateArray(this.failedPaths);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAgentFileTaskResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The information about the downloadable file or archive, including the temporary URL, file name, size, and expiration time.
   */
  download?: GetAgentFileTaskResponseBodyDataDownload;
  /**
   * @remarks
   * The business error code returned when the task fails.
   * 
   * @example
   * ACCESS_DENIED
   */
  errorCode?: string;
  /**
   * @remarks
   * The number of bytes published to the destination space. This parameter is empty when the progress is unknown.
   * 
   * @example
   * 128
   */
  publishedBytes?: number;
  /**
   * @remarks
   * The list of deletion results returned for the selected items.
   */
  results?: GetAgentFileTaskResponseBodyDataResults[];
  /**
   * @remarks
   * The execution status of the current task.
   * 
   * @example
   * PUBLISHING
   */
  state?: string;
  /**
   * @remarks
   * The ID of the asynchronous task. Call GetAgentFileTask in the same file space to query the progress and results.
   * 
   * @example
   * tu1
   */
  taskId?: string;
  /**
   * @remarks
   * The task type, which is used to distinguish between file upload, archive download, and recursive deletion.
   * 
   * @example
   * UPLOAD
   */
  taskType?: string;
  /**
   * @remarks
   * The total number of bytes of the files in the upload task.
   * 
   * @example
   * 256
   */
  totalBytes?: number;
  /**
   * @remarks
   * The upload session ID of a single file, which is used to commit and publish or stop the upload.
   * 
   * @example
   * u1
   */
  uploadId?: string;
  static names(): { [key: string]: string } {
    return {
      download: 'download',
      errorCode: 'errorCode',
      publishedBytes: 'publishedBytes',
      results: 'results',
      state: 'state',
      taskId: 'taskId',
      taskType: 'taskType',
      totalBytes: 'totalBytes',
      uploadId: 'uploadId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      download: GetAgentFileTaskResponseBodyDataDownload,
      errorCode: 'string',
      publishedBytes: 'number',
      results: { 'type': 'array', 'itemType': GetAgentFileTaskResponseBodyDataResults },
      state: 'string',
      taskId: 'string',
      taskType: 'string',
      totalBytes: 'number',
      uploadId: 'string',
    };
  }

  validate() {
    if(this.download && typeof (this.download as any).validate === 'function') {
      (this.download as any).validate();
    }
    if(Array.isArray(this.results)) {
      $dara.Model.validateArray(this.results);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAgentFileTaskResponseBody extends $dara.Model {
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
   * The business result of querying the agent file task.
   */
  data?: GetAgentFileTaskResponseBodyData;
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
   * The result message of the call.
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
      data: GetAgentFileTaskResponseBodyData,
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

