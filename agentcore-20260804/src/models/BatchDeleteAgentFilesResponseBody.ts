// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchDeleteAgentFilesResponseBodyDataResults extends $dara.Model {
  /**
   * @remarks
   * The service error code returned when the deletion of the item fails.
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
   * The path of the item in the selected file space. A directory path must end with a forward slash (/).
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

export class BatchDeleteAgentFilesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The processing mode. Valid values: DONE (the deletion is completed) and TASK (the deletion is processed asynchronously).
   * 
   * @example
   * DONE
   */
  mode?: string;
  /**
   * @remarks
   * The list of deletion results returned for each selected item.
   */
  results?: BatchDeleteAgentFilesResponseBodyDataResults[];
  /**
   * @remarks
   * The overall status of the deletion.
   * 
   * @example
   * SUCCEEDED
   */
  state?: string;
  /**
   * @remarks
   * The ID of the asynchronous task. You can call the GetAgentFileTask operation in the same file space to query the progress and result.
   * 
   * @example
   * td1
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      mode: 'mode',
      results: 'results',
      state: 'state',
      taskId: 'taskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mode: 'string',
      results: { 'type': 'array', 'itemType': BatchDeleteAgentFilesResponseBodyDataResults },
      state: 'string',
      taskId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.results)) {
      $dara.Model.validateArray(this.results);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchDeleteAgentFilesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The service result code.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The business result of deleting agent files or directories.
   */
  data?: BatchDeleteAgentFilesResponseBodyData;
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
      data: BatchDeleteAgentFilesResponseBodyData,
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

