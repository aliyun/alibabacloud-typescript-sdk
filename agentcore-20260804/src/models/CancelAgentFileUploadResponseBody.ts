// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CancelAgentFileUploadResponseBodyData extends $dara.Model {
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
   * The ID of the asynchronous task. You can call GetAgentFileTask in the same file space to query the progress and result.
   * 
   * @example
   * tu1
   */
  taskId?: string;
  /**
   * @remarks
   * The upload session ID of a single file, which is used to submit and publish or stop the upload.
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

export class CancelAgentFileUploadResponseBody extends $dara.Model {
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
   * The business result of stopping the file upload for the agent.
   */
  data?: CancelAgentFileUploadResponseBodyData;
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
   * Indicates whether the call is successful.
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
      data: CancelAgentFileUploadResponseBodyData,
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

