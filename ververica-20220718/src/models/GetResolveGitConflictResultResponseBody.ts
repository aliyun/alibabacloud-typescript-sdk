// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetResolveGitConflictResultResponseBodyDataApplyChangeDataErrors extends $dara.Model {
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * Failed to update the draft file
   */
  message?: string;
  /**
   * @remarks
   * The path of the file where the error occurred.
   * 
   * @example
   * sql/my_job.sql
   */
  path?: string;
  static names(): { [key: string]: string } {
    return {
      message: 'message',
      path: 'path',
    };
  }

  static types(): { [key: string]: any } {
    return {
      message: 'string',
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

export class GetResolveGitConflictResultResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of errors that occur when applying changes to the draft after conflict resolution.
   */
  applyChangeDataErrors?: GetResolveGitConflictResultResponseBodyDataApplyChangeDataErrors[];
  /**
   * @remarks
   * The message about the conflict resolution operation.
   * 
   * @example
   * Current ticket status is EXECUTING, please wait
   */
  message?: string;
  /**
   * @remarks
   * Indicates whether the conflict resolution operation is successful.
   */
  resolveConflictSuccess?: boolean;
  /**
   * @remarks
   * The ticket status. Valid values:
   * - EXECUTING: The execution is in progress.
   * - FINISHED: The execution is completed.
   * - FAILED: The execution failed.
   * 
   * @example
   * EXECUTING
   */
  ticketStatus?: string;
  static names(): { [key: string]: string } {
    return {
      applyChangeDataErrors: 'applyChangeDataErrors',
      message: 'message',
      resolveConflictSuccess: 'resolveConflictSuccess',
      ticketStatus: 'ticketStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applyChangeDataErrors: { 'type': 'array', 'itemType': GetResolveGitConflictResultResponseBodyDataApplyChangeDataErrors },
      message: 'string',
      resolveConflictSuccess: 'boolean',
      ticketStatus: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.applyChangeDataErrors)) {
      $dara.Model.validateArray(this.applyChangeDataErrors);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetResolveGitConflictResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result of the asynchronous Git conflict resolution operation.
   */
  data?: GetResolveGitConflictResultResponseBodyData;
  /**
   * @remarks
   * The business error code. This parameter is not empty when success is false, and is empty when success is true.
   * 
   * @example
   * ""
   */
  errorCode?: string;
  /**
   * @remarks
   * The business error message. This parameter is not empty when success is false, and is empty when success is true.
   * 
   * @example
   * ""
   */
  errorMessage?: string;
  /**
   * @remarks
   * The business status code, which is always 200. The success field indicates whether the business request is successful.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * CBC799F0-AS7S-1D30-8A4F-882ED4DD****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the business request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMessage: 'errorMessage',
      httpCode: 'httpCode',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetResolveGitConflictResultResponseBodyData,
      errorCode: 'string',
      errorMessage: 'string',
      httpCode: 'number',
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

