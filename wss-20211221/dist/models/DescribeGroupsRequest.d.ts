import * as $dara from '@darabonba/typescript';
export declare class DescribeGroupsRequest extends $dara.Model {
    /**
     * @remarks
     * The end time of the cycle. Use a UNIX timestamp in milliseconds.
     *
     * @example
     * 1785205179000
     */
    endTime?: number;
    /**
     * @remarks
     * The list of group resource types.
     */
    groupResourceTypes?: string[];
    /**
     * @remarks
     * The group type.
     *
     * This parameter is required.
     *
     * @example
     * DEFAULT
     */
    groupType?: string;
    /**
     * @remarks
     * The Lingxiao instance ID.
     */
    instanceIds?: string[];
    /**
     * @remarks
     * The number of entries per page.
     *
     * @example
     * 20
     */
    maxResults?: string;
    /**
     * @remarks
     * The pagination token. Leave this parameter empty for the first request. For subsequent requests, use the `nextToken` value returned in the previous response.
     *
     * @example
     * eyJvZmZzZXQiOjIwfQ==
     */
    nextToken?: string;
    /**
     * @remarks
     * The list of resource IDs.
     */
    resourceIds?: string[];
    /**
     * @remarks
     * The start time of the cycle. Use a UNIX timestamp in milliseconds.
     *
     * @example
     * 1785205179000
     */
    startTime?: number;
    /**
     * @remarks
     * The list of states.
     */
    states?: string[];
    /**
     * @remarks
     * Specifies whether to query by the effective cycle of the resource. Valid values:
     * - true: Uses StartTime and EndTime to filter the start time of the cycle.
     * - false: Filters the creation time.
     *
     * @example
     * true
     */
    timeUsingPeriod?: boolean;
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
