import * as $dara from '@darabonba/typescript';
export declare class ListPasskeysRequest extends $dara.Model {
    /**
     * @remarks
     * The logon name of the RAM user. A user identifier is required when you call this operation. Specify this parameter when you use the parameters in this document. If this parameter is not provided, the operation returns `MissingUserIdOrUserPrincipalName`.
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
