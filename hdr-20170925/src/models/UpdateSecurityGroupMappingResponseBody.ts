// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSecurityGroupMappingResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code. The value is 200 for a successful call, or a numeric string that corresponds to the error code for a failed call.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The return message. The value is successful for a successful call, or an error description for a failed call.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The ID of the request. The ID is generated and passed through by the POP gateway for troubleshooting.
   * 
   * @example
   * 01A20C92-85F8-8883-9741-74FFCEA51C9B
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call was successful. If the value is false, the gateway maps the response to an API error based on the Code and Message parameters.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

