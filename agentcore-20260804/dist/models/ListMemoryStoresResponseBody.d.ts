import * as $dara from '@darabonba/typescript';
export declare class ListMemoryStoresResponseBodyItemsEncryption extends $dara.Model {
    /**
     * @remarks
     * The version of the verified coverage list.
     *
     * @example
     * memory-common-pool-memories-ots-v1
     */
    coverageVersion?: string;
    /**
     * @remarks
     * The authorization and availability status of the customer key. Refer to the details for the real-time status.
     *
     * @example
     * AVAILABLE
     */
    keyStatus?: string;
    /**
     * @remarks
     * The masked identifier of the customer-managed key.
     *
     * @example
     * ****abcdef
     */
    maskedKeyId?: string;
    /**
     * @remarks
     * The encryption mode. Valid values: NONE (resource-level KMS encryption is disabled), PLATFORM_MANAGED (platform-managed), and CUSTOMER_MANAGED (customer-managed).
     *
     * @example
     * NONE
     */
    mode?: string;
    /**
     * @remarks
     * The verified coverage. This field is omitted in NONE mode. Valid values: OTS_BASE_TABLES (independent base tables are verified) and UNVERIFIED (coverage is pending verification).
     *
     * @example
     * OTS_BASE_TABLES
     */
    scope?: string;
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
export declare class ListMemoryStoresResponseBodyItems extends $dara.Model {
    /**
     * @remarks
     * The creation time. The time is in RFC 3339 format. The Z at the end of the example indicates the UTC time zone.
     *
     * @example
     * 2026-09-23T10:00:00Z
     */
    createdAt?: string;
    /**
     * @remarks
     * The description of the MemoryStore.
     *
     * @example
     * Used to save long-term user preferences
     */
    description?: string;
    /**
     * @remarks
     * The encryption mode and verified coverage of the current memory store.
     */
    encryption?: ListMemoryStoresResponseBodyItemsEncryption;
    /**
     * @remarks
     * The custom extraction instructions.
     *
     * @example
     * Extract only long-term preferences explicitly expressed by the user
     */
    extractInstructions?: string;
    /**
     * @remarks
     * The MemoryStore ID.
     *
     * @example
     * ms-2f5f9c5a8d0e4c3b
     */
    memoryStoreId?: string;
    /**
     * @remarks
     * The name of the MemoryStore. It cannot be modified after creation.
     *
     * @example
     * customer-memory
     */
    memoryStoreName?: string;
    /**
     * @remarks
     * The lifecycle status of the MemoryStore.
     *
     * @example
     * Ready
     */
    status?: string;
    /**
     * @remarks
     * The last update time. The time is in RFC 3339 format. The Z at the end of the example indicates the UTC time zone.
     *
     * @example
     * 2026-09-23T10:05:00Z
     */
    updatedAt?: string;
    /**
     * @remarks
     * The AgentCore workspace ID.
     *
     * @example
     * ws-2f5f9c5a8d0e4c3b
     */
    workspaceId?: string;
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
export declare class ListMemoryStoresResponseBody extends $dara.Model {
    /**
     * @remarks
     * The business status code.
     *
     * @example
     * SUCCESS
     */
    code?: string;
    /**
     * @remarks
     * Indicates whether the current workspace allows the creation of Memory V2 instances that use customer-managed keys.
     *
     * @example
     * true
     */
    customerManagedEncryptionAvailable?: boolean;
    /**
     * @remarks
     * The HTTP status code.
     *
     * @example
     * 200
     */
    httpStatusCode?: number;
    /**
     * @remarks
     * The list of MemoryStores.
     */
    items?: ListMemoryStoresResponseBodyItems[];
    /**
     * @remarks
     * The maximum number of records per page.
     *
     * @example
     * 10
     */
    maxResults?: number;
    /**
     * @remarks
     * The response message.
     *
     * @example
     * success
     */
    message?: string;
    /**
     * @remarks
     * The pagination token for the next page.
     *
     * @example
     * eyJvZmZzZXQiOjEwfQ==
     */
    nextToken?: string;
    /**
     * @remarks
     * The request ID.
     *
     * @example
     * 01A00000-0000-0000-0000-000000000001
     */
    requestId?: string;
    /**
     * @remarks
     * Indicates whether the request is successful.
     *
     * @example
     * true
     */
    success?: boolean;
    /**
     * @remarks
     * The total number of records.
     *
     * @example
     * 1
     */
    totalCount?: number;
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
