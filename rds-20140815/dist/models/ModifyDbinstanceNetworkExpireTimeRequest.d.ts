import * as $dara from '@darabonba/typescript';
export declare class ModifyDBInstanceNetworkExpireTimeRequest extends $dara.Model {
    /**
     * @remarks
     * The number of days to retain the classic network endpoint. Valid values: **1 to 120**. Unit: days.
     *
     * This parameter is required.
     *
     * @example
     * 7
     */
    classicExpiredDays?: number;
    /**
     * @remarks
     * The classic network endpoint to be extended. Classic network endpoints are of the following types:
     * * Classic network internal endpoint
     * * Classic network read/write splitting endpoint
     *
     * This parameter is required.
     *
     * @example
     * rm-uf6wjk5****.mysql.rds.aliyuncs.com
     */
    connectionString?: string;
    /**
     * @remarks
     * The instance ID. You can call the DescribeDBInstances operation to query the instance ID.
     *
     * This parameter is required.
     *
     * @example
     * rm-uf6wjk5****
     */
    DBInstanceId?: string;
    ownerAccount?: string;
    ownerId?: number;
    resourceOwnerAccount?: string;
    resourceOwnerId?: number;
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
