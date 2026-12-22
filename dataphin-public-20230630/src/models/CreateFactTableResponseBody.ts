// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateFactTableResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the fact table. Pass this value to the ModelId parameter when you call SubmitFactTable.
   * 
   * @example
   * 223390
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

export class CreateFactTableResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code of the request. If the request fails, use this code together with the Message parameter to troubleshoot parameter, permission, or business validation errors.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The identifier of the saved fact table draft.
   */
  data?: CreateFactTableResponseBodyData;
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
   * The result message of the request. If the request fails, use this message together with the Code and RequestId parameters to locate the issue.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The trace ID of the request. Provide this value when you troubleshoot API errors. Do not use this value as a model ID or an asynchronous query credential.
   * 
   * @example
   * 75DD06F8-1661-5A6E-B0A6-7E23133BDC60
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. If the value is false, check the Code and Message parameters. If the value is true, read the Data parameter.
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
      data: CreateFactTableResponseBodyData,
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

