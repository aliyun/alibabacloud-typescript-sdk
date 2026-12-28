import * as $dara from '@darabonba/typescript';
export declare class GetMcpResponseBodyDataAppliedVirtualConfigSourcesTools extends $dara.Model {
    /**
     * @remarks
     * Required for virtual MCP: the SHA-256 definition digest returned by ListMcpTools or validation results.
     *
     * @example
     * e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
     */
    expectedDigest?: string;
    /**
     * @remarks
     * Required for virtual MCP: the source tool name.
     *
     * @example
     * get-current-time
     */
    name?: string;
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
export declare class GetMcpResponseBodyDataAppliedVirtualConfigSources extends $dara.Model {
    /**
     * @remarks
     * Required for virtual MCP: the source MCP ID of the current workspace.
     *
     * @example
     * mcp-server-source-1
     */
    mcpServerId?: string;
    /**
     * @remarks
     * Required for virtual MCP: the manually selected tools. At least one tool must be selected per source, and up to 100 tools can be selected across all sources.
     */
    tools?: GetMcpResponseBodyDataAppliedVirtualConfigSourcesTools[];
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
export declare class GetMcpResponseBodyDataAppliedVirtualConfig extends $dara.Model {
    /**
     * @remarks
     * The source MCPs selected by the virtual MCP.
     */
    sources?: GetMcpResponseBodyDataAppliedVirtualConfigSources[];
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
export declare class GetMcpResponseBodyDataAuthCodePackage extends $dara.Model {
    /**
     * @remarks
     * The API key used to authenticate the MCP caller.
     *
     * @example
     * example-api-key
     */
    apiKey?: string;
    /**
     * @remarks
     * The name of the request header that carries the API Key.
     *
     * @example
     * X-API-Key
     */
    headerName?: string;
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
export declare class GetMcpResponseBodyDataAuthDirectProxy extends $dara.Model {
    /**
     * @remarks
     * The name.
     *
     * @example
     * mcp-example
     */
    name?: string;
    /**
     * @remarks
     * The value of the authentication parameter.
     *
     * @example
     * example-credential
     */
    value?: string;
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
export declare class GetMcpResponseBodyDataAuthHttpToMcp extends $dara.Model {
    /**
     * @remarks
     * The authentication credential.
     *
     * @example
     * example-credential
     */
    credential?: string;
    /**
     * @remarks
     * The authentication scheme ID.
     *
     * @example
     * mcp-1234567890abcdef
     */
    id?: string;
    /**
     * @remarks
     * The name.
     *
     * @example
     * mcp-example
     */
    name?: string;
    /**
     * @remarks
     * The location of the credential.
     *
     * @example
     * header
     */
    position?: string;
    /**
     * @remarks
     * The type.
     *
     * @example
     * basic
     */
    type?: string;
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
export declare class GetMcpResponseBodyDataAuth extends $dara.Model {
    /**
     * @remarks
     * The authentication method for direct connection.
     *
     * @example
     * OAUTH2
     */
    authenticationType?: string;
    /**
     * @remarks
     * The caller API Key authentication configuration for code deployment MCP.
     */
    codePackage?: GetMcpResponseBodyDataAuthCodePackage;
    /**
     * @remarks
     * The authentication configuration for direct proxy.
     */
    directProxy?: GetMcpResponseBodyDataAuthDirectProxy;
    /**
     * @remarks
     * Specifies whether the configuration is enabled.
     */
    enabled?: boolean;
    /**
     * @remarks
     * The list of HTTP-to-MCP authentication configurations.
     */
    httpToMcp?: GetMcpResponseBodyDataAuthHttpToMcp[];
    /**
     * @remarks
     * The ID of the OAuth2 credential.
     *
     * @example
     * cred-123456789d3c4efbbc7db5677856744a
     */
    oauth2CredentialId?: string;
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
export declare class GetMcpResponseBodyDataDeploymentConfigAccessControl extends $dara.Model {
    /**
     * @remarks
     * The AgentCore credential referenced when the mode is CREDENTIAL.
     *
     * @example
     * credential-id
     *
     * @deprecated
     */
    credentialId?: string;
    /**
     * @remarks
     * Specifies whether to enable entry access control.
     *
     * @deprecated
     */
    enabled?: boolean;
    /**
     * @remarks
     * The access control mode. ANONYMOUS indicates anonymous access. CREDENTIAL indicates the use of AgentCore access credentials.
     *
     * @example
     * CREDENTIAL
     *
     * @deprecated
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
export declare class GetMcpResponseBodyDataDeploymentConfigAgentIdentityConfiguration extends $dara.Model {
    /**
     * @remarks
     * Specifies whether to enable authorization.
     */
    authorizationEnabled?: boolean;
    /**
     * @remarks
     * The credential provider ARN.
     *
     * @example
     * acs:agentidentity:cn-hangzhou:1234567890123456:provider/example
     */
    credentialProviderArn?: string;
    /**
     * @remarks
     * The credential provider type.
     *
     * @example
     * oauth2
     */
    credentialProviderType?: string;
    /**
     * @remarks
     * Specifies whether to enable agent identity.
     */
    enabled?: boolean;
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
export declare class GetMcpResponseBodyDataDeploymentConfigCodeConfiguration extends $dara.Model {
    /**
     * @remarks
     * The temporary code package token returned by GetMcpCodePackageUploadUrl. It is used to create or update a code deployment after a presigned upload is completed.
     *
     * @example
     * upload-token
     */
    codePackageToken?: string;
    /**
     * @remarks
     * The complete startup command, passed sequentially by parameter boundaries. For example, when using supergateway to start a stdio MCP, pass supergateway, --stdio, the complete subcommand, and the remaining parameters.
     */
    command?: string[];
    /**
     * @remarks
     * The runtime environment for the code package, such as python3.13, nodejs22, or java17.
     *
     * @example
     * python3.13
     */
    language?: string;
    /**
     * @remarks
     * The name of the customer-owned OSS bucket.
     *
     * @example
     * agentcore-my-bucket-hz
     */
    ossBucketName?: string;
    /**
     * @remarks
     * The object key of the code package in the customer-owned OSS bucket.
     *
     * @example
     * mcp/releases/server-v1.zip
     */
    ossObjectName?: string;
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
export declare class GetMcpResponseBodyDataDeploymentConfigContainerConfigurationRegistryConfigAuthConfig extends $dara.Model {
    /**
     * @remarks
     * The password for the image registry.
     *
     * @example
     * example-password
     */
    password?: string;
    /**
     * @remarks
     * The username for the image registry.
     *
     * @example
     * puller
     */
    userName?: string;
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
export declare class GetMcpResponseBodyDataDeploymentConfigContainerConfigurationRegistryConfigCertConfig extends $dara.Model {
    /**
     * @remarks
     * Specifies whether to skip certificate verification.
     *
     * @example
     * false
     */
    insecure?: boolean;
    /**
     * @remarks
     * The root certificate.
     *
     * @example
     * LS0tLS1CRUdJTi...
     */
    rootCaCertBase64?: string;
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
export declare class GetMcpResponseBodyDataDeploymentConfigContainerConfigurationRegistryConfigNetworkConfig extends $dara.Model {
    /**
     * @remarks
     * The ID of the security group.
     *
     * @example
     * sg-example
     */
    securityGroupId?: string;
    /**
     * @remarks
     * The ID of the vSwitch.
     *
     * @example
     * vsw-example
     */
    vSwitchId?: string;
    /**
     * @remarks
     * VPC ID
     *
     * @example
     * vpc-example
     */
    vpcId?: string;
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
export declare class GetMcpResponseBodyDataDeploymentConfigContainerConfigurationRegistryConfig extends $dara.Model {
    /**
     * @remarks
     * The authentication configuration for the image registry.
     */
    authConfig?: GetMcpResponseBodyDataDeploymentConfigContainerConfigurationRegistryConfigAuthConfig;
    /**
     * @remarks
     * The certificate configuration for the image registry.
     */
    certConfig?: GetMcpResponseBodyDataDeploymentConfigContainerConfigurationRegistryConfigCertConfig;
    /**
     * @remarks
     * The network configuration for pulling images.
     */
    networkConfig?: GetMcpResponseBodyDataDeploymentConfigContainerConfigurationRegistryConfigNetworkConfig;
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
export declare class GetMcpResponseBodyDataDeploymentConfigContainerConfiguration extends $dara.Model {
    /**
     * @remarks
     * The ID of the ACR instance.
     *
     * @example
     * cri-example
     */
    acrInstanceId?: string;
    /**
     * @remarks
     * The startup command.
     */
    command?: string[];
    /**
     * @remarks
     * The entrypoint arguments for the container.
     */
    entrypoint?: string[];
    /**
     * @remarks
     * The address of the container image.
     *
     * @example
     * registry.cn-hangzhou.aliyuncs.com/example/mcp:1.0.0
     */
    image?: string;
    /**
     * @remarks
     * The type of the image registry.
     *
     * @example
     * ACR
     */
    imageRegistryType?: string;
    /**
     * @remarks
     * The MCP runtime mode. Custom containers must currently expose the standard MCP themselves. The value is SELF_HOSTED.
     *
     * @example
     * SELF_HOSTED
     */
    mcpRuntimeMode?: string;
    /**
     * @remarks
     * The configuration of the custom image registry.
     */
    registryConfig?: GetMcpResponseBodyDataDeploymentConfigContainerConfigurationRegistryConfig;
    /**
     * @remarks
     * The container source type. Currently, this value is fixed as CONTAINER_IMAGE.
     *
     * @example
     * CONTAINER_IMAGE
     */
    sourceType?: string;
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
export declare class GetMcpResponseBodyDataDeploymentConfigHookConfigurationHooks extends $dara.Model {
    /**
     * @remarks
     * The hook API version.
     *
     * @example
     * 1.0
     */
    apiVersion?: string;
    /**
     * @remarks
     * The hook description.
     *
     * @example
     * Log MCP tool invocation
     */
    description?: string;
    /**
     * @remarks
     * Specifies whether to enable the hook.
     */
    enabled?: boolean;
    /**
     * @remarks
     * The hook event.
     *
     * @example
     * PRE_CALL_TOOL
     */
    event?: string;
    /**
     * @remarks
     * The hook request headers.
     */
    headers?: {
        [key: string]: string;
    };
    /**
     * @remarks
     * The hook timeout in milliseconds.
     *
     * @example
     * 3000
     */
    timeout?: number;
    /**
     * @remarks
     * The hook callback URL.
     *
     * @example
     * https://example.com/mcp-hook
     */
    url?: string;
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
export declare class GetMcpResponseBodyDataDeploymentConfigHookConfiguration extends $dara.Model {
    /**
     * @remarks
     * Executes the PRE_LIST_TOOLS, PRE_CALL_TOOL, POST_LIST_TOOLS, and POST_CALL_TOOL hooks in the order of the array.
     */
    hooks?: GetMcpResponseBodyDataDeploymentConfigHookConfigurationHooks[];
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
export declare class GetMcpResponseBodyDataDeploymentConfigLogConfiguration extends $dara.Model {
    /**
     * @remarks
     * Specifies whether to collect instance metrics.
     */
    enableInstanceMetrics?: boolean;
    /**
     * @remarks
     * Specifies whether to collect request metrics.
     */
    enableRequestMetrics?: boolean;
    /**
     * @remarks
     * The start rule for Function Compute log splitting.
     *
     * @example
     * DefaultRegex
     */
    logBeginRule?: string;
    /**
     * @remarks
     * The name of the Logstore.
     *
     * @example
     * mcp-logs
     */
    logstore?: string;
    /**
     * @remarks
     * The name of the Log Service project.
     *
     * @example
     * agentcore-mcp-logs
     */
    project?: string;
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
export declare class GetMcpResponseBodyDataDeploymentConfigMcpConfiguration extends $dara.Model {
    /**
     * @remarks
     * The MCP endpoint path, such as /mcp or /sse.
     *
     * @example
     * /mcp
     */
    endpointPath?: string;
    /**
     * @remarks
     * The maximum number of concurrent sessions per instance. Currently fixed at 1.
     *
     * @example
     * 1
     */
    sessionConcurrencyPerInstance?: number;
    /**
     * @remarks
     * The session idle timeout, in seconds. Default value: 1800.
     *
     * @example
     * 1800
     */
    sessionIdleTimeoutSeconds?: number;
    /**
     * @remarks
     * The maximum session lifetime, in seconds. Default value: 21600.
     *
     * @example
     * 21600
     */
    sessionMaxLifetimeSeconds?: number;
    /**
     * @remarks
     * The session mode.
     *
     * @example
     * STATEFUL
     */
    sessionMode?: string;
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
export declare class GetMcpResponseBodyDataDeploymentConfigNasConfigurationMountPoints extends $dara.Model {
    /**
     * @remarks
     * Specifies whether to enable TLS.
     */
    enableTls?: boolean;
    /**
     * @remarks
     * The local mount directory.
     *
     * @example
     * /mnt/data
     */
    mountDir?: string;
    /**
     * @remarks
     * The NAS server address.
     *
     * @example
     * example.cn-hangzhou.nas.aliyuncs.com
     */
    serverAddr?: string;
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
export declare class GetMcpResponseBodyDataDeploymentConfigNasConfiguration extends $dara.Model {
    /**
     * @remarks
     * The group ID.
     *
     * @example
     * 1000
     */
    groupId?: number;
    /**
     * @remarks
     * The list of NAS mount points.
     */
    mountPoints?: GetMcpResponseBodyDataDeploymentConfigNasConfigurationMountPoints[];
    /**
     * @remarks
     * The user ID.
     *
     * @example
     * 1000
     */
    userId?: number;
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
export declare class GetMcpResponseBodyDataDeploymentConfigNetworkConfiguration extends $dara.Model {
    /**
     * @remarks
     * The network mode.
     *
     * @example
     * PUBLIC
     */
    networkMode?: string;
    /**
     * @remarks
     * The ID of the security group.
     *
     * @example
     * sg-example
     */
    securityGroupId?: string;
    /**
     * @remarks
     * The list of vSwitch IDs.
     */
    vSwitchIds?: string[];
    /**
     * @remarks
     * The VPC ID.
     *
     * @example
     * vpc-example
     */
    vpcId?: string;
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
export declare class GetMcpResponseBodyDataDeploymentConfigOssMountConfigurationMountPoints extends $dara.Model {
    /**
     * @remarks
     * The name of the OSS bucket.
     *
     * @example
     * example-bucket
     */
    bucketName?: string;
    /**
     * @remarks
     * The OSS bucket path.
     *
     * @example
     * /data
     */
    bucketPath?: string;
    /**
     * @remarks
     * The OSS endpoint.
     *
     * @example
     * https://oss-cn-hangzhou.aliyuncs.com
     */
    endpoint?: string;
    /**
     * @remarks
     * The local mount directory.
     *
     * @example
     * /mnt/data
     */
    mountDir?: string;
    /**
     * @remarks
     * Specifies whether the mount point is read-only.
     */
    readOnly?: boolean;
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
export declare class GetMcpResponseBodyDataDeploymentConfigOssMountConfiguration extends $dara.Model {
    /**
     * @remarks
     * The list of OSS mount points.
     */
    mountPoints?: GetMcpResponseBodyDataDeploymentConfigOssMountConfigurationMountPoints[];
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
export declare class GetMcpResponseBodyDataDeploymentConfigParameterTransformConfiguration extends $dara.Model {
    /**
     * @remarks
     * Specifies whether to enable parameter transformation and result enhancement.
     */
    enabled?: boolean;
    /**
     * @remarks
     * The reserved reference for the parameter transformation and result enhancement rule set.
     *
     * @example
     * rules-1
     */
    ruleSetId?: string;
    /**
     * @remarks
     * The transformation rule version.
     *
     * @example
     * 1.0
     */
    version?: string;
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
export declare class GetMcpResponseBodyDataDeploymentConfigProxyConfiguration extends $dara.Model {
    /**
     * @remarks
     * Specifies whether to enable the MCP proxy.
     */
    enabled?: boolean;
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
export declare class GetMcpResponseBodyDataDeploymentConfigRuntimeConfiguration extends $dara.Model {
    /**
     * @remarks
     * The CPU size, in cores. Default value: 0.25.
     *
     * @example
     * 0.25
     */
    cpu?: number;
    /**
     * @remarks
     * The ephemeral disk size, in MB. Valid values: 512 and 10240.
     *
     * @example
     * 512
     */
    diskSize?: number;
    /**
     * @remarks
     * The environment variables.
     */
    environmentVariables?: {
        [key: string]: string;
    };
    /**
     * @remarks
     * The ARN of the RAM role used by user code to access downstream Alibaba Cloud resources.
     *
     * @example
     * acs:ram::1234567890123456:role/agentcore-mcp-execution
     */
    executionRoleArn?: string;
    /**
     * @remarks
     * The maximum number of concurrent requests per instance. Default value: 200.
     *
     * @example
     * 200
     */
    instanceConcurrency?: number;
    /**
     * @remarks
     * The memory size, in MB. Default value: 512.
     *
     * @example
     * 512
     */
    memory?: number;
    /**
     * @remarks
     * The service port. Default value: 9000.
     *
     * @example
     * 9000
     */
    port?: number;
    /**
     * @remarks
     * The function timeout period, in seconds. Default value: 300.
     *
     * @example
     * 300
     */
    timeout?: number;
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
export declare class GetMcpResponseBodyDataDeploymentConfig extends $dara.Model {
    /**
     * @remarks
     * The MCP entry access control.
     *
     * @deprecated
     */
    accessControl?: GetMcpResponseBodyDataDeploymentConfigAccessControl;
    /**
     * @remarks
     * The agent identity configuration.
     */
    agentIdentityConfiguration?: GetMcpResponseBodyDataDeploymentConfigAgentIdentityConfiguration;
    /**
     * @remarks
     * The artifact type. Code indicates a ZIP code package. Container indicates a custom container.
     *
     * @example
     * Code
     */
    artifactType?: string;
    /**
     * @remarks
     * The code package configuration.
     */
    codeConfiguration?: GetMcpResponseBodyDataDeploymentConfigCodeConfiguration;
    /**
     * @remarks
     * The custom container configuration.
     */
    containerConfiguration?: GetMcpResponseBodyDataDeploymentConfigContainerConfiguration;
    /**
     * @remarks
     * The hook configuration.
     */
    hookConfiguration?: GetMcpResponseBodyDataDeploymentConfigHookConfiguration;
    /**
     * @remarks
     * The log configuration.
     */
    logConfiguration?: GetMcpResponseBodyDataDeploymentConfigLogConfiguration;
    /**
     * @remarks
     * The MCP session configuration.
     */
    mcpConfiguration?: GetMcpResponseBodyDataDeploymentConfigMcpConfiguration;
    /**
     * @remarks
     * The NAS storage configuration.
     */
    nasConfiguration?: GetMcpResponseBodyDataDeploymentConfigNasConfiguration;
    /**
     * @remarks
     * The network configuration.
     */
    networkConfiguration?: GetMcpResponseBodyDataDeploymentConfigNetworkConfiguration;
    /**
     * @remarks
     * The OSS mount configuration.
     */
    ossMountConfiguration?: GetMcpResponseBodyDataDeploymentConfigOssMountConfiguration;
    /**
     * @remarks
     * The parameter transformation and result enhancement configuration.
     */
    parameterTransformConfiguration?: GetMcpResponseBodyDataDeploymentConfigParameterTransformConfiguration;
    /**
     * @remarks
     * The MCP proxy configuration.
     */
    proxyConfiguration?: GetMcpResponseBodyDataDeploymentConfigProxyConfiguration;
    /**
     * @remarks
     * The runtime and resource configuration.
     */
    runtimeConfiguration?: GetMcpResponseBodyDataDeploymentConfigRuntimeConfiguration;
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
export declare class GetMcpResponseBodyDataHeaderPassthrough extends $dara.Model {
    /**
     * @remarks
     * Specifies whether to enable request header pass-through for direct connection MCP. A value of true indicates that the request headers specified in headerNames are passed through. A value of false indicates that pass-through is disabled. This switch is independent of the backend authentication switch.
     */
    enabled?: boolean;
    /**
     * @remarks
     * The names of the headers to be passed through.
     */
    headerNames?: string[];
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
export declare class GetMcpResponseBodyDataLastValidationItemsSourcesToolsCurrentDefinition extends $dara.Model {
    /**
     * @remarks
     * The JSON Schema for input parameters.
     *
     * @example
     * {"type":"object","properties":{}}
     */
    inputSchema?: string;
    /**
     * @remarks
     * The JSON Schema for output results.
     *
     * @example
     * {"type":"object","properties":{"time":{"type":"string"}}}
     */
    outputSchema?: string;
    /**
     * @remarks
     * The description of the tool.
     *
     * @example
     * Get the current time
     */
    toolDescription?: string;
    /**
     * @remarks
     * The name of the tool.
     *
     * @example
     * get-current-time
     */
    toolName?: string;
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
export declare class GetMcpResponseBodyDataLastValidationItemsSourcesTools extends $dara.Model {
    /**
     * @remarks
     * The current definition. This field is not returned if reading fails or the tool does not exist.
     */
    currentDefinition?: GetMcpResponseBodyDataLastValidationItemsSourcesToolsCurrentDefinition;
    /**
     * @remarks
     * The digest of the current definition.
     *
     * @example
     * e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
     */
    currentDigest?: string;
    /**
     * @remarks
     * The name of the source tool.
     *
     * @example
     * get-current-time
     */
    name?: string;
    /**
     * @remarks
     * The digest saved when the tool was selected.
     *
     * @example
     * e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
     */
    savedDigest?: string;
    /**
     * @remarks
     * The tool status. Valid values: UNCHANGED, CHANGED, REMOVED, and UNKNOWN.
     *
     * @example
     * UNCHANGED
     */
    status?: string;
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
export declare class GetMcpResponseBodyDataLastValidationItemsSources extends $dara.Model {
    /**
     * @remarks
     * The IDs of the virtual MCPs that reference this source. This field is for display purposes only.
     */
    affectedVirtualMcps?: string[];
    /**
     * @remarks
     * The time when the source was checked, in UTC ISO 8601 format.
     *
     * @example
     * 2026-11-25T10:00:03Z
     */
    checkedAt?: string;
    /**
     * @remarks
     * The source MCP ID.
     *
     * @example
     * mcp-server-source-1
     */
    mcpServerId?: string;
    /**
     * @remarks
     * The reason code for an unreadable source. Read failures are not treated as tool deletions.
     *
     * @example
     * SourceUnavailable
     */
    reasonCode?: string;
    /**
     * @remarks
     * The read status of the source: AVAILABLE or UNKNOWN.
     *
     * @example
     * AVAILABLE
     */
    status?: string;
    /**
     * @remarks
     * The validation results of the selected tools.
     */
    tools?: GetMcpResponseBodyDataLastValidationItemsSourcesTools[];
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
export declare class GetMcpResponseBodyDataLastValidationItems extends $dara.Model {
    /**
     * @remarks
     * The revision number checked in this validation.
     *
     * @example
     * 3
     */
    checkedRevision?: number;
    /**
     * @remarks
     * The results returned by source.
     */
    sources?: GetMcpResponseBodyDataLastValidationItemsSources[];
    /**
     * @remarks
     * The ID of the checked virtual MCP.
     *
     * @example
     * mcp-server-virtual-1
     */
    virtualMcpServerId?: string;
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
export declare class GetMcpResponseBodyDataLastValidation extends $dara.Model {
    /**
     * @remarks
     * The submission time of the validation, in UTC ISO 8601 format.
     *
     * @example
     * 2026-11-25T10:00:00Z
     */
    createdAt?: string;
    /**
     * @remarks
     * The reason code for the task failure.
     *
     * @example
     * ValidationFailed
     */
    failureCode?: string;
    /**
     * @remarks
     * The description of the reason for the task failure.
     *
     * @example
     * Failed to validate virtual MCP tools.
     */
    failureMessage?: string;
    /**
     * @remarks
     * The completion time of the validation, in UTC ISO 8601 format.
     *
     * @example
     * 2026-11-25T10:00:05Z
     */
    finishedAt?: string;
    /**
     * @remarks
     * The itemized validation report. Tool selection is not modified.
     */
    items?: GetMcpResponseBodyDataLastValidationItems[];
    /**
     * @remarks
     * The status of the validation task.
     *
     * @example
     * COMPLETED
     */
    status?: string;
    /**
     * @remarks
     * The ID of the validation task.
     *
     * @example
     * val-1234567890
     */
    validationId?: string;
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
export declare class GetMcpResponseBodyDataMarketSource extends $dara.Model {
    /**
     * @remarks
     * The MCP marketplace template ID.
     *
     * @example
     * market-1
     */
    marketItemId?: string;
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
export declare class GetMcpResponseBodyDataOperationError extends $dara.Model {
    /**
     * @remarks
     * The diagnostic error code.
     *
     * @example
     * PROBE_TIMEOUT
     */
    code?: string;
    /**
     * @remarks
     * The diagnostic message.
     *
     * @example
     * The probe deadline was exceeded.
     */
    message?: string;
    /**
     * @remarks
     * Indicates whether the error is retryable.
     */
    retryable?: boolean;
    /**
     * @remarks
     * The error source.
     *
     * @example
     * UNKNOWN
     */
    source?: string;
    /**
     * @remarks
     * The error stage.
     *
     * @example
     * INITIALIZE
     */
    stage?: string;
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
export declare class GetMcpResponseBodyDataOperation extends $dara.Model {
    /**
     * @remarks
     * The publish error.
     */
    error?: GetMcpResponseBodyDataOperationError;
    /**
     * @remarks
     * The publish operation ID.
     *
     * @example
     * 3541f1af-87cc-45d1-a28e-94ec5633b931
     */
    operationId?: string;
    /**
     * @remarks
     * The publish stage.
     *
     * @example
     * VALIDATE_ORIGIN
     */
    stage?: string;
    /**
     * @remarks
     * The operation status.
     *
     * @example
     * RUNNING
     */
    status?: string;
    /**
     * @remarks
     * The operation type.
     *
     * @example
     * PUBLISH
     */
    type?: string;
    /**
     * @remarks
     * The operation update time.
     *
     * @example
     * 2026-11-19T08:30:00Z
     */
    updatedAt?: string;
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
export declare class GetMcpResponseBodyDataOriginProbeLastResultActualConfiguration extends $dara.Model {
    /**
     * @remarks
     * The actual backend MCP protocol strategy.
     *
     * @example
     * modern
     */
    backendMcpProtocol?: string;
    /**
     * @remarks
     * The actual MCP transport.
     *
     * @example
     * StreamableHTTP
     */
    protocol?: string;
    /**
     * @remarks
     * The actual MCP protocol version.
     *
     * @example
     * 2025-03-26
     */
    protocolVersion?: string;
    /**
     * @remarks
     * The actual session mode.
     *
     * @example
     * STATELESS
     */
    sessionMode?: string;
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
export declare class GetMcpResponseBodyDataOriginProbeLastResultError extends $dara.Model {
    /**
     * @remarks
     * The diagnostic error code.
     *
     * @example
     * PROBE_TIMEOUT
     */
    code?: string;
    /**
     * @remarks
     * The diagnostic message.
     *
     * @example
     * The probe deadline was exceeded.
     */
    message?: string;
    /**
     * @remarks
     * Indicates whether the error is retryable.
     */
    retryable?: boolean;
    /**
     * @remarks
     * The error source.
     *
     * @example
     * UNKNOWN
     */
    source?: string;
    /**
     * @remarks
     * The error stage.
     *
     * @example
     * INITIALIZE
     */
    stage?: string;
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
export declare class GetMcpResponseBodyDataOriginProbeLastResult extends $dara.Model {
    /**
     * @remarks
     * The actual protocol combination.
     */
    actualConfiguration?: GetMcpResponseBodyDataOriginProbeLastResultActualConfiguration;
    /**
     * @remarks
     * The probe error.
     */
    error?: GetMcpResponseBodyDataOriginProbeLastResultError;
    /**
     * @remarks
     * The probe time.
     *
     * @example
     * 2026-11-19T08:30:00Z
     */
    probedAt?: string;
    /**
     * @remarks
     * The probe stage.
     *
     * @example
     * COMPLETE
     */
    stage?: string;
    /**
     * @remarks
     * The probe result.
     *
     * @example
     * SUCCESS
     */
    status?: string;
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
export declare class GetMcpResponseBodyDataOriginProbe extends $dara.Model {
    /**
     * @remarks
     * The latest origin server probe summary.
     */
    lastResult?: GetMcpResponseBodyDataOriginProbeLastResult;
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
export declare class GetMcpResponseBodyDataTemplate extends $dara.Model {
    /**
     * @remarks
     * The template version currently applied to the MCP.
     *
     * @example
     * 1.0.0
     */
    appliedTemplateVersion?: string;
    /**
     * @remarks
     * The latest template version.
     *
     * @example
     * 1.1.0
     */
    latestTemplateVersion?: string;
    /**
     * @remarks
     * The template schema version.
     *
     * @example
     * 1.0
     */
    schemaVersion?: string;
    /**
     * @remarks
     * The template input schema, represented as a JSON Schema string.
     *
     * @example
     * {"type":"object","properties":{"addresses":{"type":"array","items":{"type":"string"}}}}
     */
    templateInputSchema?: string;
    /**
     * @remarks
     * Indicates whether an updated template version is available.
     */
    updateAvailable?: boolean;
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
export declare class GetMcpResponseBodyDataVirtualConfigSourcesTools extends $dara.Model {
    /**
     * @remarks
     * Required for virtual MCP: the SHA-256 definition digest returned by ListMcpTools or validation results.
     *
     * @example
     * e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
     */
    expectedDigest?: string;
    /**
     * @remarks
     * Required for virtual MCP: the source tool name.
     *
     * @example
     * get-current-time
     */
    name?: string;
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
export declare class GetMcpResponseBodyDataVirtualConfigSources extends $dara.Model {
    /**
     * @remarks
     * Required for virtual MCP: the source MCP ID of the current workspace.
     *
     * @example
     * mcp-server-source-1
     */
    mcpServerId?: string;
    /**
     * @remarks
     * Required for virtual MCP: the manually selected tools. At least one tool must be selected per source, and up to 100 tools can be selected across all sources.
     */
    tools?: GetMcpResponseBodyDataVirtualConfigSourcesTools[];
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
export declare class GetMcpResponseBodyDataVirtualConfig extends $dara.Model {
    /**
     * @remarks
     * The source MCPs selected by the virtual MCP.
     */
    sources?: GetMcpResponseBodyDataVirtualConfigSources[];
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
export declare class GetMcpResponseBodyData extends $dara.Model {
    /**
     * @remarks
     * The list of MCP service addresses.
     */
    addresses?: string[];
    /**
     * @remarks
     * The applied revision number.
     *
     * @example
     * 1
     */
    appliedRevision?: number;
    /**
     * @remarks
     * The applied source and tool selection.
     */
    appliedVirtualConfig?: GetMcpResponseBodyDataAppliedVirtualConfig;
    /**
     * @remarks
     * The backend authentication configuration. The enabled field specifies whether authentication is enabled. directProxy specifies custom authentication headers for direct proxy. httpToMcp specifies the list of OpenAPI credentials for HTTP_TO_MCP.
     */
    auth?: GetMcpResponseBodyDataAuth;
    /**
     * @remarks
     * The backend MCP protocol strategy.
     *
     * @example
     * modern
     */
    backendMcpProtocol?: string;
    /**
     * @remarks
     * The time when the MCP was created, in ISO 8601 UTC format.
     *
     * @example
     * 2026-08-23T00:00:00Z
     */
    createdAt?: string;
    /**
     * @remarks
     * The custom tags. Multiple tags are supported.
     */
    customTags?: string[];
    /**
     * @remarks
     * The deployment configuration for the code-deployed MCP.
     */
    deploymentConfig?: GetMcpResponseBodyDataDeploymentConfig;
    /**
     * @remarks
     * The description.
     *
     * @example
     * A sample description used to explain the purpose of the resource
     */
    description?: string;
    /**
     * @remarks
     * The MCP endpoint that can be called by users or agents. This field is empty before the deployment is completed.
     *
     * @example
     * https://example.com/mcp
     */
    endpoint?: string;
    /**
     * @remarks
     * The name of the Function Compute function corresponding to the CODE_PACKAGE MCP. This field is empty before deployment is complete or for other types.
     *
     * @example
     * agentcore-mcp-example
     */
    functionName?: string;
    /**
     * @remarks
     * The header pass-through configuration for direct connection MCP.
     */
    headerPassthrough?: GetMcpResponseBodyDataHeaderPassthrough;
    /**
     * @remarks
     * The details of the last tool validation.
     */
    lastValidation?: GetMcpResponseBodyDataLastValidation;
    /**
     * @remarks
     * The ID of the last tool validation.
     *
     * @example
     * val-1234567890
     */
    lastValidationId?: string;
    /**
     * @remarks
     * The MCP source marketplace template.
     */
    marketSource?: GetMcpResponseBodyDataMarketSource;
    /**
     * @remarks
     * The MCP server configuration.
     *
     * @example
     * {"type":"object"}
     */
    mcpServerConfig?: string;
    /**
     * @remarks
     * The MCP service ID.
     *
     * @example
     * mcp-1234567890abcdef
     */
    mcpServerId?: string;
    /**
     * @remarks
     * The name.
     *
     * @example
     * mcp-example
     */
    name?: string;
    /**
     * @remarks
     * The official usage tag managed by the server.
     *
     * @example
     * KNOWLEDGE_BASE
     */
    officialTag?: string;
    /**
     * @remarks
     * The publish operation progress.
     */
    operation?: GetMcpResponseBodyDataOperation;
    /**
     * @remarks
     * The ID of the publish task.
     *
     * @example
     * task-1234567890
     */
    operationTaskId?: string;
    /**
     * @remarks
     * The origin server probe summary.
     */
    originProbe?: GetMcpResponseBodyDataOriginProbe;
    /**
     * @remarks
     * The origin server MCP protocol date version.
     *
     * @example
     * 2025-03-26
     */
    originProtocolVersion?: string;
    /**
     * @remarks
     * The access permission mode. PUBLIC indicates public access. CONTROLLED indicates that access is controlled based on permission rules.
     *
     * @example
     * CONTROLLED
     */
    permissionMode?: string;
    /**
     * @remarks
     * The MCP protocol.
     *
     * @example
     * SSE
     */
    protocol?: string;
    /**
     * @remarks
     * The immutable address of the current active image.
     *
     * @example
     * registry.example.com/mcp@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
     */
    resolvedImageUri?: string;
    /**
     * @remarks
     * The target revision number.
     *
     * @example
     * 2
     */
    revision?: number;
    /**
     * @remarks
     * The number of selected sources.
     *
     * @example
     * 2
     */
    sourceCount?: number;
    /**
     * @remarks
     * The status.
     *
     * @example
     * CREATING
     */
    status?: string;
    /**
     * @remarks
     * The reason for the status.
     *
     * @example
     * Resource processing completed
     */
    statusReason?: string;
    /**
     * @remarks
     * The reason code for the publish failure.
     *
     * @example
     * PublishFailed
     */
    statusReasonCode?: string;
    /**
     * @remarks
     * The Swagger configuration.
     *
     * @example
     * {"type":"object"}
     */
    swaggerConfig?: string;
    /**
     * @remarks
     * The template schema for the bound version of the usage MCP. This is not returned for regular MCPs.
     */
    template?: GetMcpResponseBodyDataTemplate;
    /**
     * @remarks
     * The number of selected tools.
     *
     * @example
     * 5
     */
    toolCount?: number;
    /**
     * @remarks
     * The type.
     *
     * @example
     * file
     */
    type?: string;
    /**
     * @remarks
     * The time when the MCP was last updated, in ISO 8601 UTC format.
     *
     * @example
     * 2026-08-23T01:00:00Z
     */
    updatedAt?: string;
    /**
     * @remarks
     * The access address of the MCP service.
     *
     * @example
     * https://example.com/artifacts/example.zip
     */
    url?: string;
    /**
     * @remarks
     * Specifies whether the MCP is still subject to the usage constraints of the official template.
     */
    usageActive?: boolean;
    /**
     * @remarks
     * The target source and tool selection.
     */
    virtualConfig?: GetMcpResponseBodyDataVirtualConfig;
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
export declare class GetMcpResponseBody extends $dara.Model {
    /**
     * @remarks
     * The business status code.
     *
     * @example
     * Success
     */
    code?: string;
    /**
     * @remarks
     * The returned data.
     */
    data?: GetMcpResponseBodyData;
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
     * The response message.
     *
     * @example
     * Request processed successfully
     */
    message?: string;
    /**
     * @remarks
     * The request ID.
     *
     * @example
     * A1B2C3D4-E5F6-47A8-90AB-CDEF12345678
     */
    requestId?: string;
    /**
     * @remarks
     * Indicates whether the request was successful.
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
