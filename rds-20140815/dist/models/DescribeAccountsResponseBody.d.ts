import * as $dara from '@darabonba/typescript';
export declare class DescribeAccountsResponseBodyAccountsDBInstanceAccountDatabasePrivilegesDatabasePrivilege extends $dara.Model {
    accountPrivilege?: string;
    accountPrivilegeDetail?: string;
    DBName?: string;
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
export declare class DescribeAccountsResponseBodyAccountsDBInstanceAccountDatabasePrivileges extends $dara.Model {
    databasePrivilege?: DescribeAccountsResponseBodyAccountsDBInstanceAccountDatabasePrivilegesDatabasePrivilege[];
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
export declare class DescribeAccountsResponseBodyAccountsDBInstanceAccount extends $dara.Model {
    accountDescription?: string;
    accountName?: string;
    accountStatus?: string;
    accountType?: string;
    bypassRLS?: string;
    checkPolicy?: boolean;
    createDB?: string;
    createRole?: string;
    DBInstanceId?: string;
    databasePrivileges?: DescribeAccountsResponseBodyAccountsDBInstanceAccountDatabasePrivileges;
    passwordExpireTime?: string;
    privExceeded?: string;
    replication?: string;
    validUntil?: string;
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
export declare class DescribeAccountsResponseBodyAccounts extends $dara.Model {
    DBInstanceAccount?: DescribeAccountsResponseBodyAccountsDBInstanceAccount[];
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
export declare class DescribeAccountsResponseBody extends $dara.Model {
    accounts?: DescribeAccountsResponseBodyAccounts;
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
     * The request ID.
     *
     * @example
     * 17F2EA6C-3CA2-528D-A263-DC29707AD652
     */
    requestId?: string;
    /**
     * @remarks
     * The resource group ID.
     *
     * @example
     * rg-acfmy****
     */
    resourceGroupId?: string;
    /**
     * @remarks
     * The time when the privileged account was enabled for the first time. The time follows the <i>yyyy-MM-dd</i>T<i>HH:mm:ss</i>Z format (UTC time).
     *
     * > This parameter is returned only for ApsaraDB RDS for SQL Server instances.
     *
     * @example
     * 2023-10-17T07:51:22Z
     */
    systemAdminAccountFirstActivationTime?: string;
    /**
     * @remarks
     * Specifies whether the privileged account is enabled. Valid values:
     *
     * - **True**: The account is enabled.
     * - **False**: The account is not enabled.
     *
     *
     * > Only ApsaraDB RDS for SQL Server instances support [privileged accounts](https://help.aliyun.com/document_detail/170736.html) and return a value for this parameter. Instances of other database engines return an empty value.
     *
     * @example
     * True
     */
    systemAdminAccountStatus?: string;
    /**
     * @remarks
     * The total number of entries.
     *
     * @example
     * 3
     */
    totalRecordCount?: number;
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
