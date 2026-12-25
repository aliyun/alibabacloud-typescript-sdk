// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddTaskFlowEdgesResponseBodyEdgeIds extends $dara.Model {
  edgeId?: number[];
  static names(): { [key: string]: string } {
    return {
      edgeId: 'EdgeId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      edgeId: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.edgeId)) {
      $dara.Model.validateArray(this.edgeId);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AddTaskFlowEdgesResponseBody extends $dara.Model {
  edgeIds?: AddTaskFlowEdgesResponseBodyEdgeIds;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * UnknownError
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned if the call failed.
   * 
   * @example
   * UnknownError
   */
  errorMessage?: string;
  /**
   * @remarks
   * The request ID. The unique identifier of the request, which is used to locate logs and troubleshoot issues.
   * 
   * @example
   * E5EE2B9E-2F95-57FA-B284-CB441CEE49D6
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful. Valid values:
   * - **true**: The request was successful.
   * - **false**: The request failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      edgeIds: 'EdgeIds',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      edgeIds: AddTaskFlowEdgesResponseBodyEdgeIds,
      errorCode: 'string',
      errorMessage: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.edgeIds && typeof (this.edgeIds as any).validate === 'function') {
      (this.edgeIds as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

