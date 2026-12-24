// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class ThirdAppOidcSsoConfigEndpoints extends $dara.Model {
  /**
   * @remarks
   * The authorization endpoint.
   * 
   * @example
   * https://eds-local.wuying.aliyuncs.com/login
   */
  authorizationEndpoint?: string;
  /**
   * @remarks
   * The discovery endpoint.
   * 
   * @example
   * https://example.com/app/app-example/oidc/.well-known/openid-configuration
   */
  discoveryEndpoint?: string;
  /**
   * @remarks
   * The guest authorization endpoint.
   * 
   * @example
   * https://eds-local.wuying.aliyuncs.com/authorize_native
   */
  guestAuthorizationEndpoint?: string;
  /**
   * @remarks
   * Issuer
   * 
   * @example
   * https://example.com/app/login/app-example/oidc
   */
  issuer?: string;
  /**
   * @remarks
   * The signature public key endpoint.
   * 
   * @example
   * https://example.com/app/login/app-example/oidc/jwks
   */
  jwksEndpoint?: string;
  /**
   * @remarks
   * The logout endpoint.
   * 
   * @example
   * https://example.com/app/login/app-example/oidc/logout
   */
  logoutEndpoint?: string;
  /**
   * @remarks
   * The revocation endpoint.
   * 
   * @example
   * https://example.com/app/login/app-example/oidc/revoke
   */
  revokeEndpoint?: string;
  /**
   * @remarks
   * The token endpoint.
   * 
   * @example
   * https://example.com/app/login/app-example/oidc/token
   */
  tokenEndpoint?: string;
  /**
   * @remarks
   * The user information endpoint.
   * 
   * @example
   * https://example.com/app/login/app-example/oidc/userinfo
   */
  userinfoEndpoint?: string;
  static names(): { [key: string]: string } {
    return {
      authorizationEndpoint: 'AuthorizationEndpoint',
      discoveryEndpoint: 'DiscoveryEndpoint',
      guestAuthorizationEndpoint: 'GuestAuthorizationEndpoint',
      issuer: 'Issuer',
      jwksEndpoint: 'JwksEndpoint',
      logoutEndpoint: 'LogoutEndpoint',
      revokeEndpoint: 'RevokeEndpoint',
      tokenEndpoint: 'TokenEndpoint',
      userinfoEndpoint: 'UserinfoEndpoint',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authorizationEndpoint: 'string',
      discoveryEndpoint: 'string',
      guestAuthorizationEndpoint: 'string',
      issuer: 'string',
      jwksEndpoint: 'string',
      logoutEndpoint: 'string',
      revokeEndpoint: 'string',
      tokenEndpoint: 'string',
      userinfoEndpoint: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ThirdAppOidcSsoConfig extends $dara.Model {
  /**
   * @remarks
   * 1
   * 
   * @example
   * 1200
   */
  accessTokenEffectiveTime?: number;
  /**
   * @remarks
   * 1
   * 
   * @example
   * 300
   */
  codeEffectiveTime?: number;
  /**
   * @remarks
   * Specifies whether authorization logon is enabled.
   */
  enableAuthLogin?: boolean;
  /**
   * @remarks
   * The domain name.
   */
  endpoints?: ThirdAppOidcSsoConfigEndpoints;
  /**
   * @remarks
   * The authorization.
   */
  grantScopes?: string[];
  /**
   * @remarks
   * The type.
   */
  grantTypes?: string[];
  /**
   * @remarks
   * The signature type.
   * 
   * @example
   * RSA-SHA256
   */
  idTokenAlgorithmType?: string;
  /**
   * @remarks
   * 1
   * 
   * @example
   * 300
   */
  idTokenEffectiveTime?: number;
  /**
   * @remarks
   * The URI whitelist.
   */
  redirectUris?: string[];
  /**
   * @remarks
   * 1
   * 
   * @example
   * 86400
   */
  refreshTokenEffective?: number;
  static names(): { [key: string]: string } {
    return {
      accessTokenEffectiveTime: 'AccessTokenEffectiveTime',
      codeEffectiveTime: 'CodeEffectiveTime',
      enableAuthLogin: 'EnableAuthLogin',
      endpoints: 'Endpoints',
      grantScopes: 'GrantScopes',
      grantTypes: 'GrantTypes',
      idTokenAlgorithmType: 'IdTokenAlgorithmType',
      idTokenEffectiveTime: 'IdTokenEffectiveTime',
      redirectUris: 'RedirectUris',
      refreshTokenEffective: 'RefreshTokenEffective',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessTokenEffectiveTime: 'number',
      codeEffectiveTime: 'number',
      enableAuthLogin: 'boolean',
      endpoints: ThirdAppOidcSsoConfigEndpoints,
      grantScopes: { 'type': 'array', 'itemType': 'string' },
      grantTypes: { 'type': 'array', 'itemType': 'string' },
      idTokenAlgorithmType: 'string',
      idTokenEffectiveTime: 'number',
      redirectUris: { 'type': 'array', 'itemType': 'string' },
      refreshTokenEffective: 'number',
    };
  }

  validate() {
    if(this.endpoints && typeof (this.endpoints as any).validate === 'function') {
      (this.endpoints as any).validate();
    }
    if(Array.isArray(this.grantScopes)) {
      $dara.Model.validateArray(this.grantScopes);
    }
    if(Array.isArray(this.grantTypes)) {
      $dara.Model.validateArray(this.grantTypes);
    }
    if(Array.isArray(this.redirectUris)) {
      $dara.Model.validateArray(this.redirectUris);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ThirdAppSecrets extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the secret is enabled.
   */
  enable?: boolean;
  /**
   * @remarks
   * The ciphertext.
   * 
   * @example
   * A1b2C3d4E5f6G7****j0K1l2M3n4O5p6
   */
  secret?: string;
  static names(): { [key: string]: string } {
    return {
      enable: 'Enable',
      secret: 'Secret',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enable: 'boolean',
      secret: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ThirdApp extends $dara.Model {
  /**
   * @remarks
   * The application ID.
   * 
   * @example
   * app-example
   */
  appKey?: string;
  /**
   * @remarks
   * The application name.
   * 
   * @example
   * Sample business application
   */
  name?: string;
  /**
   * @remarks
   * The OIDC configuration.
   */
  oidcSsoConfig?: ThirdAppOidcSsoConfig;
  /**
   * @remarks
   * The secrets.
   */
  secrets?: ThirdAppSecrets[];
  static names(): { [key: string]: string } {
    return {
      appKey: 'AppKey',
      name: 'Name',
      oidcSsoConfig: 'OidcSsoConfig',
      secrets: 'Secrets',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appKey: 'string',
      name: 'string',
      oidcSsoConfig: ThirdAppOidcSsoConfig,
      secrets: { 'type': 'array', 'itemType': ThirdAppSecrets },
    };
  }

  validate() {
    if(this.oidcSsoConfig && typeof (this.oidcSsoConfig as any).validate === 'function') {
      (this.oidcSsoConfig as any).validate();
    }
    if(Array.isArray(this.secrets)) {
      $dara.Model.validateArray(this.secrets);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

