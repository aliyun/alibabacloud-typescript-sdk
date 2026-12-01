import * as $dara from '@darabonba/typescript';
export declare class UpdateContextDatabaseSyncConnectionRequest extends $dara.Model {
    /**
     * @remarks
     * The idempotency token.
     *
     * @example
     * sync-connection-20260923-001
     */
    clientToken?: string;
    /**
     * @remarks
     * The connection ID, which is a system-generated UUID.
     *
     * This parameter is required.
     *
     * @example
     * 550e8400-e29b-41d4-a716-446655440000
     */
    connectionId?: string;
    /**
     * @remarks
     * The display name.
     *
     * @example
     * R&D team DingTalk datasource
     */
    displayName?: string;
    /**
     * @remarks
     * The connection-level additional egress whitelist. Pass an empty array to clear the user configuration. Elements must be bare HTTPS origins without paths, query parameters, or fragments. A maximum of 20 elements are allowed, and the host must resolve to a public IP address. The origins are merged back into the SourceDomain origins upon saving. You must specify at least one of this field and DisplayName. This field can be modified only when the plugin supports UserEgressAllowlist.
     */
    egressAllowlist?: string[];
    /**
     * @remarks
     * The workspace ID.
     *
     * This parameter is required.
     *
     * @example
     * ws-as1llqmkol****
     */
    workspaceId?: string;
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
