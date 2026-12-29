import * as $dara from '@darabonba/typescript';
export declare class UpdateIdentityProviderSCIMRequestBody extends $dara.Model {
    /**
     * @remarks
     * When switching methods, set this parameter to JIT or SCIM based on the conflict prompt. You must also pass syncEnabled=false and confirmation. Omit this parameter for normal disabling to retain existing users.
     *
     * @example
     * SCIM
     */
    clearSource?: string;
    /**
     * @remarks
     * Pass the summary from the conflict prompt only after confirming deletion. If the user set changes, you must confirm again. Submit the target configuration only after the cleanup task succeeds.
     *
     * @example
     * 0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
     */
    confirmation?: string;
    /**
     * @remarks
     * Do not set this parameter to true during CustomSSO initialization. You can only update this parameter later by calling UpdateIdentityProviderSCIM. Determine the result based on operationStatus.
     *
     * This parameter is required.
     */
    syncEnabled?: boolean;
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
export declare class UpdateIdentityProviderSCIMRequest extends $dara.Model {
    /**
     * @remarks
     * Submit business parameters as described in this operation. The body parameters of public APIs are mapped to backend wrappers by the gateway. Do not mix them with direct backend body wrappers.
     *
     * This parameter is required.
     */
    body?: UpdateIdentityProviderSCIMRequestBody;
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
