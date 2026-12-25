// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ImageTranslationGenerativeAsyncResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the asynchronous task, which is used to query the task result by calling the QueryAsyncTaskResult operation.
   * 
   * @example
   * TID_550e8400-e29b-41d4-a716-446655440000
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ImageTranslationGenerativeAsyncResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response code. A value of success indicates that the call is successful. For other values, see Error codes.
   * 
   * @example
   * success
   */
  code?: string;
  /**
   * @remarks
   * The submission result of the generative image translation asynchronous task.
   */
  data?: ImageTranslationGenerativeAsyncResponseBodyData;
  /**
   * @remarks
   * The returned message. If the call is successful, Success is returned. If an error occurs, the specific error message is returned.
   * 
   * @example
   * Success
   */
  message?: string;
  /**
   * @remarks
   * The request ID, which uniquely identifies the API request.
   * 
   * @example
   * E1AD60F1-BAC7-546B-9533-E7B16E3F
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values: true and false.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: ImageTranslationGenerativeAsyncResponseBodyData,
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

