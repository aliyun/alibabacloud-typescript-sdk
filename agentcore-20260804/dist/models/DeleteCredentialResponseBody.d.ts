import * as $dara from '@darabonba/typescript';
export declare class DeleteCredentialResponseBodyDataResourceRefs extends $dara.Model {
    /**
     * @remarks
     * The resource ID.
     *
     * @example
     * agent-xxxx
     */
    resourceId?: string;
    /**
     * @remarks
     * The resource name.
     *
     * @example
     * my-agent
     */
    resourceName?: string;
    /**
     * @remarks
     * The resource type.
     *
     * @example
     * agent
     */
    resourceType?: string;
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
export declare class DeleteCredentialResponseBodyData extends $dara.Model {
    /**
     * @remarks
     * The time when the credential was created. The time is in RFC 3339 format and UTC time zone.
     *
     * @example
     * 2026-08-12T03:04:05Z
     */
    createdAt?: string;
    /**
     * @remarks
     * The credential ID.
     *
     * @example
     * cred-123456
     */
    credentialId?: string;
    /**
     * @remarks
     * The desensitized credential metadata in JSON string format. The client secret is not returned for OAuth 2.0 credentials.
     *
     * @example
     * {"credentialProviderVendor":"AliyunOAuth2","clientId":"example-client-id"}
     */
    credentialMetadata?: string;
    /**
     * @remarks
     * The credential type. apiKey indicates an API key, mcpHeader indicates an MCP request header credential, and oauth2 indicates an OAuth 2.0 credential.
     *
     * @example
     * oauth2
     */
    credentialType?: string;
    /**
     * @remarks
     * The purpose description provided when the credential is created or updated.
     *
     * @example
     * Used to access the order query service
     */
    description?: string;
    /**
     * @remarks
     * The credential name. It must be unique within the workspace, contain only letters, digits, periods, underscores, and hyphens, and be 3 to 99 characters in length. Runtime reserved names cannot be used.
     *
     * @example
     * model-api-key
     */
    name?: string;
    /**
     * @remarks
     * The ID of the region to which the credential belongs.
     *
     * @example
     * cn-hangzhou
     */
    regionId?: string;
    /**
     * @remarks
     * The list of resources to which the credential can be applied.
     */
    resourceRefs?: DeleteCredentialResponseBodyDataResourceRefs[];
    /**
     * @remarks
     * The application scope of the credential resource.
     *
     * @example
     * ALL
     */
    resourceScope?: string;
    /**
     * @remarks
     * The time when the credential was last updated. The time is in RFC 3339 format and UTC time zone.
     *
     * @example
     * 2026-08-13T06:30:00Z
     */
    updatedAt?: string;
    /**
     * @remarks
     * The workspace ID.
     *
     * @example
     * ws-123456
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
export declare class DeleteCredentialResponseBody extends $dara.Model {
    /**
     * @remarks
     * The business status code.
     *
     * @example
     * SUCCESS
     */
    code?: string;
    /**
     * @remarks
     * The information about the deleted credential.
     */
    data?: DeleteCredentialResponseBodyData;
    /**
     * @remarks
     * The HTTP status code.
     *
     * @example
     * 200
     */
    httpStatusCode?: number;
    /**
     * @remarks
     * The response message. Returns an error description when the request fails.
     *
     * @example
     * success
     */
    message?: string;
    /**
     * @remarks
     * The request ID.
     *
     * @example
     * request-123456
     */
    requestId?: string;
    /**
     * @remarks
     * Indicates whether the request is successful.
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
