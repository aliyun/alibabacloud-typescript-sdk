import * as $dara from '@darabonba/typescript';
export declare class GetIdentityProviderResponseBodyDataConfiguration extends $dara.Model {
    /**
     * @remarks
     * The SAML binding type, such as HTTP-Redirect or HTTP-POST. This parameter is required for manual configuration. The query returns the short name.
     *
     * @example
     * HTTP-Redirect
     */
    bindingType?: string;
    /**
     * @remarks
     * Required when manually filled in. It must be non-empty and no more than 2,048 characters. Existing configurations do not support replacement. It is different from our Entity ID queried by the SP.
     *
     * @example
     * https://idp.example.com/entity
     */
    entityId?: string;
    /**
     * @remarks
     * The actual upstream status. Valid values: Enabled and Disabled.
     *
     * @example
     * Enabled
     */
    jitProvisionStatus?: string;
    /**
     * @remarks
     * Required when manually filled in. It must be an absolute HTTPS URL and must not contain user credentials or fragments.
     *
     * @example
     * https://idp.example.com/sso
     */
    loginUrl?: string;
    /**
     * @remarks
     * The actual switch value. Valid values: Enabled and Disabled. This value is not equivalent to the expected loginEnabled value saved in AC.
     *
     * @example
     * Enabled
     */
    ssoStatus?: string;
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
export declare class GetIdentityProviderResponseBodyDataMetadata extends $dara.Model {
    /**
     * @remarks
     * The self-built application identifier used by WeCom.
     *
     * @example
     * 1000001
     */
    agentId?: string;
    /**
     * @remarks
     * The App ID of the Lark application. Required when the binding type is Feishu.
     *
     * @example
     * cli_exampleappid01
     */
    appId?: string;
    /**
     * @remarks
     * The AppKey of the DingTalk application. Required when the binding type is DingTalk.
     *
     * @example
     * dingexampleappkey01
     */
    appKey?: string;
    /**
     * @remarks
     * The SAML Binding URI in the historical metadata snapshot. For CustomSSO updates, use saml.bindingType.
     *
     * @example
     * urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect
     */
    binding?: string;
    /**
     * @remarks
     * The certificate string in the historical metadata snapshot. To edit the configuration, use saml.x509Certificates and do not submit the old metadata.
     *
     * @example
     * MIICwDCCAaigAwIBAgIULlsHLfcADyBax5ZtFlj+YGzZVo0wDQYJKoZIhvcNAQELBQAwGjEYMBYGA1UEAwwPaWRwLmV4YW1wbGUuY29tMB4XDTI2MDEwMTAwMDAwMFoXDTM2MDEwMTAwMDAwMFowGjEYMBYGA1UEAwwPaWRwLmV4YW1wbGUuY29tMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAto0DN0W1CrPRzK9QZ9A1aApb4Lg8oGlp2c0PbN3LokXe/HzwxCMXx65IDnrenttxzTwp9BgUnUN/3LRzWaOL2UQ/vNYNW9LFLkI1T64UPyI7eyi28YlALhb41xkYhEp7rz+MjqifBzVZeTDUxBYtbK2hAhbYEL1+udwsXEx0KB7xuQ/rbI2OKeqAEAD1tfYg7T/SM2wrXNYhx+o1HtchM4/0I8Okkk27JQ4y3ofzC5sTySmFF1Y7XcpSd+5WSyazedhkAieo8AB01DkJV6nnKfH8sH0EBsnH3FP8FhqCLrIeEkjX9B9OcIRLGjiZqx4u/ryW1QhMldnv+pFfNjWy/wIDAQABMA0GCSqGSIb3DQEBCwUAA4IBAQC1hSQG8AwtGOoX2gKBK4Hi5XBrBreij8WlLTUWld0FINQ0Rg84f/27CjDthywj6wgxCesCuOVFhpxQa1UacsP/Gcai1aKABtLWImcaWECRYK5gDkwhTMFKM9mXA26hH1l4v/UR2iTpEK9H78egC4W7bs2LDTpPryuaNKTqP2O0tMbNkAHB8yecz5LxHXnxadL9Egow25g2RClvpifWqDnuS9TSbKkIWLcPLjocJj2K9ILpBwhXiXi/BiSgyYTLiYvVvih9vX4s+hKGZNJc0j92YLiOHDF0XH1oxgdVjfTmRiedeb2VZJZElptD92z0AqFR7z2d5B+OqpPA2gjuMLV5
     */
    certificates?: string;
    /**
     * @remarks
     * The CorpId of the DingTalk enterprise. Required when the binding type is DingTalk.
     *
     * @example
     * dingexamplecorpid01
     */
    corpId?: string;
    /**
     * @remarks
     * Required when manually filled in. It must be non-empty and no more than 2,048 characters. Existing configurations do not support replacement. It is different from our Entity ID queried by the SP.
     *
     * @example
     * https://idp.example.com/entity
     */
    entityId?: string;
    /**
     * @remarks
     * Required when manually filled in. It must be an absolute HTTPS URL and must not contain user credentials or fragments.
     *
     * @example
     * https://idp.example.com/sso
     */
    loginUrl?: string;
    /**
     * @remarks
     * The HTTP or HTTPS address of the customer\"s self-built proxy, used to call WeCom APIs.
     *
     * @example
     * https://proxy.example.com
     */
    proxyUrl?: string;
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
export declare class GetIdentityProviderResponseBodyDataOidc extends $dara.Model {
    /**
     * @remarks
     * The absolute HTTPS URL required in manual mode. Do not specify this parameter in discovery mode.
     *
     * @example
     * https://idp.example.com/authorize
     */
    authorizationEndpoint?: string;
    /**
     * @remarks
     * The client authentication method. Default value: client_secret_post. If the value is none, PKCE must be enabled.
     *
     * @example
     * client_secret_post
     */
    clientAuthMethod?: string;
    /**
     * @remarks
     * The client identifier registered in the external IdP, which is different from the Matrix client. In-place replacement is not supported after configuration.
     *
     * @example
     * example-client
     */
    clientId?: string;
    /**
     * @remarks
     * The absolute HTTPS discovery endpoint. This parameter is mutually exclusive with manually specified endpoints.
     *
     * @example
     * https://idp.example.com/.well-known/openid-configuration
     */
    discoveryEndpoint?: string;
    /**
     * @remarks
     * The absolute HTTPS issuer of the external IdP. In-place replacement is not supported after configuration.
     *
     * @example
     * https://idp.example.com
     */
    issuer?: string;
    /**
     * @remarks
     * Disabled by default during initial configuration. If omitted during an update, the saved value is retained.
     */
    jitProvisionEnabled?: boolean;
    /**
     * @remarks
     * The absolute HTTPS URL required in manual mode. Do not specify this parameter in discovery mode.
     *
     * @example
     * https://idp.example.com/jwks
     */
    jwksUri?: string;
    /**
     * @remarks
     * Specifies whether PKCE is enabled. Default value: true. This parameter must be set to true when no client authentication is used.
     *
     * @example
     * true
     */
    pkceRequired?: boolean;
    /**
     * @remarks
     * The array of strings. The array must contain openid. Default values: openid, profile, and email.
     *
     * @example
     * ["openid","profile","email"]
     */
    scopes?: string[];
    /**
     * @remarks
     * The claim name in the ID token used to match the SCIM externalId. If omitted during initial configuration, the default value sub is used. If omitted during an update, the saved value is retained. For Azure, you can specify oid. The value must be non-empty and cannot contain whitespace characters. When you query oidc, the saved value is returned. When you query oidcConfiguration, the actual upstream value is returned, which may be empty.
     *
     * @example
     * oid
     */
    ssoMappingClaim?: string;
    /**
     * @remarks
     * The absolute HTTPS URL required in manual mode. Do not specify this parameter in discovery mode.
     *
     * @example
     * https://idp.example.com/token
     */
    tokenEndpoint?: string;
    /**
     * @remarks
     * The optional absolute HTTPS URL in manual mode. Do not specify this parameter in discovery mode.
     *
     * @example
     * https://idp.example.com/userinfo
     */
    userinfoEndpoint?: string;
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
export declare class GetIdentityProviderResponseBodyDataOidcConfiguration extends $dara.Model {
    /**
     * @remarks
     * The absolute HTTPS URL required in manual mode. Do not specify this parameter in discovery mode.
     *
     * @example
     * https://idp.example.com/authorize
     */
    authorizationEndpoint?: string;
    /**
     * @remarks
     * The client authentication method. Default value: client_secret_post. If the value is none, PKCE must be enabled.
     *
     * @example
     * client_secret_post
     */
    clientAuthMethod?: string;
    /**
     * @remarks
     * The client identifier registered in the external IdP, which is different from the Matrix client. In-place replacement is not supported after configuration.
     *
     * @example
     * example-client
     */
    clientId?: string;
    /**
     * @remarks
     * The absolute HTTPS discovery endpoint. This parameter is mutually exclusive with manually specified endpoints.
     *
     * @example
     * https://idp.example.com/.well-known/openid-configuration
     */
    discoveryEndpoint?: string;
    /**
     * @remarks
     * Indicates whether the client secret is saved. Only the existence status is returned, not the plaintext.
     *
     * @example
     * false
     */
    hasClientPrivateKey?: boolean;
    /**
     * @remarks
     * Indicates whether the client secret is saved. Only the existence status is returned, not the plaintext.
     *
     * @example
     * true
     */
    hasClientSecret?: boolean;
    /**
     * @remarks
     * The absolute HTTPS issuer of the external IdP. In-place replacement is not supported after configuration.
     *
     * @example
     * https://idp.example.com
     */
    issuer?: string;
    /**
     * @remarks
     * The actual upstream status. Valid values: Enabled and Disabled.
     *
     * @example
     * Enabled
     */
    jitProvisionStatus?: string;
    /**
     * @remarks
     * The absolute HTTPS URL required in manual mode. Do not specify this parameter in discovery mode.
     *
     * @example
     * https://idp.example.com/jwks
     */
    jwksUri?: string;
    /**
     * @remarks
     * Specifies whether PKCE is enabled. Default value: true. This parameter must be set to true when no client authentication is used.
     *
     * @example
     * true
     */
    pkceRequired?: boolean;
    /**
     * @remarks
     * The array of strings. The array must contain openid. Default values: openid, profile, and email.
     *
     * @example
     * ["openid","profile","email"]
     */
    scopes?: string[];
    /**
     * @remarks
     * The claim name in the ID token used to match the SCIM externalId. If omitted during initial configuration, the default value sub is used. If omitted during an update, the saved value is retained. For Azure, you can specify oid. The value must be non-empty and cannot contain whitespace characters. When you query oidc, the saved value is returned. When you query oidcConfiguration, the actual upstream value is returned, which may be empty.
     *
     * @example
     * oid
     */
    ssoMappingClaim?: string;
    /**
     * @remarks
     * The current upstream logon switch. Valid values: Enabled and Disabled.
     *
     * @example
     * Disabled
     */
    ssoStatus?: string;
    /**
     * @remarks
     * The absolute HTTPS URL required in manual mode. Do not specify this parameter in discovery mode.
     *
     * @example
     * https://idp.example.com/token
     */
    tokenEndpoint?: string;
    /**
     * @remarks
     * The optional absolute HTTPS URL in manual mode. Do not specify this parameter in discovery mode.
     *
     * @example
     * https://idp.example.com/userinfo
     */
    userinfoEndpoint?: string;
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
export declare class GetIdentityProviderResponseBodyDataSaml extends $dara.Model {
    /**
     * @remarks
     * The SAML binding type, such as HTTP-Redirect or HTTP-POST. This parameter is required for manual configuration. The query returns the short name.
     *
     * @example
     * HTTP-Redirect
     */
    bindingType?: string;
    /**
     * @remarks
     * Required when manually filled in. It must be non-empty and no more than 2,048 characters. Existing configurations do not support replacement. It is different from our Entity ID queried by the SP.
     *
     * @example
     * https://idp.example.com/entity
     */
    entityId?: string;
    /**
     * @remarks
     * Disabled by default during initial configuration. If omitted during an update, the saved value is retained.
     */
    jitProvisionEnabled?: boolean;
    /**
     * @remarks
     * Required when manually filled in. It must be an absolute HTTPS URL and must not contain user credentials or fragments.
     *
     * @example
     * https://idp.example.com/sso
     */
    loginUrl?: string;
    /**
     * @remarks
     * The list of IdP signing certificates. A non-empty array is required for manual configuration. Use PEM X.509 certificate text. The system validates the current validity period and allows a maximum of two certificates after deduplication.
     *
     * @example
     * ["-----BEGIN CERTIFICATE-----\\nMIICwDCCAaigAwIBAgIULlsHLfcADyBax5ZtFlj+YGzZVo0wDQYJKoZIhvcNAQEL\\nBQAwGjEYMBYGA1UEAwwPaWRwLmV4YW1wbGUuY29tMB4XDTI2MDEwMTAwMDAwMFoX\\nDTM2MDEwMTAwMDAwMFowGjEYMBYGA1UEAwwPaWRwLmV4YW1wbGUuY29tMIIBIjAN\\nBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAto0DN0W1CrPRzK9QZ9A1aApb4Lg8\\noGlp2c0PbN3LokXe/HzwxCMXx65IDnrenttxzTwp9BgUnUN/3LRzWaOL2UQ/vNYN\\nW9LFLkI1T64UPyI7eyi28YlALhb41xkYhEp7rz+MjqifBzVZeTDUxBYtbK2hAhbY\\nEL1+udwsXEx0KB7xuQ/rbI2OKeqAEAD1tfYg7T/SM2wrXNYhx+o1HtchM4/0I8Ok\\nkk27JQ4y3ofzC5sTySmFF1Y7XcpSd+5WSyazedhkAieo8AB01DkJV6nnKfH8sH0E\\nBsnH3FP8FhqCLrIeEkjX9B9OcIRLGjiZqx4u/ryW1QhMldnv+pFfNjWy/wIDAQAB\\nMA0GCSqGSIb3DQEBCwUAA4IBAQC1hSQG8AwtGOoX2gKBK4Hi5XBrBreij8WlLTUW\\nld0FINQ0Rg84f/27CjDthywj6wgxCesCuOVFhpxQa1UacsP/Gcai1aKABtLWImca\\nWECRYK5gDkwhTMFKM9mXA26hH1l4v/UR2iTpEK9H78egC4W7bs2LDTpPryuaNKTq\\nP2O0tMbNkAHB8yecz5LxHXnxadL9Egow25g2RClvpifWqDnuS9TSbKkIWLcPLjoc\\nJj2K9ILpBwhXiXi/BiSgyYTLiYvVvih9vX4s+hKGZNJc0j92YLiOHDF0XH1oxgdV\\njfTmRiedeb2VZJZElptD92z0AqFR7z2d5B+OqpPA2gjuMLV5\\n-----END CERTIFICATE-----"]
     */
    x509Certificates?: string[];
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
export declare class GetIdentityProviderResponseBodyDataSyncScope extends $dara.Model {
    /**
     * @remarks
     * When the mode is SelectedDepartments, this list must contain at least one non-empty department ID, which should be obtained from ListIdentityProviderDepartments. When the mode is AllAuthorized, pass an empty array or omit this parameter.
     *
     * @example
     * ["10001"]
     */
    departmentIds?: string[];
    /**
     * @remarks
     * The scope mode. Valid values:
     * - AllAuthorized: all authorized scope, limited by the application address book authorization.
     * - SelectedDepartments: selected departments and all their sub-departments.
     * When explicitly submitting syncScope, you must provide a valid mode, which is verified by the backend.
     *
     * @example
     * SelectedDepartments
     */
    mode?: string;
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
export declare class GetIdentityProviderResponseBodyData extends $dara.Model {
    /**
     * @remarks
     * The actual SAML configuration is read on demand only in GetIdentityProvider. SCIM queries and preparations return the actual received status and URLs.
     */
    configuration?: GetIdentityProviderResponseBodyDataConfiguration;
    /**
     * @remarks
     * The creation time in UTC format based on RFC 3339.
     *
     * @example
     * 2026-08-12T03:04:05Z
     */
    createdAt?: string;
    /**
     * @remarks
     * The event subscription callback URL. You must configure this URL in the application of the external identity provider to receive organization change events. An empty string is returned if the user pool is not yet activated.
     *
     * @example
     * http://auth.cn-hangzhou.agentteams.aliyuncs.com/roa/dingtalk/event/up-123456
     */
    eventSubscriptionCallbackUrl?: string;
    /**
     * @remarks
     * The type of the external identity provider. Valid values: DingTalk and Feishu.
     *
     * @example
     * DingTalk
     */
    identityProviderType?: string;
    /**
     * @remarks
     * The logon callback URL. You must configure this URL in the application of the external identity provider. An empty string is returned if the user pool is not yet activated.
     *
     * @example
     * https://signin-cn-hangzhou.aliyunagentid.com/up-123456/dingtalk/callback
     */
    loginCallbackUrl?: string;
    /**
     * @remarks
     * Specifies whether workspace users are allowed to log on through this external identity provider.
     */
    loginEnabled?: boolean;
    /**
     * @remarks
     * The application configuration of the external identity provider. Application secret configurations are not returned.
     */
    metadata?: GetIdentityProviderResponseBodyDataMetadata;
    /**
     * @remarks
     * The security summary of the expected configuration. Credentials are not included. The original SAML fields and meanings are retained.
     */
    oidc?: GetIdentityProviderResponseBodyDataOidc;
    /**
     * @remarks
     * The security summary queried in real time from AgentIdentity. Secrets and private keys are not included. This parameter can be empty when it is not configured or during unbinding.
     */
    oidcConfiguration?: GetIdentityProviderResponseBodyDataOidcConfiguration;
    /**
     * @remarks
     * Currently, only SAML is supported. This field may not be returned if no valid configuration is saved. Placeholder initialization with OIDC is not supported.
     *
     * @example
     * SAML
     */
    protocol?: string;
    /**
     * @remarks
     * The input supports either XML or complete manual entry. Queries return the standardized configuration and do not echo the original XML. This field can be omitted if not configured.
     */
    saml?: GetIdentityProviderResponseBodyDataSaml;
    /**
     * @remarks
     * The status. Valid values:
     * - CONFIGURED: the configuration is accepted and waiting for the user pool to be activated.
     * - SYNCING: organization members are being synchronized.
     * - SYNCED: organization member synchronization is completed.
     * - READY: the binding is effective.
     * - SYNC_FAILED: organization member synchronization failed.
     * - UPDATING: the configuration is being updated.
     * - UPDATE_FAILED: configuration update failed.
     * - DISCONNECTING: the binding is being disconnected.
     * - DISCONNECT_FAILED: disconnection failed.
     *
     * @example
     * READY
     */
    status?: string;
    /**
     * @remarks
     * Specifies whether organization member synchronization is enabled. If enabled, organization members are synchronized as workspace users by this external identity provider.
     */
    syncEnabled?: boolean;
    /**
     * @remarks
     * Follows the department-based synchronization scope definition. If omitted during creation, the default value is AllAuthorized, and the first vendor synchronization is determined by syncOnBind. If omitted or set to null during an update, the original value is retained. Updating and saving the scope does not automatically trigger a full synchronization.
     */
    syncScope?: GetIdentityProviderResponseBodyDataSyncScope;
    /**
     * @remarks
     * The time of the last modification in UTC format based on RFC 3339.
     *
     * @example
     * 2026-08-12T03:04:05Z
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
export declare class GetIdentityProviderResponseBody extends $dara.Model {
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
     * The binding details of the external identity provider.
     */
    data?: GetIdentityProviderResponseBodyData;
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
     * The response message. Returns an error description if the request fails.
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
