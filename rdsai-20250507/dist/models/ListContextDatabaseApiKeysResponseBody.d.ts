import * as $dara from '@darabonba/typescript';
export declare class ListContextDatabaseApiKeysResponseBodyKeys extends $dara.Model {
    /**
     * @remarks
     * The creation time.
     *
     * @example
     * 2026-05-28T17:59:55Z
     */
    createdAt?: string;
    /**
     * @remarks
     * The description of the API key.
     *
     * @example
     * for nightly cron
     */
    description?: string;
    /**
     * @remarks
     * This field is empty.
     *
     * @example
     * (null)
     */
    expiresAt?: string;
    /**
     * @remarks
     * The display suffix of the API key.
     *
     * @example
     * 33631c
     */
    keyDisplaySuffix?: string;
    /**
     * @remarks
     * The key ID.
     *
     * @example
     * 1024
     */
    keyId?: number;
    /**
     * @remarks
     * The prefix of the API key.
     *
     * @example
     * ctxdb-
     */
    keyPrefix?: string;
    /**
     * @remarks
     * The last used time.
     *
     * @example
     * 2026-06-01T08:30:12Z
     */
    lastUsedAt?: string;
    /**
     * @remarks
     * The name of the API key.
     *
     * @example
     * my-key
     */
    name?: string;
    /**
     * @remarks
     * This field is empty.
     *
     * @example
     * (null)
     */
    revokedAt?: string;
    /**
     * @remarks
     * The status of the API key.
     *
     * @example
     * active
     */
    status?: string;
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
export declare class ListContextDatabaseApiKeysResponseBody extends $dara.Model {
    /**
     * @remarks
     * The list of API keys.
     */
    keys?: ListContextDatabaseApiKeysResponseBodyKeys[];
    /**
     * @remarks
     * This field is empty.
     *
     * @example
     * 10
     */
    maxResults?: number;
    /**
     * @remarks
     * This field is empty.
     *
     * @example
     * (null)
     */
    nextToken?: string;
    /**
     * @remarks
     * The request ID.
     *
     * @example
     * FE9C65D7-930F-57A5-A207-8C396329****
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
