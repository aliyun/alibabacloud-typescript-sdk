import * as $dara from '@darabonba/typescript';
export declare class DescribeDBInstanceAttributeRequest extends $dara.Model {
    /**
     * @remarks
     * The instance ID. You can call the DescribeDBInstances operation to obtain the instance ID.
     * >Warning: Do not specify multiple instance IDs for batch queries at the same time. Otherwise, the query will time out and fail.
     *
     * This parameter is required.
     *
     * @example
     * rm-uf6wjk5****
     */
    DBInstanceId?: string;
    /**
     * @remarks
     * The expiration status of the instance. Valid values:
     *
     * * **True**: Expired.
     * * **False**: Not expired.
     *
     * @example
     * False
     */
    expired?: string;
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
