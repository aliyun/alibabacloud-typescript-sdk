// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeLangfuseSSOSettingsResponseBodyDataSsoConfigs extends $dara.Model {
  /**
   * @remarks
   * Indicates whether accounts registered with the same email address through different methods can be merged into a single account.
   * 
   * @example
   * true
   */
  authAllowAccountLinking?: string;
  /**
   * @remarks
   * The authentication check parameter of the SSO configuration. Valid values: pkce, state, nonce, and none. Separate multiple values with commas (,).
   * 
   * @example
   * pkce,state
   */
  authChecks?: string;
  /**
   * @remarks
   * The email address domains that require SSO logon. Separate multiple domains with commas (,).
   * 
   * @example
   * company1.com,company2.com
   */
  authDomainsWithSSOEnforcement?: string;
  /**
   * @remarks
   * The SSO authentication type. Valid values:
   * - **OIDC**
   * - **OAUTH**
   * 
   * @example
   * OIDC
   */
  authType?: string;
  /**
   * @remarks
   * The Auth URL parameter of the SSO configuration.
   * 
   * @example
   * https://0pmkjn****.com/authorize
   */
  authUrl?: string;
  /**
   * @remarks
   * The client authentication method parameter of the SSO configuration. Valid values: client_secret_basic and client_secret_post.
   * 
   * @example
   * client_secret_basic
   */
  clientAuthMethod?: string;
  /**
   * @remarks
   * The Client ID parameter of the SSO configuration.
   * 
   * @example
   * 24cf6d23*****
   */
  clientID?: string;
  /**
   * @remarks
   * The parameter in the response from the SSO endpoint used to retrieve the user\"s email address.
   * 
   * @example
   * email
   */
  emailClaim?: string;
  /**
   * @remarks
   * Indicates whether logon through this SSO configuration is enabled.
   * 
   * @example
   * true
   */
  enableSSOAuth?: string;
  /**
   * @remarks
   * Indicates whether the ID token is used. This parameter must be set to true for OIDC SSO logon.
   * 
   * @example
   * true
   */
  idToken?: string;
  /**
   * @remarks
   * The Issuer URL parameter of the SSO configuration.
   * 
   * @example
   * https://0pmkjn****.com
   */
  issuer?: string;
  /**
   * @remarks
   * The parameter in the response from the SSO endpoint used to retrieve the username.
   * 
   * @example
   * name
   */
  nameClaim?: string;
  /**
   * @remarks
   * The scope parameter of the SSO configuration. Separate multiple values with spaces.
   * 
   * @example
   * openid email profile
   */
  scope?: string;
  /**
   * @remarks
   * The ID of the SSO configuration.
   * 
   * @example
   * sso_id
   */
  ssoConfigId?: string;
  /**
   * @remarks
   * The name of the SSO configuration. This name is displayed on the Langfuse UI logon page.
   * 
   * @example
   * SSO_Config_name
   */
  ssoConfigName?: string;
  /**
   * @remarks
   * The parameter in the response from the SSO endpoint used to retrieve the unique ID of the user.
   * 
   * @example
   * sub
   */
  subClaim?: string;
  /**
   * @remarks
   * The Token URL parameter of the SSO configuration.
   * 
   * @example
   * https://0pmkjn****.com/token
   */
  tokenUrl?: string;
  /**
   * @remarks
   * The User Info URL parameter of the SSO configuration.
   * 
   * @example
   * https://0pmkjn****.com/userinfo
   */
  userInfoUrl?: string;
  static names(): { [key: string]: string } {
    return {
      authAllowAccountLinking: 'AuthAllowAccountLinking',
      authChecks: 'AuthChecks',
      authDomainsWithSSOEnforcement: 'AuthDomainsWithSSOEnforcement',
      authType: 'AuthType',
      authUrl: 'AuthUrl',
      clientAuthMethod: 'ClientAuthMethod',
      clientID: 'ClientID',
      emailClaim: 'EmailClaim',
      enableSSOAuth: 'EnableSSOAuth',
      idToken: 'IdToken',
      issuer: 'Issuer',
      nameClaim: 'NameClaim',
      scope: 'Scope',
      ssoConfigId: 'SsoConfigId',
      ssoConfigName: 'SsoConfigName',
      subClaim: 'SubClaim',
      tokenUrl: 'TokenUrl',
      userInfoUrl: 'UserInfoUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authAllowAccountLinking: 'string',
      authChecks: 'string',
      authDomainsWithSSOEnforcement: 'string',
      authType: 'string',
      authUrl: 'string',
      clientAuthMethod: 'string',
      clientID: 'string',
      emailClaim: 'string',
      enableSSOAuth: 'string',
      idToken: 'string',
      issuer: 'string',
      nameClaim: 'string',
      scope: 'string',
      ssoConfigId: 'string',
      ssoConfigName: 'string',
      subClaim: 'string',
      tokenUrl: 'string',
      userInfoUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeLangfuseSSOSettingsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of SSO configurations.
   */
  ssoConfigs?: DescribeLangfuseSSOSettingsResponseBodyDataSsoConfigs[];
  static names(): { [key: string]: string } {
    return {
      ssoConfigs: 'SsoConfigs',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ssoConfigs: { 'type': 'array', 'itemType': DescribeLangfuseSSOSettingsResponseBodyDataSsoConfigs },
    };
  }

  validate() {
    if(Array.isArray(this.ssoConfigs)) {
      $dara.Model.validateArray(this.ssoConfigs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeLangfuseSSOSettingsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   */
  data?: DescribeLangfuseSSOSettingsResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * F5178C10-1407-4987-9133-DE4DC9119F75
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: DescribeLangfuseSSOSettingsResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

