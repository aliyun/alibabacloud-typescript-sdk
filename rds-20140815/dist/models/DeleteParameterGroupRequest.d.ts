import * as $dara from '@darabonba/typescript';
export declare class DeleteParameterGroupRequest extends $dara.Model {
    ownerId?: number;
    /**
     * @remarks
     * The ID of the parameter template. You can call the DescribeParameterGroups operation to query parameter template IDs.
     *
     * This parameter is required.
     *
     * @example
     * rpg-gfs****
     */
    parameterGroupId?: string;
    /**
     * @remarks
     * The region ID. You can call the DescribeRegions operation to query region IDs.
     *
     * This parameter is required.
     *
     * @example
     * cn-hangzhou
     */
    regionId?: string;
    /**
     * @remarks
     * The ID of the resource group. You can call the DescribeDBInstanceAttribute operation to query the resource group ID.
     *
     * @example
     * rg-acfmy****
     */
    resourceGroupId?: string;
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
