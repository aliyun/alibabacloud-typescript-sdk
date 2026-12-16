// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OAuth2RevocationEndpointRequest extends $dara.Model {
  /**
   * @remarks
   * The token to revoke, which can be an access token or a refresh token.  
   * If an access_token is provided, only the access token is revoked, and the refresh token can still be used to obtain a new access token.  
   * If a refresh_token is provided, both the access token and the corresponding refresh token are revoked.
   * 
   * @example
   * UJMiksSwuMJvwXrJLULMykSw6qZ6VqaxOkN4qd5cW1Q4HhsLxvUR5xVOIv1WB3br5LoP20lPa8xiYLSMbt8JqHACXdSdw7fNkhRTIHnadxWW5jfDg7BELUB0FcFfPiv0
   */
  token?: string;
  /**
   * @remarks
   * A hint about the type of token being revoked, which can be access_token or refresh_token, to help the authorization server identify the token type.
   * 
   * @example
   * refresh_token
   */
  tokenTypeHint?: string;
  static names(): { [key: string]: string } {
    return {
      token: 'Token',
      tokenTypeHint: 'TokenTypeHint',
    };
  }

  static types(): { [key: string]: any } {
    return {
      token: 'string',
      tokenTypeHint: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

