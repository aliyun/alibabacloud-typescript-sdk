import * as $dara from '@darabonba/typescript';
export declare class DescribeUpgradeMajorVersionTasksRequest extends $dara.Model {
    /**
     * @remarks
     * The instance ID. You can call the DescribeDBInstances operation to query the instance ID.
     *
     * This parameter is required.
     *
     * @example
     * pgm-bp1gm3yh0ht1****
     */
    DBInstanceId?: string;
    ownerAccount?: string;
    ownerId?: number;
    /**
     * @remarks
     * The page number.
     *
     * Valid values: a positive integer up to the maximum value of the Integer data type.
     *
     * Default value: **1**.
     *
     * @example
     * 1
     */
    pageNumber?: number;
    /**
     * @remarks
     * The number of entries per page.
     *
     * Valid values: **30** to **100**.
     *
     * Default value: **30**.
     *
     * @example
     * 30
     */
    pageSize?: number;
    resourceOwnerAccount?: string;
    resourceOwnerId?: number;
    /**
     * @remarks
     * The major engine version after the upgrade. Valid values:
     * * **10.0**
     * * **11.0**
     * * **12.0**
     * * **13.0**
     * * **14.0**
     * * **15.0**
     *
     * @example
     * 12.0
     */
    targetMajorVersion?: string;
    /**
     * @remarks
     * A reserved parameter. You do not need to specify this parameter.
     *
     * @example
     * 417450000
     */
    taskId?: number;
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
