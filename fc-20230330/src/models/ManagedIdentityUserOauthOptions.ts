// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ManagedIdentityUserOAuthOptions extends $dara.Model {
  /**
   * @remarks
   * Additional non-sensitive parameters passed to the OAuth provider, keyed by parameter name. Supported names and value types are defined by the provider.
   * 
   * @example
   * {"audience":"https://api.example.com"}
   */
  customParameters?: { [key: string]: any };
  /**
   * @remarks
   * OAuth scopes requested from this provider. Scope names and supported combinations are defined by the provider.
   * 
   * @example
   * ["openid","profile"]
   */
  scopes?: string[];
  static names(): { [key: string]: string } {
    return {
      customParameters: 'customParameters',
      scopes: 'scopes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customParameters: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      scopes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(this.customParameters) {
      $dara.Model.validateMap(this.customParameters);
    }
    if(Array.isArray(this.scopes)) {
      $dara.Model.validateArray(this.scopes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

