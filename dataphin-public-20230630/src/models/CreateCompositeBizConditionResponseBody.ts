// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCompositeBizConditionResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the composite business condition. Pass this value to BizConditionId when calling SubmitBizCondition.
   * 
   * @example
   * 223544
   */
  bizConditionId?: number;
  static names(): { [key: string]: string } {
    return {
      bizConditionId: 'BizConditionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizConditionId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateCompositeBizConditionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code of the request. If the request fails, check this parameter together with Message to troubleshoot parameter, permission, or business validation errors.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The identifier of the composite business condition draft saved in this request.
   */
  data?: CreateCompositeBizConditionResponseBodyData;
  /**
   * @remarks
   * The HTTP status code of the request. The business success depends on the Success parameter and the specific operation result.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The result message of the request. If the request fails, check this parameter together with Code and RequestId to locate the issue.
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
      data: CreateCompositeBizConditionResponseBodyData,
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

