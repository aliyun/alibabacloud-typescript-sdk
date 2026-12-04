import * as $dara from '@darabonba/typescript';
export declare class DescribeDBInstanceIPArrayListRequest extends $dara.Model {
    /**
     * @remarks
     * Instance ID of the instance. You can call the DescribeDBInstances operation to query instance ID.
     *
     * This parameter is required.
     *
     * @example
     * rm-uf6wjk5****
     */
    DBInstanceId?: string;
    ownerAccount?: string;
    resourceOwnerId?: number;
    /**
     * @remarks
     * The network type of the whitelist. Valid values:
     * * **Classic**: classic network in enhanced whitelist mode
     * * **VPC**: VPC in enhanced whitelist mode
     * * **MIX**: standard whitelist mode
     *
     * By default, the IP addresses in the whitelists of all network types are returned.
     *
     * @example
     * VPC
     */
    whitelistNetworkType?: string;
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
