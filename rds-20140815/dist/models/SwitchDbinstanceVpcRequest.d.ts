import * as $dara from '@darabonba/typescript';
export declare class SwitchDBInstanceVpcRequest extends $dara.Model {
    /**
     * @remarks
     * The instance ID. You can call the DescribeDBInstances operation to query the ID.
     *
     * This parameter is required.
     *
     * @example
     * rm-uf6wjk5****
     */
    DBInstanceId?: string;
    /**
     * @remarks
     * The private IP address of the instance. The IP address must fall within the CIDR block of the vSwitch specified by the **VSwitchId** parameter.
     * > You can call the DescribeVSwitches operation to query the CIDR block of the destination vSwitch.
     *
     * @example
     * 10.23.XX.XX
     */
    privateIpAddress?: string;
    resourceOwnerId?: number;
    /**
     * @remarks
     * The VPC ID.
     *
     * > The VPC must reside in the same region as the ApsaraDB RDS instance.
     *
     * This parameter is required.
     *
     * @example
     * vpc-uf6f7l4fg90****
     */
    VPCId?: string;
    /**
     * @remarks
     * The vSwitch ID.
     *
     * > The vSwitch must reside in the same zone as the ApsaraDB RDS instance.
     *
     * This parameter is required.
     *
     * @example
     * vsw-uf6adz52c2p****
     */
    vSwitchId?: string;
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
