import * as $dara from '@darabonba/typescript';
export declare class ModifyDBInstanceMaintainTimeRequest extends $dara.Model {
    /**
     * @remarks
     * The client token that is used to ensure the idempotence of the request and prevent duplicate submissions. You can use the client to generate the value, but you must ensure that it is unique among different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
     *
     * @example
     * ETnLKlblzczshOTUbOCz****
     */
    clientToken?: string;
    /**
     * @remarks
     * Instance ID of the instance. You can call the DescribeDBInstances operation to query instance ID.
     *
     * This parameter is required.
     *
     * @example
     * rm-uf6wjk****
     */
    DBInstanceId?: string;
    /**
     * @remarks
     * The maintenance window of the instance. Format: <i>HH:mm</i>Z-<i>HH:mm</i>Z (UTC time).
     *
     * This parameter is required.
     *
     * @example
     * 22:00Z-02:00Z
     */
    maintainTime?: string;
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
