import * as $dara from '@darabonba/typescript';
export declare class RebuildDBInstanceRequest extends $dara.Model {
    /**
     * @remarks
     * The ID of the instance in the dedicated cluster.
     *
     * This parameter is required.
     *
     * @example
     * rm-uf6wjk5xxxxxxx
     */
    DBInstanceId?: string;
    /**
     * @remarks
     * The ID of the dedicated cluster. You can call the DescribeDedicatedHostGroups operation to obtain the dedicated cluster ID.
     *
     * This parameter is required.
     *
     * @example
     * dhg-4nxxxxxxx
     */
    dedicatedHostGroupId?: string;
    /**
     * @remarks
     * The ID of the host on which you want to rebuild the secondary instance. If you do not specify this parameter, the system preferentially rebuilds the secondary instance on the original host. If the original host does not have sufficient storage space, the system selects a host that does not contain the primary instance. If sufficient storage space is still unavailable, an insufficient storage space error is returned.
     *
     * @example
     * i-bpxxxxxxx
     */
    dedicatedHostId?: string;
    ownerId?: number;
    /**
     * @remarks
     * The type of the secondary instance that you want to rebuild. Valid values:
     * * **FOLLOWER**: secondary node.
     * * **LOG**: log node.
     *
     * @example
     * FOLLOWER
     */
    rebuildNodeType?: string;
    /**
     * @remarks
     * The region ID. You can call the DescribeRegions operation to obtain the region ID.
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
