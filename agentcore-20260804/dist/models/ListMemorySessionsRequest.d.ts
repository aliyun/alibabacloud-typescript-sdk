import * as $dara from '@darabonba/typescript';
export declare class ListMemorySessionsRequest extends $dara.Model {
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
     * The maximum number of records to return per page. Default value: 100. Valid values: 1 to 100.
     *
     * @example
     * 100
     */
    maxResults?: number;
    /**
     * @remarks
     * The token for the next page. Omit this parameter for the first query. To query the next page, use the value returned in the previous response and keep other filter conditions unchanged.
     *
     * @example
     * eyJvZmZzZXQiOjEwMH0=
     */
    nextToken?: string;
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
