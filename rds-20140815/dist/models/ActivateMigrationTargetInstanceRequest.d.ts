import * as $dara from '@darabonba/typescript';
export declare class ActivateMigrationTargetInstanceRequest extends $dara.Model {
    /**
     * @remarks
     * The instance ID of the target instance. You can call the DescribeDBInstances operation to query the instance ID.
     *
     * This parameter is required.
     *
     * @example
     * pgm-bp102g323jd4****
     */
    DBInstanceName?: string;
    /**
     * @remarks
     * Set the value to 1 to force the switchover.
     *
     * @example
     * 1
     */
    forceSwitch?: string;
    resourceOwnerId?: number;
    /**
     * @remarks
     * Reserved parameter. This parameter does not take effect.
     *
     * @example
     * 2022-02-25T06:57:41Z
     */
    switchTime?: string;
    /**
     * @remarks
     * The switchover mode for cloud migration. Set the value to 0, which indicates an immediate switchover.
     *
     * @example
     * 0
     */
    switchTimeMode?: string;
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
