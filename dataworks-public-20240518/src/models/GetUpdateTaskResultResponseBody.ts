// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetUpdateTaskResultResponseBodyResult extends $dara.Model {
  /**
   * @remarks
   * The reason for the task update failure.
   * 
   * @example
   * Invalid Param xxx
   */
  failureMessage?: string;
  /**
   * @remarks
   * The update status. Valid values:
   * - Updating: The update is in progress.
   * - Updated: The update succeeded.
   * - UpdateFailed: The update failed.
   * 
   * @example
   * Updated
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      failureMessage: 'FailureMessage',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      failureMessage: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetUpdateTaskResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID. You can use this ID to locate the logs for this query.
   * 
   * @example
   * 7C352CB7-CD88-50CF-9D0D-E81BDF020E7F
   */
  requestId?: string;
  /**
   * @remarks
   * The task update result.
   */
  result?: GetUpdateTaskResultResponseBodyResult;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      result: 'Result',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      result: GetUpdateTaskResultResponseBodyResult,
    };
  }

  validate() {
    if(this.result && typeof (this.result as any).validate === 'function') {
      (this.result as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

