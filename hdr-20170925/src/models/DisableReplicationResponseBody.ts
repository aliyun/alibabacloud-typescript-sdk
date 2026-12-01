// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DisableReplicationResponseBody extends $dara.Model {
  /**
   * @remarks
   * Interface status or POP error code. Value descriptions are as follows: 2xx: Success. 3xx: Redirection. 4xx: Request error. 5xx: Server error.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * Error message.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * B7F69F73-51C4-5D3F-B2BE-E1BD99022C15
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the operation succeeded.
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

