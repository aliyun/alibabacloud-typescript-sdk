import * as $dara from '@darabonba/typescript';
export declare class DescribeUpgradeMajorVersionPrecheckTaskResponseBodyItems extends $dara.Model {
    /**
     * @remarks
     * The time when the pre-check is performed. The time is displayed as a UNIX timestamp. Unit: milliseconds.
     *
     * @example
     * 1635143903000
     */
    checkTime?: string;
    /**
     * @remarks
     * The content of the pre-check report for the major engine version upgrade.
     *
     * @example
     * [user_check_report]User check success\n[pg_upgrade_internal.log]Performing...
     */
    detail?: string;
    /**
     * @remarks
     * The expiration time of the pre-check report. The time is displayed as a UNIX timestamp. Unit: milliseconds.
     *
     * @example
     * 1635748703000
     */
    effectiveTime?: string;
    /**
     * @remarks
     * The minimum recommended disk capacity for the upgrade. Unit: GB.
     *
     * > This parameter is returned only for ApsaraDB RDS for PostgreSQL instances.
     *
     * @example
     * 100
     */
    recommendDiskSize?: number;
    /**
     * @remarks
     * The minimum recommended memory size for the upgrade. Unit: GB.
     *
     * > This parameter is returned only for ApsaraDB RDS for PostgreSQL instances.
     *
     * @example
     * 8
     */
    recommendLeastMemSize?: number;
    /**
     * @remarks
     * The recommended memory size for the upgrade. Unit: GB.
     *
     * If the memory size of the instance is greater than or equal to the recommended memory size, the upgrade is performed at the maximum speed to minimize the read-only duration of the instance.
     *
     * > This parameter is returned only for ApsaraDB RDS for PostgreSQL instances.
     *
     * @example
     * 32
     */
    recommendMemSize?: number;
    /**
     * @remarks
     * The result of the pre-check for the major engine version upgrade.
     *
     * Valid values:
     * - Success: The pre-check is successful.
     * - Fail: The pre-check fails.
     * - warning: A warning is returned. You must check the report to determine whether to proceed with the upgrade.
     *
     * > If the result is **Fail**, check the value of the **Detail** parameter to troubleshoot the error and try again. For more information about common errors and solutions, see [Interpret pre-check reports for ApsaraDB RDS for PostgreSQL major engine version upgrades](https://help.aliyun.com/document_detail/218391.html).
     *
     * @example
     * Success
     */
    result?: string;
    /**
     * @remarks
     * The current major engine version of the instance.
     *
     * @example
     * 11.0
     */
    sourceMajorVersion?: string;
    /**
     * @remarks
     * The major engine version of the target instance.
     *
     * @example
     * 12.0
     */
    targetMajorVersion?: string;
    /**
     * @remarks
     * The ID of the pre-check task for the major engine version upgrade.
     *
     * @example
     * 416980000
     */
    taskId?: number;
    /**
     * @remarks
     * The mode of the major engine version upgrade.
     *
     * @example
     * zeroDownTimeUpgrade
     */
    upgradeMode?: string;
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
export declare class DescribeUpgradeMajorVersionPrecheckTaskResponseBody extends $dara.Model {
    /**
     * @remarks
     * The list of attributes in the pre-check report for the major engine version upgrade.
     */
    items?: DescribeUpgradeMajorVersionPrecheckTaskResponseBodyItems[];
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
     * The number of entries returned per page.
     *
     * @example
     * 30
     */
    pageRecordCount?: number;
    /**
     * @remarks
     * The request ID.
     *
     * @example
     * D1586777-41B5-5F9E-81E8-93DFDD379024
     */
    requestId?: string;
    /**
     * @remarks
     * The total number of entries in the pre-check report for the major engine version upgrade.
     *
     * @example
     * 1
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
