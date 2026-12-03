// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateProtectionGroupResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code. The value is 200 if the call succeeds. If the call fails, the value is the numeric string of the error code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The return message. The value is successful if the call succeeds. If the call fails, the value is the error description.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The ID of the protection group.
   * 
   * @example
   * pg-000dr7p9vj91vrpprv19
   */
  protectionGroupId?: string;
  /**
   * @remarks
   * The request ID. The ID is generated and forwarded by the POP gateway for troubleshooting.
   * 
   * @example
   * 01A20C92-85F8-8883-9741-74FFCEA51C9B
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call was successful. If the value is false, the gateway maps the Code and Message fields to an API error.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      protectionGroupId: 'ProtectionGroupId',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      protectionGroupId: 'string',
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

