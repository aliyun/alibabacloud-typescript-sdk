import * as $dara from '@darabonba/typescript';
export declare class DeleteDBInstanceRequest extends $dara.Model {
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
    /**
     * @remarks
     * The data retention policy for archived backups after the instance is released. Valid values:
     *
     * * **None**: Does not retain archived backups.
     * * **Lastest**: Retains only the last archived backup.
     * * **All**: Retains all archived backups.
     *
     * >This parameter is supported only for ApsaraDB RDS for MySQL instance with Premium Local SSDs.
     *
     * @example
     * Lastest
     */
    releasedKeepPolicy?: string;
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
