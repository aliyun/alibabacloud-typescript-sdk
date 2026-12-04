import * as $dara from '@darabonba/typescript';
export declare class ModifyDBInstanceAutoUpgradeMinorVersionRequest extends $dara.Model {
    /**
     * @remarks
     * The minor version upgrade method for the instance. Valid values:
     * * **Auto**: Automatically upgrades the minor version.
     * * **Manual**: Does not automatically upgrade the minor version. The minor version is forcibly upgraded only when the current version is retired.
     *
     * This parameter is required.
     *
     * @example
     * Auto
     */
    autoUpgradeMinorVersion?: string;
    /**
     * @remarks
     * The client token that is used to ensure the idempotence of the request and prevent duplicate submissions. You can generate the value of this parameter on the client side. The value must be unique across different requests and can contain a maximum of 64 ASCII characters. The value cannot contain non-ASCII characters.
     *
     * @example
     * ETnLKlblzczshOTUbOCz****
     */
    clientToken?: string;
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
    ownerId?: number;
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
