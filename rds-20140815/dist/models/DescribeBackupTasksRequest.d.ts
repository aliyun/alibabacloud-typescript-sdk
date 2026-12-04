import * as $dara from '@darabonba/typescript';
export declare class DescribeBackupTasksRequest extends $dara.Model {
    /**
     * @remarks
     * The ID of the backup task.
     *
     * @example
     * 476****
     */
    backupJobId?: number;
    /**
     * @remarks
     * The status of the backup task. Valid values:
     * * **NoStart**: not started
     * * **Progressing**: in progress
     *
     * Default value: all statuses.
     *
     * @example
     * NoStart
     */
    backupJobStatus?: string;
    /**
     * @remarks
     * The backup mode. Valid values:
     * * **Automated**: automatic backup
     * * **Manual**: manual backup
     *
     * @example
     * Automated
     */
    backupMode?: string;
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
     * rm-uf6wjk5****
     */
    DBInstanceId?: string;
    /**
     * @remarks
     * The reserved parameter.
     *
     * @example
     * None
     */
    flag?: string;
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
