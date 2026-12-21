import * as $dara from '@darabonba/typescript';
export declare class DescribeModifyPGHbaConfigLogRequest extends $dara.Model {
    /**
     * @remarks
     * A reserved parameter. No configuration is required.
     *
     * @example
     * 1
     */
    clientToken?: string;
    /**
     * @remarks
     * Instance ID of the instance. You can call the DescribeDBInstances operation to query instance ID.
     *
     * This parameter is required.
     *
     * @example
     * pgm-bp1lymyn1v3i****
     */
    DBInstanceId?: string;
    /**
     * @remarks
     * The end time of the query. Format: yyyy-MM-ddTHH:mmZ (UTC).
     *
     * @example
     * 2021-11-25T06:00:40Z
     */
    endTime?: string;
    ownerAccount?: string;
    ownerId?: number;
    /**
     * @remarks
     * The ID of the resource group.
     *
     * @example
     * rg-acfmy****
     */
    resourceGroupId?: string;
    resourceOwnerAccount?: string;
    resourceOwnerId?: number;
    /**
     * @remarks
     * The start time of the query. Format: yyyy-MM-ddTHH:mmZ (UTC).
     *
     * @example
     * 2021-11-25T05:00:40Z
     */
    startTime?: string;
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
