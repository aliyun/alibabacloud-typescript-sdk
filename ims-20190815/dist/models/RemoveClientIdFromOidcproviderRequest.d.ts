import * as $dara from '@darabonba/typescript';
export declare class RemoveClientIdFromOIDCProviderRequest extends $dara.Model {
    /**
     * @remarks
     * The specified client ID.
     *
     * Format: The value can contain letters, digits, and the following special characters: `.-_:/`. It cannot start with a special character.
     *
     * Length: The value can be up to 128 characters in length.
     *
     * The `ClientId` must be bound to the OIDC IdP specified by `OIDCProviderName`. If the client ID is not bound, call `CreateOIDCProvider` and set `ClientIds`, or call `AddClientIdToOIDCProvider` to bind the client ID.
     *
     * @example
     * 498469743454717****
     */
    clientId?: string;
    /**
     * @remarks
     * The name of the existing OIDC IdP to which the target `ClientId` is bound. If the OIDC IdP is not created or the client ID is not bound, call `CreateOIDCProvider` and set `ClientIds`, or call `AddClientIdToOIDCProvider`.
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
