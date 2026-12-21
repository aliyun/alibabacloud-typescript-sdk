// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetP2PTokenResponseBody extends $dara.Model {
  /**
   * @remarks
   * The short-lived P2P credential, which is valid for 10 minutes.
   * 
   * @example
   * 0123456789abcdef0123456789abcdef
   */
  p2PToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1CBAFFAB-B697-4049-A9B1-67E1FC5F****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      p2PToken: 'P2PToken',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      p2PToken: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

