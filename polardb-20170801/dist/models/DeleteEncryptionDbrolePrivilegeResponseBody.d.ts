import * as $dara from '@darabonba/typescript';
export declare class DeleteEncryptionDBRolePrivilegeResponseBody extends $dara.Model {
    /**
     * @remarks
     * The ID of the cluster.
     *
     * @example
     * pc-**************
     */
    DBClusterId?: string;
    /**
     * @remarks
     * The message returned for the request.
     * > If the request succeeds, this parameter returns `Successful`. If the request fails, an error message is returned, such as an error code.
     *
     * @example
     * Successful
     */
    message?: string;
    /**
     * @remarks
     * Id of the request
     *
     * @example
     * 24A1990B-4F6E-482B-B8CB-75C612******
     */
    requestId?: string;
    /**
     * @remarks
     * Indicates whether the request succeeded. Valid values:
     *
     * - **true**: The request succeeded.
     *
     * - **false**: The request failed.
     *
     * @example
     * true
     */
    success?: boolean;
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
