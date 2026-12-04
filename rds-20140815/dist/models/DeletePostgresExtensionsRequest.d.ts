import * as $dara from '@darabonba/typescript';
export declare class DeletePostgresExtensionsRequest extends $dara.Model {
    /**
     * @remarks
     * The client token that is used to ensure the idempotence of the request and prevent duplicate submissions. You can use the client to generate the value, but you must ensure that it is unique among different requests. The token can contain a maximum of 64 ASCII characters and cannot contain non-ASCII characters.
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
     * pgm-bp156o9ti493****
     */
    DBInstanceId?: string;
    /**
     * @remarks
     * The names of the databases where the extensions reside. Separate multiple database names with commas (,).
     *
     * This parameter is required.
     *
     * @example
     * test_db
     */
    DBNames?: string;
    /**
     * @remarks
     * The names of the extensions. Separate multiple extension names with commas (,).
     *
     * This parameter is required.
     *
     * @example
     * citext
     */
    extensions?: string;
    ownerAccount?: string;
    ownerId?: number;
    /**
     * @remarks
     * The ID of the resource group.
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
