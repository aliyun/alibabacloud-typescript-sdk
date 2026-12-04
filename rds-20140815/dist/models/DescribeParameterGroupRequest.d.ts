import * as $dara from '@darabonba/typescript';
export declare class DescribeParameterGroupRequest extends $dara.Model {
    ownerId?: number;
    /**
     * @remarks
     * The ID of the parameter template. You can call the DescribeParameterGroups operation to query the ID of the parameter template.
     *
     * This parameter is required.
     *
     * @example
     * rpg-dp****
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
