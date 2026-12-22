// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateDerivedIndexResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the derived metric. Add this ID to the DerivedIndexIdList array when calling SubmitDerivedIndex.
   * 
   * @example
   * 223556
   */
  derivedIndexId?: number;
  static names(): { [key: string]: string } {
    return {
      derivedIndexId: 'DerivedIndexId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      derivedIndexId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateDerivedIndexResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code of the request. If the request fails, check Message along with this code to troubleshoot parameter, permission, or business validation errors.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The identifier of the derived metric draft saved in this request.
   */
  data?: UpdateDerivedIndexResponseBodyData;
  /**
   * @remarks
   * The HTTP status code of the request. The success of the business operation depends on the Success field and the specific operation result.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The result message of the request. If the request fails, use this message along with Code and RequestId to locate the issue.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The trace ID of the request. Provide this value when troubleshooting API errors. Do not use it as a model ID or an asynchronous query credential.
   * 
   * @example
   * 75DD06F8-1661-5A6E-B0A6-7E23133BDC60
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. If the value is false, check Code and Message. If the value is true, read Data.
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
      data: UpdateDerivedIndexResponseBodyData,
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

