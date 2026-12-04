import * as $dara from '@darabonba/typescript';
export declare class DescribeHistoryEventsStatRequest extends $dara.Model {
    /**
     * @remarks
     * The event status. Valid values:
     * - **Archived**: The event is archived.
     * - **UnArchived**: The event is not archived.
     * - **All**: All events.
     *
     * @example
     * Archived
     */
    archiveStatus?: string;
    /**
     * @remarks
     * The start time of the time range to query task start times. Tasks that start after this time are queried. Specify the time in the ISO 8601 standard in the yyyy-MM-ddTHH:mm:ssZ format. The time must be in UTC. The earliest supported time is 30 days ago. If the specified time is more than 30 days before the current time, it is automatically changed to 30 days ago.
     *
     * @example
     * 2022-01-02T11:31:03Z
     */
    fromStartTime?: string;
    /**
     * @remarks
     * The region ID. You can call the DescribeRegions operation to query the region ID.
     *
     * This parameter is required.
     *
     * @example
     * cn-beijing
     */
    regionId?: string;
    securityToken?: string;
    /**
     * @remarks
     * The end time of the time range to query task start times. Tasks that start before this time are queried. Specify the time in the ISO 8601 standard in the yyyy-MM-ddTHH:mm:ssZ format. The time must be in UTC.
     *
     * @example
     * 2022-03-02T11:31:03Z
     */
    toStartTime?: string;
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
