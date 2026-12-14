// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ValidateAuthenticationTokenRequest extends $dara.Model {
  /**
   * @remarks
   * The raw authentication token.
   * 
   * > You can pass either the raw authentication token or a derived short token.
   * 
   * This parameter is required.
   * 
   * @example
   * eyJhbGciOixxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  token?: string;
  /**
   * @remarks
   * The authentication token type hint.
   * 
   * >Notice: Currently, no value is required.</notice>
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

