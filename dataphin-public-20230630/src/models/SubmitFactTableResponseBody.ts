// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitFactTableResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The asynchronous query credential for this operation. Keep the S_ or T_ prefix and the subsequent characters intact, and pass this value to GetModelAsyncResult along with the original ProjectId, tenant, and operation user.
   * 
   * @example
   * S_7357552985314048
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

export class SubmitFactTableResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code of the request. If the request fails, use Message to troubleshoot parameter, permission, or business validation errors.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The acceptance result. Save SubmissionId and call GetModelAsyncResult to query the final status.
   */
  data?: SubmitFactTableResponseBodyData;
  /**
   * @remarks
   * The HTTP status code of the request. The success of the business operation is determined by Success and the specific operation result.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The result description of the request. For asynchronous operations, see Items[].ErrorMessage returned by GetModelAsyncResult for the failure cause of each object.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The tracking ID of the request. Provide this value when you troubleshoot API errors. Do not use this value as a model ID or an asynchronous query credential.
   * 
   * @example
   * 75DD06F8-1661-5A6E-B0A6-7E23133BDC60
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. If the value is false, check Code and Message. After an asynchronous operation is accepted, you must query the final status.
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
      data: SubmitFactTableResponseBodyData,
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

