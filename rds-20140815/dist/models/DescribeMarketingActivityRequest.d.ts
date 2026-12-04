import * as $dara from '@darabonba/typescript';
export declare class DescribeMarketingActivityRequest extends $dara.Model {
    /**
     * @remarks
     * The Alibaba Cloud account ID.
     *
     * This parameter is required.
     *
     * @example
     * 20725049
     */
    aliUid?: number;
    /**
     * @remarks
     * The business ID. Valid values:
     * - 26842: Chinese mainland.
     * - 26888: International.
     *
     * @example
     * 26842
     */
    bid?: string;
    /**
     * @remarks
     * The client token that is used to ensure the idempotence of the request and prevent duplicate submissions. You can generate the value of this parameter on the client side. The value must be unique across different requests and can be up to 64 ASCII characters in length. It cannot contain non-ASCII characters.
     *
     * @example
     * ETnLKlblzczshOTUbOCzxxxxxxx
     */
    clientToken?: string;
    ownerId?: number;
    /**
     * @remarks
     * The region ID. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/26243.html) operation to query the region ID.
     *
     * This parameter is required.
     *
     * @example
     * cn-hangzhou
     */
    regionId?: string;
    /**
     * @remarks
     * The resource group ID.
     *
     * @example
     * rg-acfmy*****
     */
    resourceGroupId?: string;
    resourceOwnerAccount?: string;
    resourceOwnerId?: number;
    /**
     * @remarks
     * The product name.
     *
     * This parameter is required.
     *
     * @example
     * series
     */
    upgradeCode?: string;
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
