// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSecurityGroupMappingResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code. The value is 200 for a successful call, or a numeric string corresponding to the error code for a failed call.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The return message. The value is successful for a successful call, or the error description for a failed call.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The request ID. It is generated and passed through by the POP gateway for troubleshooting.
   * 
   * @example
   * 01A20C92-85F8-8883-9741-74FFCEA51C9B
   */
  requestId?: string;
  /**
   * @remarks
   * The security group mapping ID.
   * 
   * @example
   * nm-000s6m4oayoga6446ago
   */
  securityGroupMappingId?: string;
  /**
   * @remarks
   * Indicates whether the call is successful. If the value is false, the gateway maps the response to an API error based on the Code and Message values.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      securityGroupMappingId: 'SecurityGroupMappingId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
      securityGroupMappingId: 'string',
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

