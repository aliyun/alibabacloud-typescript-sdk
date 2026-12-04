import * as $dara from '@darabonba/typescript';
export declare class UpgradeDBInstanceMajorVersionPrecheckRequest extends $dara.Model {
    /**
     * @remarks
     * Instance ID of the instance. You can call the DescribeDBInstances operation to query instance ID.
     *
     * This parameter is required.
     *
     * @example
     * pgm-bp1c808s731l****
     */
    DBInstanceId?: string;
    resourceOwnerId?: number;
    /**
     * @remarks
     * The major engine version of the target instance. The value must be greater than the major engine version of the current instance.
     *
     * This parameter is required.
     *
     * @example
     * 17.0
     */
    targetMajorVersion?: string;
    /**
     * @remarks
     * The upgrade mode. Valid values:
     *
     * - **zeroDownTimeUpgrade**: zero-downtime upgrade.
     * - **inPlaceUpgrade**: in-place upgrade.
     * - **greenBlueDeployment**: blue-green deployment.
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
