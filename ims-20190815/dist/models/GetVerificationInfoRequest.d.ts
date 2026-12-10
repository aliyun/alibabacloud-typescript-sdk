import * as $dara from '@darabonba/typescript';
export declare class GetVerificationInfoRequest extends $dara.Model {
    /**
     * @remarks
     * The logon name of the Resource Access Management (RAM) user.
     *
     * This parameter is required. If you do not specify this parameter, the call fails and returns the error code `InvalidParameter.UserPrincipalName` (400).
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
