import * as $dara from '@darabonba/typescript';
export declare class ModifyDBInstanceHAConfigRequest extends $dara.Model {
    /**
     * @remarks
     * The instance ID.
     *
     * This parameter is required.
     *
     * @example
     * rm-uf6wjk543****
     */
    dbInstanceId?: string;
    /**
     * @remarks
     * The High-availability Mode. Valid values:
     * - RPO: Recovery Point Objective. Data consistency is prioritized. The instance ensures data reliability to minimize data loss. This mode is suitable for users who have high requirements for data consistency.
     * - RTO: Recovery Time Objective. Instance availability is prioritized. The instance restores services as quickly as possible to maximize available time. This mode is suitable for users who have high requirements for database online time.
     *
     * This parameter is required.
     *
     * @example
     * RPO
     */
    HAMode?: string;
    ownerAccount?: string;
    ownerId?: number;
    resourceOwnerAccount?: string;
    resourceOwnerId?: number;
    /**
     * @remarks
     * The data replication mode. Valid values:
     * - Semi-sync: semi-synchronous replication.
     * - Sync: synchronous replication.
     * - Async: asynchronous replication.
     *
     * <props="china">- Mgr: MySQL Group Replication.
     *
     * This parameter is required.
     *
     * @example
     * Sync
     */
    syncMode?: string;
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
