// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OfflineDerivedIndexResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The asynchronous query credential for this operation. Keep the S_ or T_ prefix and subsequent characters intact, and pass them to GetModelAsyncResult along with the original ProjectId, tenant, and operation user.
   * 
   * @example
   * T_14137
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

export class OfflineDerivedIndexResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request result code. If the request fails, check parameter, permission, or business validation errors in combination with Message.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The acceptance result. Save SubmissionId and call GetModelAsyncResult to query the final status.
   */
  data?: OfflineDerivedIndexResponseBodyData;
  /**
   * @remarks
   * The HTTP status code of this request. The business success depends on Success and the specific operation result.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The request result description. For the failure reasons of each object in asynchronous operations, see Items[].ErrorMessage returned by GetModelAsyncResult.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The tracking ID of this request. Provide this value when troubleshooting API errors. Do not use it as a model ID or an asynchronous query credential.
   * 
   * @example
   * 75DD06F8-1661-5A6E-B0A6-7E23133BDC60
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. If the value is false, check Code and Message. After an asynchronous operation is accepted, you must still query the final status.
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
      data: OfflineDerivedIndexResponseBodyData,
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

