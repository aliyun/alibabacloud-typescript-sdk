import * as $dara from '@darabonba/typescript';
export declare class DeletePasskeyRequest extends $dara.Model {
    /**
     * @remarks
     * The ID of the passkey.
     *
     * This parameter is required. If you do not specify this parameter, the call fails and the `MissingPasskeyId` error code is returned.
     *
     * @example
     * PASSKEY-CuZjEHhWcr7GIQOMGvkS
     */
    passkeyId?: string;
    /**
     * @remarks
     * The logon name of the Resource Access Management (RAM) user.
     *
     * This parameter is required. If you do not specify this parameter, the call fails and the `MissingUserIdOrUserPrincipalName` error code is returned.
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
