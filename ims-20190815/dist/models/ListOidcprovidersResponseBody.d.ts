import * as $dara from '@darabonba/typescript';
export declare class ListOIDCProvidersResponseBodyOIDCProvidersOIDCProvider extends $dara.Model {
    arn?: string;
    clientIds?: string;
    createDate?: string;
    customConditionClaims?: string;
    description?: string;
    fingerprints?: string;
    gmtCreate?: string;
    gmtModified?: string;
    issuanceLimitTime?: number;
    issuerUrl?: string;
    OIDCProviderName?: string;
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
export declare class ListOIDCProvidersResponseBodyOIDCProviders extends $dara.Model {
    OIDCProvider?: ListOIDCProvidersResponseBodyOIDCProvidersOIDCProvider[];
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
export declare class ListOIDCProvidersResponseBody extends $dara.Model {
    /**
     * @remarks
     * Specifies whether the response is truncated.
     *
     * Valid values:
     * - true: The response is truncated.
     * - false: The response is not truncated.
     *
     * @example
     * false
     */
    isTruncated?: boolean;
    /**
     * @remarks
     * The marker for the next page of results. This parameter is returned only when `IsTruncated` is set to `true`. If this parameter is returned, you must call this operation again and use the `Marker` value to retrieve the remaining results.
     *
     * @example
     * EXAMPLE
     */
    marker?: string;
    OIDCProviders?: ListOIDCProvidersResponseBodyOIDCProviders;
    /**
     * @remarks
     * The ID of the request.
     *
     * @example
     * D2148337-B86A-57F0-8B31-EB7BE0125226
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
