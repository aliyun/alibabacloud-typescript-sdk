// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateOIDCProviderRequest extends $dara.Model {
  /**
   * @remarks
   * The client IDs. The IDs are provided by the external IdP. Separate multiple client IDs with commas (,).
   * 
   * Format: A client ID can contain letters, digits, and special characters such as periods (.), hyphens (-), underscores (_), colons (:), and forward slashes (/). It cannot start with a special character.
   * 
   * Length: A single client ID can be up to 128 characters in length.
   * 
   * @example
   * 498469743454717****
   */
  clientIds?: string;
  /**
   * @remarks
   * The custom claims that are used as conditions for the Resource Access Management (RAM) access policy during subsequent role assumption. The value is a JSON array. Each element contains the Name (claim name) and Format (claim format) fields. You can specify up to 10 claims, and the claim names must be unique.
   * 
   * Claim name: The name can contain letters, digits, and special characters such as periods (.), underscores (_), and hyphens (-). The name can be up to 128 characters in length. The following reserved names are not supported: iss, aud, sub, exp, iat, nbf, and nonce.
   * 
   * Claim format: Valid values: string and array.
   * 
   * @example
   * [{"Name":"groups","Format":"array"},{"Name":"department","Format":"string"}]
   */
  customConditionClaims?: string;
  /**
   * @remarks
   * The description of the OIDC IdP.
   * 
   * Length: The description can be up to 256 characters in length.
   * 
   * @example
   * This is an OIDC Provider.
   */
  description?: string;
  /**
   * @remarks
   * The verification fingerprints of the HTTPS CA certificate. The fingerprints are provided by the external IdP. Separate multiple fingerprints with commas (,).
   * 
   * 
   * Format: A fingerprint can contain only letters and digits.
   * 
   * Length: A single fingerprint can be up to 128 characters in length.
   * 
   * @example
   * 902ef2deeb3c5b13ea4c3d5193629309e231****
   */
  fingerprints?: string;
  /**
   * @remarks
   * The earliest allowed issuance time for the external IdP to issue an ID token. If the difference between the current time and the `iat` field in the ID token exceeds this value, the request is rejected.
   * Unit: hours. Valid values: 1 to 168.
   * 
   * @example
   * 6
   */
  issuanceLimitTime?: number;
  /**
   * @remarks
   * The issuer URL. The URL is provided by the external IdP and must be unique within the same Alibaba Cloud account.
   * 
   * Format: The URL must start with `https` and conform to the standard URL format. It cannot contain query parameters (identified by `?`), fragments (identified by `#`), or logon information (identified by `@`).
   * 
   * Length: The URL can be up to 255 characters in length.
   * 
   * @example
   * https://xxxxxx.example.com
   */
  issuerUrl?: string;
  /**
   * @remarks
   * The name of the OIDC IdP.
   * 
   * Format: The name can contain letters, digits, and special characters such as periods (.), hyphens (-), and underscores (_). It cannot start or end with a special character.
   * 
   * Length: The name can be up to 128 characters in length.
   * 
   * @example
   * TestOIDCProvider
   */
  OIDCProviderName?: string;
  static names(): { [key: string]: string } {
    return {
      clientIds: 'ClientIds',
      customConditionClaims: 'CustomConditionClaims',
      description: 'Description',
      fingerprints: 'Fingerprints',
      issuanceLimitTime: 'IssuanceLimitTime',
      issuerUrl: 'IssuerUrl',
      OIDCProviderName: 'OIDCProviderName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientIds: 'string',
      customConditionClaims: 'string',
      description: 'string',
      fingerprints: 'string',
      issuanceLimitTime: 'number',
      issuerUrl: 'string',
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

