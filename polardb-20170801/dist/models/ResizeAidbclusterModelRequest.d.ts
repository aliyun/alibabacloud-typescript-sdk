import * as $dara from '@darabonba/typescript';
export declare class ResizeAIDBClusterModelRequest extends $dara.Model {
    /**
     * @remarks
     * The ID of the PolarDB AI 3.0 logical instance.
     *
     * This parameter is required.
     *
     * @example
     * pm-2ze4x2mwo81knj08a
     */
    DBClusterId?: string;
    /**
     * @remarks
     * Specifies whether to perform a read-only capacity trial run only.
     *
     * @example
     * true
     */
    dryRun?: boolean;
    /**
     * @remarks
     * The region ID. Requests are routed based on the region to which the instance belongs.
     *
     * This parameter is required.
     *
     * @example
     * cn-beijing
     */
    regionId?: string;
    /**
     * @remarks
     * The target total capacity. The abstract capacity unit is 1000, which is equivalent to one L20N card. The value must be a positive integer.
     *
     * This parameter is required.
     *
     * @example
     * 12000
     */
    targetCapacity?: number;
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
