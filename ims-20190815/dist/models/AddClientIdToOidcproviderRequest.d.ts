import * as $dara from '@darabonba/typescript';
export declare class AddClientIdToOIDCProviderRequest extends $dara.Model {
    /**
     * @remarks
     * The specified client ID.
     *
     * Format: The value can contain letters, digits, and the following special characters: `.-_:/`. It cannot start with a special character.
     *
     * Length: up to 128 characters.
     *
     * @example
     * 598469743454717****
     */
    clientId?: string;
    /**
     * @remarks
     * The name of the OIDC IdP.
     *
     * @example
     * TestOIDCProvider
     */
    OIDCProviderName?: string;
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
