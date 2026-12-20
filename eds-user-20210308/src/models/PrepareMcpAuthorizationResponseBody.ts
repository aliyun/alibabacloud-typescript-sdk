// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PrepareMcpAuthorizationResponseBody extends $dara.Model {
  /**
   * @remarks
   * The issued delegated access credential.
   * 
   * @example
   * at-2i8qxpv6t1a03****
   */
  accessToken?: string;
  /**
   * @remarks
   * The expiration time of the token, which is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1798732800000
   */
  expiresAt?: number;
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
      accessToken: 'AccessToken',
      expiresAt: 'ExpiresAt',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessToken: 'string',
      expiresAt: 'number',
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

