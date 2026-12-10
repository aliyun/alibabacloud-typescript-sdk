import * as $dara from '@darabonba/typescript';
export declare class DescribeDBClusterEncryptionKeyRequest extends $dara.Model {
    /**
     * @remarks
     * The client token.
     *
     * @example
     * 6000170000591aed949d0f******************
     */
    clientToken?: string;
    /**
     * @remarks
     * The cluster ID.
     * > You can call the [DescribeDBClusters](https://help.aliyun.com/document_detail/98094.html) operation to query the details of all clusters under your account, including the cluster IDs.
     *
     * @example
     * pc-***
     */
    DBClusterId?: string;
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
