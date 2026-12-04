import * as $dara from '@darabonba/typescript';
export declare class CreateServiceLinkedRoleRequest extends $dara.Model {
    ownerId?: number;
    /**
     * @remarks
     * The region ID. You can call the DescribeRegions operation to query available regions.
     *
     * This parameter is required.
     *
     * @example
     * cn-hangzhou
     */
    regionId?: string;
    resourceOwnerAccount?: string;
    resourceOwnerId?: number;
    /**
     * @remarks
     * The service-linked role. Valid values:
     *
     * - **AliyunServiceRoleForRds**: the service-linked role for ApsaraDB RDS for MySQL.
     * - **AliyunServiceRoleForRdsPgsqlOnEcs**: the service-linked role for ApsaraDB RDS for PostgreSQL.
     * - **AliyunServiceRoleForRDSProxyOnEcs**: the service-linked role for the ApsaraDB RDS for PostgreSQL database proxy.
     *
     * This parameter is required.
     *
     * @example
     * AliyunServiceRoleForRdsPgsqlOnEcs
     */
    serviceLinkedRole?: string;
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
