// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateEnumDimTableResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the enumeration dimension table. Pass this value to ModelId when calling SubmitDimTable.
   * 
   * @example
   * 223501
   */
  modelId?: number;
  static names(): { [key: string]: string } {
    return {
      modelId: 'ModelId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      modelId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateEnumDimTableResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code of the request. If the request fails, use this code together with Message to troubleshoot parameter, permission, or business validation errors.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The identifier of the enumeration dimension table draft saved in the current request.
   */
  data?: UpdateEnumDimTableResponseBodyData;
  /**
   * @remarks
   * The HTTP status code of the current request. The success of the business operation is determined by Success and the specific operation result.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The result message of the request. If the request fails, use this message together with Code and RequestId to locate the issue.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The tracking ID of the current request. Provide this value when troubleshooting API errors. Do not use it as a model ID or an asynchronous query credential.
   * 
   * @example
   * 75DD06F8-1661-5A6E-B0A6-7E23133BDC60
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the current request is successful. If the value is false, check Code and Message. If the value is true, read Data.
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
      data: UpdateEnumDimTableResponseBodyData,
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

