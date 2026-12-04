import * as $dara from '@darabonba/typescript';
export declare class SwitchDBInstanceNetTypeRequest extends $dara.Model {
    /**
     * @remarks
     * The client token that is used to ensure the idempotence of the request. You can use the client to generate the value, and you must ensure that the value is unique across different requests. The value can contain a maximum of 64 ASCII characters and cannot contain non-ASCII characters.
     *
     * @example
     * ETnLKlblzczshOTUbOCz****
     */
    clientToken?: string;
    /**
     * @remarks
     * The prefix of the custom endpoint. The prefix must be 8 to 64 characters in length and can contain letters and digits. It must start with a lowercase letter. The complete endpoint is in the following format: Prefix.EngineName.rds.aliyuncs.com. Example: test1234.mysql.rds.aliyuncs.com.
     *
     * This parameter is required.
     *
     * @example
     * new****
     */
    connectionStringPrefix?: string;
    /**
     * @remarks
     * The type of the endpoint. Valid values:
     * * **Normal**: regular endpoint
     * * **ReadWriteSplitting**: read/write splitting connection
     *
     * By default, all endpoints are returned.
     *
     * @example
     * Normal
     */
    connectionStringType?: string;
    /**
     * @remarks
     * Instance ID of the instance. You can call the DescribeDBInstances operation to query instance ID.
     *
     * This parameter is required.
     *
     * @example
     * rm-bp1****
     */
    DBInstanceId?: string;
    ownerAccount?: string;
    ownerId?: number;
    /**
     * @remarks
     * The port number. Valid values: **3001 to 3999**.
     *
     * @example
     * 3306
     */
    port?: string;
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
