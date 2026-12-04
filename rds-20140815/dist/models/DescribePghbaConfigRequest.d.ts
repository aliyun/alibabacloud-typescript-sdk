import * as $dara from '@darabonba/typescript';
export declare class DescribePGHbaConfigRequest extends $dara.Model {
    /**
     * @remarks
     * A reserved parameter. You do not need to configure this parameter.
     *
     * @example
     * 1
     */
    clientToken?: string;
    /**
     * @remarks
     * The instance ID. You can call DescribeDBInstances to obtain the instance ID.
     *
     * This parameter is required.
     *
     * @example
     * pgm-bp1lymyn1v3i****
     */
    DBInstanceId?: string;
    ownerAccount?: string;
    ownerId?: number;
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
