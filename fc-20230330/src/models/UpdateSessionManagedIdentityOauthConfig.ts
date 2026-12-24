// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ManagedIdentityOAuthAuthorizationContext } from "./ManagedIdentityOauthAuthorizationContext";
import { ManagedIdentityOAuthOptions } from "./ManagedIdentityOauthOptions";
import { ManagedIdentityUserOAuthOptions } from "./ManagedIdentityUserOauthOptions";


export class UpdateSessionManagedIdentityOAuthConfig extends $dara.Model {
  /**
   * @remarks
   * The optional request-only authorization context for user-delegated OAuth with session binding enabled. Omit or pass null when not supplied. An empty object is invalid. It is never inherited, persisted, or returned by read APIs. It does not change identity or provider options. If user authorization is required for affected credentials, the entire update fails without changing the current configuration and returns all required authorization URLs. Complete authorization before retrying.
   * 
   * @example
   * {"callbackUrl":"https://customer.example.com/oauth/callback","state":"example-state-7c318db61db44ea1"}
   */
  authorizationContext?: ManagedIdentityOAuthAuthorizationContext;
  /**
   * @remarks
   * The per-provider M2M (2LO) OAuth options keyed by resource credential provider name. Omission retains the current table. A supplied object replaces the entire table, and an empty object clears it. Providers need not be referenced by the current rules.
   * 
   * @example
   * {"example-m2m-provider":{"scopes":["read"],"customParameters":{"audience":"https://api.example.com"}}}
   */
  m2mOptions?: { [key: string]: ManagedIdentityOAuthOptions };
  /**
   * @remarks
   * The per-provider user-delegated (USER_FEDERATION / 3LO) OAuth options keyed by resource credential provider name. Omission retains the current table. A supplied object replaces the entire table, and an empty object clears it. Providers need not be referenced by the current rules.
   * 
   * @example
   * {"example-user-provider":{"scopes":["openid","profile"],"customParameters":{"audience":"https://api.example.com"}}}
   */
  userFederationOptions?: { [key: string]: ManagedIdentityUserOAuthOptions };
  /**
   * @remarks
   * A non-empty, case-sensitive user ID supplied by the authenticated customer backend. Mutually exclusive with userToken. Replaces the current user identity and clears any previous JWT. Omission retains the current identity. Never returned by Session read APIs.
   * 
   * @example
   * user-12345
   */
  userId?: string;
  /**
   * @remarks
   * The new non-empty user JWT without a Bearer prefix. It is mutually exclusive with userId. It replaces the current user identity and clears any previous userId. Omission retains the current identity. It is never returned by session read APIs. The example shows JWT format only. Use a valid JWT from the configured identity provider.
   * 
   * @example
   * eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyLTEyMzQ1In0.ZXhhbXBsZS1zaWduYXR1cmU
   */
  userToken?: string;
  static names(): { [key: string]: string } {
    return {
      authorizationContext: 'authorizationContext',
      m2mOptions: 'm2mOptions',
      userFederationOptions: 'userFederationOptions',
      userId: 'userId',
      userToken: 'userToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authorizationContext: ManagedIdentityOAuthAuthorizationContext,
      m2mOptions: { 'type': 'map', 'keyType': 'string', 'valueType': ManagedIdentityOAuthOptions },
      userFederationOptions: { 'type': 'map', 'keyType': 'string', 'valueType': ManagedIdentityUserOAuthOptions },
      userId: 'string',
      userToken: 'string',
    };
  }

  validate() {
    if(this.authorizationContext && typeof (this.authorizationContext as any).validate === 'function') {
      (this.authorizationContext as any).validate();
    }
    if(this.m2mOptions) {
      $dara.Model.validateMap(this.m2mOptions);
    }
    if(this.userFederationOptions) {
      $dara.Model.validateMap(this.userFederationOptions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

