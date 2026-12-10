// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateOIDCProviderRequest extends $dara.Model {
  /**
   * @remarks
   * The client IDs. Separate multiple client IDs with commas (,).
   * 
   * Format: The client ID can contain letters, digits, and the following special characters: `.-_:/`. It cannot start with a special character.
   * 
   * Length: A single client ID can be up to 128 characters in length.
   * 
   * > If you specify this parameter, all existing client IDs of the OIDC IdP are replaced. To add or delete a single client ID, use AddClientIdToOIDCProvider or RemoveClientIdFromOIDCProvider. For more information, see [AddClientIdToOIDCProvider](https://help.aliyun.com/document_detail/332057.html) or [RemoveClientIdFromOIDCProvider](https://help.aliyun.com/document_detail/332058.html).
   * 
   * @example
   * 498469743454717****
   */
  clientIds?: string;
  /**
   * @remarks
   * The custom claims used as conditions for the RAM access policy during subsequent role assumption. The value is a JSON array. Each element contains the Name (claim name) and Format (claim format) fields. Valid values for Format: string and array. You can specify up to 10 claims, and the claim names must be unique.
   * 
   * Claim name: The name can contain letters, digits, and the special characters `.`, `_`, and `-`. The name can be up to 128 characters in length. The following reserved names are not supported: iss, aud, sub, exp, iat, nbf, and nonce.
   * 
   * Claim format: Valid values are string and array.
   * 
   * @example
   * [{"Name":"groups","Format":"array"},{"Name":"department","Format":"string"}]
   */
  customConditionClaims?: string;
  /**
   * @remarks
   * The earliest allowed issuance time for ID tokens issued by the external IdP. If the time elapsed since the value of the `iat` field in the ID token exceeds this value, the request is rejected.
   * Unit: hours. Valid values: 1 to 168.
   * 
   * @example
   * 6
   */
  issuanceLimitTime?: number;
  /**
   * @remarks
   * The description of the OIDC IdP.
   * 
   * Length: The description can be up to 256 characters in length.
   * 
   * @example
   * This is a new OIDC Provider.
   */
  newDescription?: string;
  /**
   * @remarks
   * The name of the OIDC IdP.
   * 
   * @example
   * TestOIDCProvider
   */
  OIDCProviderName?: string;
  static names(): { [key: string]: string } {
    return {
      clientIds: 'ClientIds',
      customConditionClaims: 'CustomConditionClaims',
      issuanceLimitTime: 'IssuanceLimitTime',
      newDescription: 'NewDescription',
      OIDCProviderName: 'OIDCProviderName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientIds: 'string',
      customConditionClaims: 'string',
      issuanceLimitTime: 'number',
      newDescription: 'string',
      OIDCProviderName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

