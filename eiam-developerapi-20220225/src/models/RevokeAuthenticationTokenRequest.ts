// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RevokeAuthenticationTokenRequest extends $dara.Model {
  /**
   * @remarks
   * The plaintext of the authentication token.
   * 
   * > You can pass either the plaintext of the authentication token or a derived short token of the authentication token.
   * 
   * This parameter is required.
   * 
   * @example
   * eyJhbGciOixxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  token?: string;
  /**
   * @remarks
   * The type hint of the authentication token.
   * 
   * >Notice: Currently, no value is required.
   * 
   * @example
   * access_token
   */
  tokenTypeHint?: string;
  static names(): { [key: string]: string } {
    return {
      token: 'token',
      tokenTypeHint: 'token_type_hint',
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

