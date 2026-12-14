// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GenerateTokenByAuthorizationServerResponseBody extends $dara.Model {
  /**
   * @remarks
   * The access token.
   * 
   * @example
   * eyJraWQiOiJLRVlLZ0Iyxxxxx
   */
  accessToken?: string;
  /**
   * @remarks
   * The expiration time of the access token. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1653288641
   */
  expiresAt?: number;
  /**
   * @remarks
   * The validity period of the access token, in seconds.
   * 
   * @example
   * 1200
   */
  expiresIn?: number;
  /**
   * @remarks
   * The ID token.
   * 
   * @example
   * eyJraWQiOiJLRVlLZ0Iyxxxxx
   */
  idToken?: string;
  /**
   * @remarks
   * The refresh token.
   * 
   * @example
   * ATxxxxx
   */
  refreshToken?: string;
  /**
   * @remarks
   * The scope.
   * 
   * @example
   * openid
   */
  scope?: string;
  /**
   * @remarks
   * The token type.
   * 
   * @example
   * Bearer
   */
  tokenType?: string;
  static names(): { [key: string]: string } {
    return {
      accessToken: 'access_token',
      expiresAt: 'expires_at',
      expiresIn: 'expires_in',
      idToken: 'id_token',
      refreshToken: 'refresh_token',
      scope: 'scope',
      tokenType: 'token_type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessToken: 'string',
      expiresAt: 'number',
      expiresIn: 'number',
      idToken: 'string',
      refreshToken: 'string',
      scope: 'string',
      tokenType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

