// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ReversedRegisterServerResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * F30C5967-3CBC-5E3A-8ADC-EAF9EEF200D9
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the reverse-registered server.
   * 
   * @example
   * sr-000fzufp79icz33l4pak
   */
  serverId?: string;
  /**
   * @remarks
   * Indicates whether the API call was successful.
   * 
   * @example
   * True
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      serverId: 'ServerId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
      serverId: 'string',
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

