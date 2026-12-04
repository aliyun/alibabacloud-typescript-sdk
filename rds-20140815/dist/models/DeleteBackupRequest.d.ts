import * as $dara from '@darabonba/typescript';
export declare class DeleteBackupRequest extends $dara.Model {
    /**
     * @remarks
     * The ID of the backup set. You can call the DescribeBackups operation to query the ID. Separate multiple IDs with commas (,). You can specify up to 100 IDs in a single request.
     * > Only backup sets whose **StoreStatus** is **Enabled** in the DescribeBackups response can be deleted.
     *
     * This parameter is required.
     *
     * @example
     * 32490****
     */
    backupId?: string;
    /**
     * @remarks
     * Instance ID of the instance. You can call the DescribeDBInstances operation to query instance ID.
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
