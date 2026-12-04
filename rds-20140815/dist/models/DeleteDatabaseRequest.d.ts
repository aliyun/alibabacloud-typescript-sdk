import * as $dara from '@darabonba/typescript';
export declare class DeleteDatabaseRequest extends $dara.Model {
    /**
     * @remarks
     * Instance ID of the instance. You can call the [DescribeDBInstances](https://help.aliyun.com/document_detail/610396.html) operation to query instance ID.
     *
     * This parameter is required.
     *
     * @example
     * rm-uf6wjk5****
     */
    DBInstanceId?: string;
    /**
     * @remarks
     * The name of the database.
     *
     * You cannot delete multiple databases at a time.
     *
     * This parameter is required.
     *
     * @example
     * testdb01
     */
    DBName?: string;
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
