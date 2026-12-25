// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteResourceReportTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code in the response body. The value is `200` if the deletion is successful.
   * 
   * @example
   * 200
   */
  code?: number;
  /**
   * @remarks
   * The error message returned when the deletion fails. If the task is running, the error message is `Status.Running`.
   * 
   * @example
   * Status.Running
   */
  message?: string;
  /**
   * @remarks
   * The ID of the API request.
   * 
   * @example
   * 63A4D7F2-BC91-4E28-9D37-A18F5B20C6E4
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the deletion was successful. A value of `true` indicates that the deletion was successful, and a value of `false` indicates that the deletion failed.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'number',
      message: 'string',
      requestId: 'string',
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

