import * as $dara from '@darabonba/typescript';
export declare class UpdateMemoryStoreResponseBodyDataEncryption extends $dara.Model {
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
     * The masked ID of the customer-managed key.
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
export declare class UpdateMemoryStoreResponseBodyData extends $dara.Model {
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
     * The description of the memory store.
     *
     * @example
     * Used to save long-term user preferences
     */
    description?: string;
    /**
     * @remarks
     * The encryption mode and verified coverage of the current memory store.
     */
    encryption?: UpdateMemoryStoreResponseBodyDataEncryption;
    /**
     * @remarks
     * The number of events. You can query this by calling the GetMemoryStore operation.
     *
     * @example
     * 20
     */
    eventCount?: number;
    /**
     * @remarks
     * Custom extraction instructions.
     *
     * @example
     * Extract only long-term preferences explicitly expressed by the user
     */
    extractInstructions?: string;
    /**
     * @remarks
     * The number of valid memories. You can query this by calling the GetMemoryStore operation.
     *
     * @example
     * 10
     */
    memoryCount?: number;
    /**
     * @remarks
     * The ID of the memory store.
     *
     * @example
     * ms-2f5f9c5a8d0e4c3b
     */
    memoryStoreId?: string;
    /**
     * @remarks
     * The name of the memory store. It cannot be modified after creation.
     *
     * @example
     * customer-memory
     */
    memoryStoreName?: string;
    /**
     * @remarks
     * The lifecycle status of the memory store.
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
export declare class UpdateMemoryStoreResponseBody extends $dara.Model {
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
     * The memory store details.
     */
    data?: UpdateMemoryStoreResponseBodyData;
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
     * The response message.
     *
     * @example
     * success
     */
    message?: string;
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
     */
    success?: boolean;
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
