import * as $dara from '@darabonba/typescript';
export declare class AddFingerprintToOIDCProviderResponseBodyOIDCProvider extends $dara.Model {
    /**
     * @remarks
     * The ARN of the OIDC IdP.
     *
     * @example
     * acs:ram::177242285274****:oidc-provider/OIDCProvider
     */
    arn?: string;
    /**
     * @remarks
     * The client IDs. Multiple client IDs are separated by commas (,).
     *
     * @example
     * 498469743454717****
     */
    clientIds?: string;
    /**
     * @remarks
     * The creation time in UTC.
     *
     * @example
     * 2021-11-11T06:56:03Z
     */
    createDate?: string;
    /**
     * @remarks
     * The custom claims specified as conditions for the RAM access policy during subsequent role assumption. The value is a JSON array. Each element contains the Name (claim name) and Format (claim format. Valid values: string and array) fields. A maximum of 10 claims can be specified, and claim names must be unique.
     *
     * Claim name: Letters, digits, and special characters such as periods (.), underscores (_), and hyphens (-) are allowed. Maximum length: 128 characters. The following reserved names are not supported: iss, aud, sub, exp, iat, nbf, and nonce.
     *
     * Claim format: string or array.
     *
     * @example
     * [{"Name":"groups","Format":"array"},{"Name":"department","Format":"string"}]
     */
    customConditionClaims?: string;
    /**
     * @remarks
     * The description of the OIDC IdP.
     *
     * @example
     * This is a new OIDC Provider.
     */
    description?: string;
    /**
     * @remarks
     * The verification fingerprints of the HTTPS CA certificate. Multiple fingerprints are separated by commas (,).
     *
     * @example
     * 502ef2deeb3c5b13ea4c3d5193629309e231****,902ef2deeb3c5b13ea4c3d5193629309e231****
     */
    fingerprints?: string;
    /**
     * @remarks
     * The creation time in UNIX timestamp format.
     *
     * @example
     * 1636613763000
     */
    gmtCreate?: string;
    /**
     * @remarks
     * The update time in UNIX timestamp format.
     *
     * @example
     * 1636706309000
     */
    gmtModified?: string;
    /**
     * @remarks
     * The earliest issuance time allowed for an ID token issued by an external IdP. If the difference between the current time and the value of the iat field in the ID token is greater than this value, the request is rejected.
     * Unit: hours. Valid values: 1 to 168.
     *
     * @example
     * 12
     */
    issuanceLimitTime?: number;
    /**
     * @remarks
     * The issuer URL of the OIDC IdP.
     *
     * @example
     * https://xxxxxx.example.com
     */
    issuerUrl?: string;
    /**
     * @remarks
     * The name of the OIDC IdP.
     *
     * @example
     * TestOIDCProvider
     */
    OIDCProviderName?: string;
    /**
     * @remarks
     * The update time in UTC.
     *
     * @example
     * 2021-11-12T08:38:29Z
     */
    updateDate?: string;
    static names(): {
        [key: string]: string;
    };
    static types(): {
        [key: string]: any;
    };
    validate(): void;
    constructor(map?: {
        [key: string]: any;
    });
}
export declare class AddFingerprintToOIDCProviderResponseBody extends $dara.Model {
    /**
     * @remarks
     * The name of the OIDC IdP.
     */
    OIDCProvider?: AddFingerprintToOIDCProviderResponseBodyOIDCProvider;
    /**
     * @remarks
     * The request ID.
     *
     * @example
     * 4B809BBC-0E78-544A-A91A-648926412E3E
     */
    requestId?: string;
    static names(): {
        [key: string]: string;
    };
    static types(): {
        [key: string]: any;
    };
    validate(): void;
    constructor(map?: {
        [key: string]: any;
    });
}
