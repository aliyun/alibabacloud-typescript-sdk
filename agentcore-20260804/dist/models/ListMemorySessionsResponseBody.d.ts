import * as $dara from '@darabonba/typescript';
export declare class ListMemorySessionsResponseBodyItems extends $dara.Model {
    /**
     * @remarks
     * The agent ID defined by the caller. If specified, it cannot be empty and can be up to 128 UTF-8 bytes in length.
     *
     * @example
     * agent-001
     */
    agentId?: string;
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
     * The string key-value tags set by the caller. A maximum of 16 tags are supported. A key can be up to 64 Unicode characters in length, and a value can be up to 1,024 Unicode characters in length. Empty strings are allowed. Nested objects or arrays are not supported.
     *
     * @example
     * {"topic":"hiking"}
     */
    metadata?: {
        [key: string]: string;
    };
    /**
     * @remarks
     * The session ID defined by the caller. If specified, it cannot be empty and can be up to 128 UTF-8 bytes in length.
     *
     * @example
     * session-001
     */
    sessionId?: string;
    /**
     * @remarks
     * The business team ID defined by the caller. If specified, it cannot be empty and can be up to 128 UTF-8 bytes in length.
     *
     * @example
     * team-001
     */
    teamId?: string;
    /**
     * @remarks
     * The title of the session.
     *
     * @example
     * Travel plan
     */
    title?: string;
    /**
     * @remarks
     * The business user ID defined by the caller. If specified, it cannot be empty and can be up to 128 UTF-8 bytes in length.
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
export declare class ListMemorySessionsResponseBody extends $dara.Model {
    /**
     * @remarks
     * The code of the request processing result.
     *
     * @example
     * SUCCESS
     */
    code?: string;
    /**
     * @remarks
     * The HTTP status code corresponding to the request processing result.
     *
     * @example
     * 200
     */
    httpStatusCode?: number;
    /**
     * @remarks
     * A record on the current page.
     */
    items?: ListMemorySessionsResponseBodyItems[];
    /**
     * @remarks
     * The maximum number of records to return per page. Default value: 100. Valid values: 1 to 100.
     *
     * @example
     * 100
     */
    maxResults?: number;
    /**
     * @remarks
     * The description of the request processing result.
     *
     * @example
     * success
     */
    message?: string;
    /**
     * @remarks
     * The token for the next page. If this parameter is not returned, no more results are available.
     *
     * @example
     * eyJvZmZzZXQiOjEwMH0=
     */
    nextToken?: string;
    /**
     * @remarks
     * The unique ID of the request. You can provide this value when troubleshooting call issues.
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
