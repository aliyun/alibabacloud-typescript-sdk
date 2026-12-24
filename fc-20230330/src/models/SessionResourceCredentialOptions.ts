// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ManagedIdentityOAuthOptions } from "./ManagedIdentityOauthOptions";
import { ManagedIdentityUserOAuthOptions } from "./ManagedIdentityUserOauthOptions";


export class SessionResourceCredentialOptions extends $dara.Model {
  /**
   * @remarks
   * Current effective, non-sensitive M2M OAuth options. An empty object means no additional options.
   * 
   * @example
   * {"example-m2m-provider":{"scopes":["read"],"customParameters":{"audience":"https://api.example.com"}}}
   */
  m2mOptions?: { [key: string]: ManagedIdentityOAuthOptions };
  /**
   * @remarks
   * Current effective, non-sensitive user-delegated OAuth options. An empty object means no additional options. User identity and tokens are never returned.
   * 
   * @example
   * {"example-user-provider":{"scopes":["openid","profile"],"customParameters":{"audience":"https://api.example.com"}}}
   */
  userFederationOptions?: { [key: string]: ManagedIdentityUserOAuthOptions };
  static names(): { [key: string]: string } {
    return {
      m2mOptions: 'm2mOptions',
      userFederationOptions: 'userFederationOptions',
    };
  }

  static types(): { [key: string]: any } {
    return {
      m2mOptions: { 'type': 'map', 'keyType': 'string', 'valueType': ManagedIdentityOAuthOptions },
      userFederationOptions: { 'type': 'map', 'keyType': 'string', 'valueType': ManagedIdentityUserOAuthOptions },
    };
  }

  validate() {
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

