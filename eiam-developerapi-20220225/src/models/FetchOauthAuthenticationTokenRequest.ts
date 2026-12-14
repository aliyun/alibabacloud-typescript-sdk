// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class FetchOAuthAuthenticationTokenRequest extends $dara.Model {
  /**
   * @remarks
   * The credential provider identifier.
   * 
   * This parameter is required.
   * 
   * @example
   * test_example_identifier
   */
  credentialProviderIdentifier?: string;
  /**
   * @remarks
   * The custom key-value pairs that are appended to the OAuth authorization URL to pass additional parameters supported by the OAuth provider.
   * 
   * @example
   * {"access_type":"offline","prompt":"consent"}
   */
  customParameters?: { [key: string]: string };
  /**
   * @remarks
   * Specifies whether to ignore existing valid tokens and force re-authorization. Default value: false.
   * 
   * @example
   * false
   */
  forceAuthentication?: boolean;
  /**
   * @remarks
   * The scope of the OAuth protocol.
   * 
   * > If you do not specify this parameter, the scope of the issued OAuth access token is the scope configured for the corresponding credential provider.
   * 
   * >Notice: Multiple scope values are separated by spaces.
   * 
   * @example
   * example:test_01 example:test_02
   */
  scope?: string;
  static names(): { [key: string]: string } {
    return {
      credentialProviderIdentifier: 'credentialProviderIdentifier',
      customParameters: 'customParameters',
      forceAuthentication: 'forceAuthentication',
      scope: 'scope',
    };
  }

  static types(): { [key: string]: any } {
    return {
      credentialProviderIdentifier: 'string',
      customParameters: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      forceAuthentication: 'boolean',
      scope: 'string',
    };
  }

  validate() {
    if(this.customParameters) {
      $dara.Model.validateMap(this.customParameters);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

