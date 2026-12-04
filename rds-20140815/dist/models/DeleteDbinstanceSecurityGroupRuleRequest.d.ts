import * as $dara from '@darabonba/typescript';
export declare class DeleteDBInstanceSecurityGroupRuleRequest extends $dara.Model {
    /**
     * @remarks
     * The client token that is used to ensure the idempotence of the request and prevent duplicate submissions. You can use the client to generate the token, but you must ensure that the token is unique across different requests. The token can contain a maximum of 64 ASCII characters and cannot contain non-ASCII characters.
     *
     * @example
     * ETnLKlblzczshOTUbOC******
     */
    clientToken?: string;
    /**
     * @remarks
     * The instance ID. You can call the [DescribeDBInstances](https://help.aliyun.com/document_detail/2628785.html) operation to query the instance ID.
     *
     * This parameter is required.
     *
     * @example
     * rm-bp15i4hn07r******
     */
    DBInstanceId?: string;
    ownerAccount?: string;
    ownerId?: string;
    /**
     * @remarks
     * The resource group ID.
     *
     * @example
     * rg-acfmy****
     */
    resourceGroupId?: string;
    resourceOwnerAccount?: string;
    resourceOwnerId?: number;
    /**
     * @remarks
     * The security group rule IDs. You can call the [DescribeDBInstanceSecurityGroupRule](https://help.aliyun.com/document_detail/2834044.html) operation to query the security group rule IDs.
     *
     * This parameter is required.
     *
     * @example
     * sgr-2ze17u******
     */
    securityGroupRuleIds?: string;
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
