// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSchemeConfigResponseBodyModel extends $dara.Model {
  /**
   * @remarks
   * The scheme code.
   * 
   * @example
   * FA100000168468035
   */
  schemeCode?: string;
  static names(): { [key: string]: string } {
    return {
      schemeCode: 'SchemeCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      schemeCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateSchemeConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * 
   * - A value of OK indicates that the request is successful.
   * 
   * - For other error codes, see [API return codes](https://www.alibabacloud.com/help/en/pnvs/developer-reference/api-return-code).
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The description of the status code.
   * 
   * @example
   * Success
   */
  message?: string;
  /**
   * @remarks
   * The returned result.
   */
  model?: CreateSchemeConfigResponseBodyModel;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * B95B36EC-8108-4479-D3AA-2BB27F9B155A
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * - **true**: The request is successful.
   * 
   * - **false**: The request fails.
   * 
   * @example
   * false
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      model: 'Model',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      model: CreateSchemeConfigResponseBodyModel,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.model && typeof (this.model as any).validate === 'function') {
      (this.model as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

