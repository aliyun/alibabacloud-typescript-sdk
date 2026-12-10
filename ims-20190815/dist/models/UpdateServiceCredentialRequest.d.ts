import * as $dara from '@darabonba/typescript';
export declare class UpdateServiceCredentialRequest extends $dara.Model {
    /**
     * @remarks
     * The service credential ID.
     *
     * This parameter is required.
     *
     * @example
     * SC****************
     */
    serviceCredentialId?: string;
    /**
     * @remarks
     * The name of the service credential. The name must be 1 to 128 characters in length and can contain letters, digits, periods (.), hyphens (-), and underscores (_). You must specify at least one of Status and ServiceCredentialName.
     *
     * @example
     * yourServiceCredentialName
     */
    serviceCredentialName?: string;
    /**
     * @remarks
     * The status of the service credential. Valid values: Active and Inactive. You must specify at least one of Status and ServiceCredentialName.
     *
     * @example
     * Active
     */
    status?: string;
    /**
     * @remarks
     * The logon name of the RAM user. If you do not specify this parameter, the service credential of the current identity used to invoke the API is modified.
     *
     * @example
     * test@example.onaliyun.com
     */
    userPrincipalName?: string;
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
