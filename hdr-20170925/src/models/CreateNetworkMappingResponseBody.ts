// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateNetworkMappingResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code. The value is 200 if the call is successful, or a numeric string representing the error code if the call fails.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The return message. The value is successful if the call is successful, or the error description if the call fails.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The ID of the network mapping.
   * 
   * @example
   * nm-000lzfxh3rh93zxxz39h
   */
  networkMappingId?: string;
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
   * Indicates whether the call was successful. If the value is false, the gateway maps the response to an API error based on the Code and Message values.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      networkMappingId: 'NetworkMappingId',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      networkMappingId: 'string',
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

