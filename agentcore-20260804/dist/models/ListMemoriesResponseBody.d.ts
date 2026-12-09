import * as $dara from '@darabonba/typescript';
export declare class ListMemoriesResponseBodyItemsContent extends $dara.Model {
    /**
     * @remarks
     * The text content of the memory.
     *
     * This parameter is required.
     *
     * @example
     * The user likes hiking
     */
    text?: string;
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
export declare class ListMemoriesResponseBodyItemsScope extends $dara.Model {
    /**
     * @remarks
     * The agent ID defined by the caller. It cannot be empty when provided and can contain up to 128 UTF-8 bytes.
     *
     * @example
     * agent-001
     */
    agentId?: string;
    /**
     * @remarks
     * The session ID defined by the caller. It cannot be empty when provided and can contain up to 128 UTF-8 bytes.
     *
     * @example
     * session-001
     */
    sessionId?: string;
    /**
     * @remarks
     * The business team ID defined by the caller. It cannot be empty when provided and can contain up to 128 UTF-8 bytes.
     *
     * @example
     * team-001
     */
    teamId?: string;
    /**
     * @remarks
     * The business user ID defined by the caller. It cannot be empty when provided and can contain up to 128 UTF-8 bytes.
     *
     * @example
     * user-001
     */
    userId?: string;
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
export declare class ListMemoriesResponseBodyItems extends $dara.Model {
    /**
     * @remarks
     * The main content of the memory.
     */
    content?: ListMemoriesResponseBodyItemsContent;
    /**
     * @remarks
     * The creation time in RFC 3339 format with time zone.
     *
     * @example
     * 2026-09-23T10:00:00Z
     */
    createdAt?: string;
    /**
     * @remarks
     * The unique identifier of the memory.
     *
     * @example
     * mem-2f5f9c5a8d0e4c3b
     */
    memoryId?: string;
    /**
     * @remarks
     * The string key-value tags set by the caller. A maximum of 16 tags are supported. A key can contain up to 64 Unicode characters, and a value can contain up to 1,024 Unicode characters. Empty strings are allowed. Nested objects or arrays are not supported.
     *
     * @example
     * {"topic":"hiking"}
     */
    metadata?: {
        [key: string]: string;
    };
    /**
     * @remarks
     * The business scope associated with the content. Each dimension is defined by the caller.
     */
    scope?: ListMemoriesResponseBodyItemsScope;
    /**
     * @remarks
     * The source of the memory. Valid values: session_extraction (extracted from session events), content_extraction (extracted from text or messages), and direct (written directly).
     *
     * @example
     * session_extraction
     */
    source?: string;
    /**
     * @remarks
     * The content type of the memory. Valid values: semantic (semantics), skill (skill), user_profile (user preference), and session_summary (session summary).
     *
     * @example
     * semantic
     */
    type?: string;
    /**
     * @remarks
     * The last update time in RFC 3339 format with time zone.
     *
     * @example
     * 2026-09-23T10:05:00Z
     */
    updatedAt?: string;
    /**
     * @remarks
     * Specifies whether the memory is valid. A value of false indicates that the memory is revoked and is excluded from valid memory retrieval.
     */
    valid?: boolean;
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
export declare class ListMemoriesResponseBody extends $dara.Model {
    /**
     * @remarks
     * The result code of the request.
     *
     * @example
     * SUCCESS
     */
    code?: string;
    /**
     * @remarks
     * The HTTP status code of the request result.
     *
     * @example
     * 200
     */
    httpStatusCode?: number;
    /**
     * @remarks
     * The records on the current page.
     */
    items?: ListMemoriesResponseBodyItems[];
    /**
     * @remarks
     * The maximum number of records to return per page. Default value: 50. Valid values: 1 to 100.
     *
     * @example
     * 50
     */
    maxResults?: number;
    /**
     * @remarks
     * The description of the request result.
     *
     * @example
     * success
     */
    message?: string;
    /**
     * @remarks
     * The pagination token for the next page. If this token is not returned, no more results are available.
     *
     * @example
     * eyJvZmZzZXQiOjEwfQ==
     */
    nextToken?: string;
    /**
     * @remarks
     * The unique identifier of the request. Provide this value when troubleshooting issues.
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
    /**
     * @remarks
     * The total number of records that meet the filter conditions. This field may be empty if statistics are not provided.
     *
     * @example
     * 20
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
