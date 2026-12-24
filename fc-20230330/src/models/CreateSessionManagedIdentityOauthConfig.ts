// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ManagedIdentityOAuthAuthorizationContext } from "./ManagedIdentityOauthAuthorizationContext";
import { ManagedIdentityOAuthOptions } from "./ManagedIdentityOauthOptions";
import { ManagedIdentityUserOAuthOptions } from "./ManagedIdentityUserOauthOptions";


export class CreateSessionManagedIdentityOAuthConfig extends $dara.Model {
  /**
   * @remarks
   * The optional request-only authorization context for user-delegated OAuth with session binding enabled. Omit or pass null when not supplied. An empty object is invalid. It is not persisted or returned by read APIs. If user authorization is required, creation fails without creating a session and returns all required authorization URLs. Complete authorization before retrying.
   * 
   * @example
   * {"callbackUrl":"https://customer.example.com/oauth/callback","state":"example-state-7c318db61db44ea1"}
   */
  authorizationContext?: ManagedIdentityOAuthAuthorizationContext;
  /**
   * @remarks
   * Per-provider M2M (2LO) OAuth options keyed by resource credential provider name. Each entry configures the scopes and customParameters passed to the provider.
   * 
   * @example
   * {"example-m2m-provider":{"scopes":["read"],"customParameters":{"audience":"https://api.example.com"}}}
   */
  m2mOptions?: { [key: string]: ManagedIdentityOAuthOptions };
  /**
   * @remarks
   * Per-provider user-delegated (USER_FEDERATION / 3LO) OAuth options keyed by resource credential provider name. Each entry configures the scopes and customParameters passed to the provider.
   * 
   * @example
   * {"example-user-provider":{"scopes":["openid","profile"],"customParameters":{"audience":"https://api.example.com"}}}
   */
  userFederationOptions?: { [key: string]: ManagedIdentityUserOAuthOptions };
  /**
   * @remarks
   * The authenticated customer backend\"s stable, case-sensitive user ID. Mutually exclusive with userToken. Never returned by Session read APIs.
   * 
   * @example
   * user-12345
   */
  userId?: string;
  /**
   * @remarks
   * The user JWT without a Bearer prefix. It is mutually exclusive with userId. It is never returned by session read APIs. The example shows the JWT format only. Use a valid JWT from the configured identity provider.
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

