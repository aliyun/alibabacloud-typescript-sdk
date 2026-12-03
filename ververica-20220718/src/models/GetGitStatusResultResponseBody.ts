// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { DataDiffsValue } from "./DataDiffsValue";


export class GetGitStatusResultResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The diff content between the local and remote repositories. The key is the diff type (ADD, MODIFY, DELETE, RENAME, or COPY), and the value is the list of diff files of this type.
   * 
   * @example
   * {"ADD": []}
   */
  diffs?: { [key: string]: DataDiffsValue[] };
  /**
   * @remarks
   * The status operation message.
   * 
   * @example
   * Current ticket status is EXECUTING, please wait
   */
  message?: string;
  /**
   * @remarks
   * Indicates whether the Git status query is successful.
   */
  statusSuccess?: boolean;
  /**
   * @remarks
   * The ticket status. Valid values: EXECUTING, FINISHED, and FAILED.
   * 
   * @example
   * EXECUTING
   */
  ticketStatus?: string;
  static names(): { [key: string]: string } {
    return {
      diffs: 'diffs',
      message: 'message',
      statusSuccess: 'statusSuccess',
      ticketStatus: 'ticketStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      diffs: { 'type': 'map', 'keyType': 'string', 'valueType': { 'type': 'array', 'itemType': DataDiffsValue } },
      message: 'string',
      statusSuccess: 'boolean',
      ticketStatus: 'string',
    };
  }

  validate() {
    if(this.diffs) {
      $dara.Model.validateMap(this.diffs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetGitStatusResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result of the Git status asynchronous operation.
   */
  data?: GetGitStatusResultResponseBodyData;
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
   * The business status code, which is always 200. The success parameter indicates whether the business request is successful.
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
      data: GetGitStatusResultResponseBodyData,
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

