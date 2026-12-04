import * as $dara from '@darabonba/typescript';
export declare class DescribeDBInstancesByPerformanceRequestTag extends $dara.Model {
    /**
     * @remarks
     * The key of Tag 1 used to query instances.
     *
     * @example
     * key1
     */
    key?: string;
    /**
     * @remarks
     * The value of Tag 1 used to query instances.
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
export declare class DescribeDBInstancesByPerformanceRequest extends $dara.Model {
    tag?: DescribeDBInstancesByPerformanceRequestTag[];
    /**
     * @remarks
     * The client token that is used to ensure the idempotence of the request and prevent duplicate submissions. You can generate the value of this parameter on the client side. The value must be unique across different requests and can be up to 64 ASCII characters in length. It cannot contain non-ASCII characters.
     *
     * @example
     * ETnLKlblzczshOTUbOCzxxxxxx
     */
    clientToken?: string;
    /**
     * @remarks
     * The instance ID.
     *
     * @example
     * rm-uf6wjk5xxxxxx
     */
    DBInstanceId?: string;
    ownerAccount?: string;
    ownerId?: number;
    /**
     * @remarks
     * The page number. Valid values: greater than 0 and up to the maximum integer value.
     *
     * Default value: **1**.
     *
     * @example
     * 1
     */
    pageNumber?: number;
    /**
     * @remarks
     * The number of entries per page. Valid values: **5** to **100**.
     *
     * Default value: **30**.
     *
     * @example
     * 30
     */
    pageSize?: number;
    /**
     * @remarks
     * The region ID. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/610399.html) operation to query region IDs.
     *
     * @example
     * cn-hangzhou
     */
    regionId?: string;
    /**
     * @remarks
     * The ID of the resource group.
     *
     * @example
     * rg-acfmy*****
     */
    resourceGroupId?: string;
    resourceOwnerAccount?: string;
    resourceOwnerId?: number;
    /**
     * @remarks
     * The sort key.
     *
     * @example
     * CPU_Usage
     */
    sortKey?: string;
    /**
     * @remarks
     * The sorting method.
     *
     * @example
     * ASC
     */
    sortMethod?: string;
    /**
     * @remarks
     * The tags used to query instances, including the tag key and tag value. Format: `{"key1":"value1"}`.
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
