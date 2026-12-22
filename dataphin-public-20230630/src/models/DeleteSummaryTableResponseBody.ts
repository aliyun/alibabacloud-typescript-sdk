// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteSummaryTableResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The asynchronous query credential for this operation. Keep the S_ or T_ prefix and subsequent characters intact, and pass them to GetModelAsyncResult along with the original ProjectId, tenant, and operating user.
   * 
   * @example
   * T_14140
   */
  submissionId?: string;
  static names(): { [key: string]: string } {
    return {
      submissionId: 'SubmissionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      submissionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DeleteSummaryTableResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request result code. If the request fails, check Message to troubleshoot parameter, permission, or business validation errors.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The acceptance result. Save SubmissionId and call GetModelAsyncResult to query the final status.
   */
  data?: DeleteSummaryTableResponseBodyData;
  /**
   * @remarks
   * The HTTP status code of the request. Business success depends on Success and the specific operation result.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The request result description. For asynchronous operations, see Items[].ErrorMessage returned by GetModelAsyncResult for the failure cause of each object.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The trace ID of the request. Provide this value when troubleshooting API errors. Do not use it as a model ID or asynchronous query credential.
   * 
   * @example
   * 75DD06F8-1661-5A6E-B0A6-7E23133BDC60
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. If the value is false, check Code and Message. For asynchronous operations, you must query the final status after the request is accepted.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: DeleteSummaryTableResponseBodyData,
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

