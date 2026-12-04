import * as $dara from '@darabonba/typescript';
export declare class RemoveTagsFromResourceRequestTag extends $dara.Model {
    /**
     * @remarks
     * The key of the first tag to be removed. You can specify up to 5 tag key-value pairs at a time. TagKey cannot be empty, but TagValue can be empty.
     *
     * @example
     * key1
     */
    key?: string;
    /**
     * @remarks
     * The value of the first tag to be removed. You can specify up to 5 tag key-value pairs at a time. TagKey cannot be empty, but TagValue can be empty.
     *
     * @example
     * value1
     */
    value?: string;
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
export declare class RemoveTagsFromResourceRequest extends $dara.Model {
    tag?: RemoveTagsFromResourceRequestTag[];
    /**
     * @remarks
     * The client token that is used to ensure the idempotence of the request and prevent duplicate submissions. You can use the client to generate the value, but you must ensure that it is unique among different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
     *
     * @example
     * ETnLKlblzczshOTUbOCz****
     */
    clientToken?: string;
    /**
     * @remarks
     * The instance ID.
     *
     * This parameter is required.
     *
     * @example
     * rm-uf6wjk5****
     */
    DBInstanceId?: string;
    ownerAccount?: string;
    ownerId?: number;
    /**
     * @remarks
     * The region ID. You can call the DescribeRegions operation to query available region IDs.
     *
     * This parameter is required.
     *
     * @example
     * cn-hangzhou
     */
    regionId?: string;
    /**
     * @remarks
     * The ID of the resource group. You can call the ListResourceGroups operation to query the resource group ID.
     *
     * @example
     * rg-acfmy****
     */
    resourceGroupId?: string;
    resourceOwnerAccount?: string;
    resourceOwnerId?: number;
    /**
     * @remarks
     * The tags to be removed, including TagKey and TagValue. Format: {"key1":"value1"}. >TagKey cannot be empty, but TagValue can be empty.
     *
     * @example
     * {"key1":"value1"}
     */
    tags?: string;
    /**
     * @remarks
     * The ID of the proxy mode.
     *
     * @example
     * API
     */
    proxyId?: string;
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
