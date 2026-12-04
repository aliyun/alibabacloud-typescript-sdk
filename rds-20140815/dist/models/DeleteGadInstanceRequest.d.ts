import * as $dara from '@darabonba/typescript';
export declare class DeleteGadInstanceRequest extends $dara.Model {
    /**
     * @remarks
     * The ID of the ApsaraDB RDS global active database cluster to be deleted. You can call the DescribeGadInstances operation to query the ID.
     *
     * This parameter is required.
     *
     * @example
     * gad-rm-bp1npi2j8****
     */
    gadInstanceName?: string;
    /**
     * @remarks
     * The region ID of the central node of the cluster. You can call the DescribeGadInstances operation to query the region ID.
     *
     * @example
     * cn-hangzhou
     */
    regionId?: string;
    /**
     * @remarks
     * The ID of the resource group. You can call the DescribeDBInstanceAttribute operation to obtain the ID.
     *
     * @example
     * rg-acfmy****
     */
    resourceGroupId?: string;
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
