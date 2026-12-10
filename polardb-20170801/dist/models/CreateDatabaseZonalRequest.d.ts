import * as $dara from '@darabonba/typescript';
export declare class CreateDatabaseZonalRequest extends $dara.Model {
    /**
     * @remarks
     * The name of the account that is authorized to access the database.
     *
     * @example
     * testacc
     */
    accountName?: string;
    /**
     * @remarks
     * The permissions of the account. Valid values:
     *
     * - ReadWrite: read and write permissions.
     * - ReadOnly: read-only permissions.
     * - DMLOnly: DML-only permissions.
     * - DDLOnly: DDL-only permissions.
     * - ReadIndex: read-only and index permissions.
     *
     * Default value: ReadWrite.
     *
     * @example
     * ReadWrite
     */
    accountPrivilege?: string;
    /**
     * @remarks
     * The character set.
     *
     * This parameter is required.
     *
     * @example
     * utf8
     */
    characterSetName?: string;
    /**
     * @remarks
     * The client token that is used to ensure the idempotence of the request and prevent duplicate submissions. You can generate the value of this parameter on the client side. The value must be unique across different requests and is case-sensitive. It can contain a maximum of 64 ASCII characters.
     *
     * @example
     * 6000170000591aed949d0f54a343f1a4233c1e7d1c5c******
     */
    clientToken?: string;
    /**
     * @remarks
     * The locale setting used to specify the collation of the new database.
     *
     * @example
     * C
     */
    collate?: string;
    /**
     * @remarks
     * The locale setting used to specify the character classification of the database.
     *
     * @example
     * C
     */
    ctype?: string;
    /**
     * @remarks
     * The ID of the PolarDB on ENS edge cluster. Regular PolarDB cluster IDs are not supported.
     *
     * This parameter is required.
     *
     * @example
     * pc-**************
     */
    DBClusterId?: string;
    /**
     * @remarks
     * The description of the database. The description must meet the following requirements:
     *
     * - It cannot start with `http://` or `https://`.
     * - It must be 2 to 256 characters in length.
     *
     * @example
     * testdesc
     */
    DBDescription?: string;
    /**
     * @remarks
     * The name of the database. The name must meet the following requirements:
     *
     * - It can contain lowercase letters, digits, hyphens (-), and underscores (_).
     * - It must start with a letter and end with a letter or digit. It can be up to 64 characters in length.
     *
     * This parameter is required.
     *
     * @example
     * testDB
     */
    DBName?: string;
    ownerAccount?: string;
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
