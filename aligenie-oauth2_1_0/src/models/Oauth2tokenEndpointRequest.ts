// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OAuth2TokenEndpointRequest extends $dara.Model {
  /**
   * @remarks
   * Authorization code. It is required when exchanging an authorization code for an access token.
   * 
   * @example
   * rf3mi4JOU-xRIX2zEuRLHi-U9mPnvISeSphbwiBHJ5mEKZtG-xJsbBWrq8RmhQEPRYh0JOd3DaS_VZ90soD_YrsT4OBtgD06DmdIKL2_5KFfI6p_SjXX2-UMJuGfXDkB
   */
  code?: string;
  /**
   * @remarks
   * Grant type, required.  
   * authorization_code: Use an authorization code to obtain an access token.  
   * refresh_token: Refresh an access token.
   * 
   * @example
   * authorization_code
   */
  grantType?: string;
  /**
   * @remarks
   * Redirection URI. This value must exactly match the parameter value you provided in the initial authorization request. Required when exchanging an authorization code for an access token.
   * 
   * @example
   * https://xxx.xxx.com/xxx
   */
  redirectUri?: string;
  /**
   * @remarks
   * Refresh token, required when refreshing an access token.
   * 
   * @example
   * zsEcmaUeb8-NZW4IIUDD7qdgBNflrj6fH8BXJYbW9iXihZTgvbcr1_utC9p5HJLn_lXVwhfivBTgUQZBCGvGl5lxqaxFhmFtt-OrBduFQKL9x8p2lpEMKlxuKHZZZJ3A
   */
  refreshToken?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      grantType: 'GrantType',
      redirectUri: 'RedirectUri',
      refreshToken: 'RefreshToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      grantType: 'string',
      redirectUri: 'string',
      refreshToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

