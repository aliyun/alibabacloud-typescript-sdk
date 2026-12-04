import * as $dara from '@darabonba/typescript';
export declare class CloneParameterGroupRequest extends $dara.Model {
    ownerId?: number;
    /**
     * @remarks
     * The description of the parameter template copied to the destination region.
     *
     * @example
     * CloneGroup1
     */
    parameterGroupDesc?: string;
    /**
     * @remarks
     * The ID of the source parameter template. You can call the DescribeParameterGroups operation to query parameter template IDs.
     *
     * This parameter is required.
     *
     * @example
     * rpg-13ppdh****
     */
    parameterGroupId?: string;
    /**
     * @remarks
     * The name of the parameter template copied to the destination region.
     *
     * This parameter is required.
     *
     * @example
     * tartestgroup
     */
    parameterGroupName?: string;
    /**
     * @remarks
     * The region ID of the source parameter template. You can call the DescribeRegions operation to query region IDs.
     *
     * This parameter is required.
     *
     * @example
     * cn-hangzhou
     */
    regionId?: string;
    /**
     * @remarks
     * The ID of the resource group. This parameter can be left empty.
     *
     * @example
     * rg-acfmy****
     */
    resourceGroupId?: string;
    resourceOwnerAccount?: string;
    resourceOwnerId?: number;
    /**
     * @remarks
     * The region ID of the destination. You can call the DescribeRegions operation to query region IDs.
     *
     * This parameter is required.
     *
     * @example
     * cn-qingdao
     */
    targetRegionId?: string;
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
