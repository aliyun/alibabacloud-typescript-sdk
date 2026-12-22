// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateDerivedAtomicIndexResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the derived atomic metric. Pass it to AtomicIndexId when calling SubmitAtomicIndex.
   * 
   * @example
   * 223538
   */
  atomicIndexId?: number;
  static names(): { [key: string]: string } {
    return {
      atomicIndexId: 'AtomicIndexId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      atomicIndexId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateDerivedAtomicIndexResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code of the request. If the request fails, check Message to troubleshoot parameter, permission, or business validation errors.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The identifier of the derived atomic metric draft saved in this request.
   */
  data?: UpdateDerivedAtomicIndexResponseBodyData;
  /**
   * @remarks
   * The HTTP status code of the request. Business success is determined by Success and the specific operation result.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The result message of the request. If the request fails, use Code and RequestId to locate the issue.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The tracking ID of the request. Provide this value when troubleshooting API errors. Do not use it as a model ID or asynchronous query credential.
   * 
   * @example
   * 75DD06F8-1661-5A6E-B0A6-7E23133BDC60
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. If false, check Code and Message. If true, read Data.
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
      data: UpdateDerivedAtomicIndexResponseBodyData,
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

