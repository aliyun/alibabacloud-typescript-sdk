// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDocParserJobStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * JobNotFound
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * The specified job does not exist.
   */
  errorMessage?: string;
  /**
   * @remarks
   * The cause of the failure. This parameter is returned only when Status is set to failed.
   * 
   * @example
   * Failed Message
   */
  failureMessage?: string;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A30D0930-xxxx-xxxx-xxxx-C2C661CC8B58
   */
  requestId?: string;
  /**
   * @remarks
   * The task status. Valid values:
   * 
   * - **init**: The task is created and being prepared.
   * 
   * - **pending**: The task is queued and waiting to be scheduled.
   * 
   * - **running**: The task is being processed and parsed.
   * 
   * - **success**: The task is completed. You can call the DescribeDocParserJobResult operation to obtain the result.
   * 
   * - **failed**: The task failed. The cause is provided in the FailureMessage parameter.
   * 
   * - **cancelled**: The task is canceled.
   * 
   * @example
   * running
   */
  status?: string;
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
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      failureMessage: 'FailureMessage',
      httpStatusCode: 'HttpStatusCode',
      requestId: 'RequestId',
      status: 'Status',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorMessage: 'string',
      failureMessage: 'string',
      httpStatusCode: 'number',
      requestId: 'string',
      status: 'string',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

