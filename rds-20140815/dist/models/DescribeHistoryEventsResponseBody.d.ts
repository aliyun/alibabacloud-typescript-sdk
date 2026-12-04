import * as $dara from '@darabonba/typescript';
export declare class DescribeHistoryEventsResponseBodyItemsData extends $dara.Model {
    /**
     * @remarks
     * The type of the cloud service for the application group. Valid values:
     * - **web**: web application
     * - **native**: native application
     *
     * @example
     * web
     */
    cmsProduct?: string;
    /**
     * @remarks
     * The type of the database.
     *
     * @example
     * mysql
     */
    dbType?: string;
    /**
     * @remarks
     * The pagination parameter.
     *
     * @example
     * 1
     */
    detailImpact?: string;
    /**
     * @remarks
     * The details of the instance operation.
     *
     * @example
     * Instance type adjustment
     */
    detailReason?: string;
    /**
     * @remarks
     * The end time of the alert.
     *
     * @example
     * 2023-03-06T11:46:01Z
     */
    endTime?: string;
    /**
     * @remarks
     * The category of the system event. Valid values:
     * - **Exception**: exception events
     * - **Optimize**: optimization events
     * - **Notification**: notification events
     * - **Maintenance**: scheduled maintenance events
     *
     * @example
     * Exception
     */
    eventCategory?: string;
    /**
     * @remarks
     * The event code.
     *
     * @example
     * ENT000014
     */
    eventCode?: string;
    /**
     * @remarks
     * The event details.
     *
     * @example
     * The instance type adjustment task has started
     */
    eventDetail?: string;
    /**
     * @remarks
     * The ID of the event.
     *
     * @example
     * 669036
     */
    eventId?: string;
    /**
     * @remarks
     * The impact overview of the event.
     *
     * @example
     * The event may cause a brief connection interruption
     */
    eventImpact?: string;
    /**
     * @remarks
     * The event level. Valid values:
     * - **INFO**: information
     * - **WARN**: warning
     * - **CRITICAL**: critical
     *
     * @example
     * INFO
     */
    eventLevel?: string;
    /**
     * @remarks
     * The source of the event operation.
     *
     * @example
     * Initiated by the user
     */
    eventReason?: string;
    /**
     * @remarks
     * The status of the event. Valid values:
     * - **Inquiring**: inquiring
     * - **Scheduled**: scheduled
     * - **Running**: running
     * - **Succeed**: succeeded
     * - **Failed**: failed
     * - **Canceled**: canceled
     *
     * @example
     * 1
     */
    eventStatus?: string;
    /**
     * @remarks
     * The system event type. Valid values:
     * - **SystemMaintenance.Reboot**: The instance is restarted due to system maintenance.
     * - **SystemMaintenance.Redeploy**: The instance undergoes redeployment due to system maintenance.
     * - **SystemFailure.Reboot**: The instance is restarted due to a system fault.
     * - **SystemFailure.Redeploy**: The instance undergoes redeployment due to a system fault.
     * - **SystemFailure.Delete**: The instance is released due to a failed creation.
     * - **InstanceFailure.Reboot**: The instance is restarted due to an instance fault.
     * - **InstanceExpiration.Stop**: The subscription instance is stopped due to expiration.
     * - **InstanceExpiration.Delete**: The subscription instance is released due to expiration.
     * - **AccountUnbalanced.Stop**: The pay-as-you-go instance is stopped due to an overdue payment.
     * - **AccountUnbalanced.Delete**: The pay-as-you-go instance is released due to an overdue payment.
     *
     * @example
     * StatusNotification
     */
    eventType?: string;
    /**
     * @remarks
     * The creation time of the event.
     *
     * @example
     * 2023-03-17T16:05:40Z
     */
    gmtCreated?: string;
    /**
     * @remarks
     * The update time of the event.
     *
     * @example
     * 2022-12-14T09:44:39.000+0000
     */
    gmtModified?: string;
    /**
     * @remarks
     * The handling status.
     *
     * @example
     * done
     */
    handleStatus?: string;
    /**
     * @remarks
     * Indicates whether the event has a lifecycle.
     *
     * @example
     * false
     */
    hasLifeCycle?: number;
    /**
     * @remarks
     * The instance ID.
     *
     * @example
     * rg-acfmy****
     */
    instanceId?: string;
    /**
     * @remarks
     * The name of the instance.
     *
     * @example
     * dhimgsearch
     */
    instanceName?: string;
    /**
     * @remarks
     * Indicates whether the event is closed. Valid values:
     * - **0**: no
     * - **1**: yes
     *
     * @example
     * 0
     */
    isClosed?: number;
    /**
     * @remarks
     * The name of the product.
     *
     * @example
     * rds
     */
    product?: string;
    /**
     * @remarks
     * The region ID.
     *
     * @example
     * cn-guangzhou
     */
    regionId?: string;
    /**
     * @remarks
     * The type of the resource. Valid values:
     * - **Instance**: instance
     * - **Host**: host
     * - **User**: user
     *
     * @example
     * Instance
     */
    resourceType?: string;
    /**
     * @remarks
     * The type of the source data.
     *
     * @example
     * MSE
     */
    sourceType?: string;
    /**
     * @remarks
     * The start time.
     *
     * @example
     * 2022-11-29T07:23Z
     */
    startTime?: string;
    /**
     * @remarks
     * The ID of the user to which the resource belongs.
     *
     * @example
     * 16986832xxxxx
     */
    uid?: string;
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
export declare class DescribeHistoryEventsResponseBodyItems extends $dara.Model {
    /**
     * @remarks
     * The data overview.
     */
    data?: DescribeHistoryEventsResponseBodyItemsData;
    /**
     * @remarks
     * The ID of the task.
     *
     * @example
     * 4309
     */
    id?: string;
    /**
     * @remarks
     * The region.
     *
     * @example
     * cn-beijing
     */
    region?: string;
    /**
     * @remarks
     * The source of the event.
     *
     * @example
     * loanBill
     */
    source?: string;
    /**
     * @remarks
     * The database version.
     *
     * @example
     * 8.0
     */
    specversion?: string;
    /**
     * @remarks
     * The name of the pending event.
     *
     * @example
     * QiTian
     */
    subject?: string;
    /**
     * @remarks
     * The running duration of the query task. Unit: seconds.
     *
     * @example
     * 1675232573125
     */
    time?: string;
    /**
     * @remarks
     * The event type.
     *
     * @example
     * host
     */
    type?: string;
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
export declare class DescribeHistoryEventsResponseBody extends $dara.Model {
    /**
     * @remarks
     * The list of events.
     */
    items?: DescribeHistoryEventsResponseBodyItems[];
    /**
     * @remarks
     * The page number.
     *
     * @example
     * 1
     */
    pageNumber?: number;
    /**
     * @remarks
     * The number of entries per page.
     *
     * @example
     * 30
     */
    pageSize?: number;
    /**
     * @remarks
     * The request ID.
     *
     * @example
     * 7A41C147-C8D0-4DAE-A1A2-17EBCD60DFA1
     */
    requestId?: string;
    /**
     * @remarks
     * The total number of entries.
     *
     * @example
     * 10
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
