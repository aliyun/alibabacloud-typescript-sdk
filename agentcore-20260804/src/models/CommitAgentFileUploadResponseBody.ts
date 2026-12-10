// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CommitAgentFileUploadResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The state of the current file upload session.
   * 
   * @example
   * PUBLISHING
   */
  state?: string;
  /**
   * @remarks
   * The ID of the asynchronous task. Call GetAgentFileTask in the same file space to query the progress and result.
   * 
   * @example
   * tu1
   */
  taskId?: string;
  /**
   * @remarks
   * The upload session ID for a single file, used to submit the publication or stop the upload.
   * 
   * @example
   * u1
   */
  uploadId?: string;
  static names(): { [key: string]: string } {
    return {
      state: 'state',
      taskId: 'taskId',
      uploadId: 'uploadId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      state: 'string',
      taskId: 'string',
      uploadId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CommitAgentFileUploadResponseBody extends $dara.Model {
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
   * The business result of submitting the Agent file upload.
   */
  data?: CommitAgentFileUploadResponseBodyData;
  /**
   * @remarks
   * The HTTP status code returned by the operation.
   * 
   * @example
   * 202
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
      data: CommitAgentFileUploadResponseBodyData,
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

