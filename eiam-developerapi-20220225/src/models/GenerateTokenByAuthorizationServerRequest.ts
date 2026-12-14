// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GenerateTokenByAuthorizationServerRequest extends $dara.Model {
  /**
   * @remarks
   * The application federated credential name.
   * 
   * @example
   * testxxxxx
   */
  applicationFederatedCredentialName?: string;
  /**
   * @remarks
   * The client assertion.
   * 
   * @example
   * eyJraWQiOiJLRVlLZ0Iyxxxxx
   */
  clientAssertion?: string;
  /**
   * @remarks
   * The client assertion type.
   * 
   * @example
   * urn:ietf:params:oauth:client-assertion-type:jwt-bearer
   */
  clientAssertionType?: string;
  /**
   * @remarks
   * The client ID.
   * 
   * @example
   * app_mkv7rgt4d7i4u7zqtzev2mxxxx
   */
  clientId?: string;
  /**
   * @remarks
   * The client secret.
   * 
   * @example
   * CSEHDcHcrUKHw1CuxkJEHPveWRxxxxx
   */
  clientSecret?: string;
  /**
   * @remarks
   * The client certificate.
   * 
   * @example
   * testxxxxx
   */
  clientX509?: string;
  /**
   * @remarks
   * The list of intermediate certificates.
   * 
   * @example
   * testxxxxx
   */
  clientX509Chain?: string;
  /**
   * @remarks
   * The authorization code. Required when grant_type is set to authorization_code for the authorization code grant type.
   * 
   * @example
   * CO541xY59EsKniV2wvWDXZ4jiKxxxxx
   */
  code?: string;
  /**
   * @remarks
   * The code verifier.
   * 
   * @example
   * dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk
   */
  codeVerifier?: string;
  /**
   * @remarks
   * The device code. Required when grant_type is set to urn:ietf:params:oauth:grant-type:device_code for the device authorization grant type.
   * 
   * @example
   * DCxxxxxx
   */
  deviceCode?: string;
  /**
   * @remarks
   * The grant type.
   * 
   * This parameter is required.
   * 
   * @example
   * authorization_code
   */
  grantType?: string;
  /**
   * @remarks
   * The user password.
   * 
   * @example
   * testxxxxx
   */
  password?: string;
  /**
   * @remarks
   * The redirect URI. Required when grant_type is set to authorization_code for the authorization code grant type. The value must be identical to the redirect URI used in the authorization code request.
   * 
   * @example
   * https://example.com/xxxxx
   */
  redirectUri?: string;
  /**
   * @remarks
   * The refresh token.
   * 
   * @example
   * RTxxxxx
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
   * The username.
   * 
   * @example
   * userxxxxx
   */
  username?: string;
  static names(): { [key: string]: string } {
    return {
      applicationFederatedCredentialName: 'application_federated_credential_name',
      clientAssertion: 'client_assertion',
      clientAssertionType: 'client_assertion_type',
      clientId: 'client_id',
      clientSecret: 'client_secret',
      clientX509: 'client_x509',
      clientX509Chain: 'client_x509_chain',
      code: 'code',
      codeVerifier: 'code_verifier',
      deviceCode: 'device_code',
      grantType: 'grant_type',
      password: 'password',
      redirectUri: 'redirect_uri',
      refreshToken: 'refresh_token',
      scope: 'scope',
      username: 'username',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applicationFederatedCredentialName: 'string',
      clientAssertion: 'string',
      clientAssertionType: 'string',
      clientId: 'string',
      clientSecret: 'string',
      clientX509: 'string',
      clientX509Chain: 'string',
      code: 'string',
      codeVerifier: 'string',
      deviceCode: 'string',
      grantType: 'string',
      password: 'string',
      redirectUri: 'string',
      refreshToken: 'string',
      scope: 'string',
      username: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

