import * as $dara from '@darabonba/typescript';
export declare class DescribeHistoryEventsStatResponseBodyItems extends $dara.Model {
    /**
     * @remarks
     * The category of the system event. Valid values:
     * - **Exception**: Exception events.
     * - **Optimize**: Optimization events.
     * - **Notification**: Notification events.
     * - **Maintenance**: Scheduled O&M events.
     *
     * @example
     * Exception
     */
    eventCategory?: string;
    /**
     * @remarks
     * The total number of entries.
     *
     * @example
     * 31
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
export declare class DescribeHistoryEventsStatResponseBody extends $dara.Model {
    /**
     * @remarks
     * The list of events.
     */
    items?: DescribeHistoryEventsStatResponseBodyItems[];
    /**
     * @remarks
     * The request ID.
     *
     * @example
     * E52666CC-330E-418A-8E5B-A19E3FB42D13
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
