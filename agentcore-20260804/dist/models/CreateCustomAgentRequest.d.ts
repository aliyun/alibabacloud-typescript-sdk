import * as $dara from '@darabonba/typescript';
export declare class CreateCustomAgentRequestBodyAgenticFsMounts extends $dara.Model {
    /**
     * @remarks
     * The NAS access point ID. Optional. Provided in pairs with fileSystemId. Must correspond to the server. Used for edit echo and RAM authorization.
     *
     * @example
     * ap-0123456789abcdef0
     */
    accessPointId?: string;
    /**
     * @remarks
     * The NAS file system ID. Optional. Provided in pairs with accessPointId. Must correspond to the server. Used for edit echo and RAM authorization.
     *
     * @example
     * 0123456789
     */
    fileSystemId?: string;
    /**
     * @remarks
     * The absolute mount path in the container, such as /data/train. Mount targets cannot be duplicated or form parent-child overrides, and must avoid platform-reserved directories.
     *
     * @example
     * /mnt/agenticfs/data
     */
    mountPath?: string;
    /**
     * @remarks
     * The existing non-empty relative directory under the AccessPoint. Required for each mount item. Root directories, absolute paths, or parent directory jumps are not allowed.
     *
     * @example
     * workspace/data
     */
    path?: string;
    /**
     * @remarks
     * Specifies whether to mount as read-only. true indicates read-only, and false indicates read and write. If omitted, the default value is false.
     *
     * @example
     * false
     */
    readOnly?: boolean;
    /**
     * @remarks
     * The AccessPoint domain name. Required for each mount item. Uses the DomainName from the NAS ListAccessPoints response. Does not include the protocol, port, or path.
     *
     * @example
     * ap-0123456789abcdef0.0123456789-vlm36.cn-hangzhou.nas.aliyuncs.com
     */
    server?: string;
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
export declare class CreateCustomAgentRequestBodyArtifactCode extends $dara.Model {
    /**
     * @remarks
     * The startup command for the code package. This parameter is required in code package mode. The working directory is the root directory of the extracted code, which is /code. Example: python main.py. Quotes and escape characters are supported. Environment variables, pipes, and logical operations are not automatically expanded. For complex commands, use a script within the package.
     *
     * This parameter is required.
     *
     * @example
     * python main.py
     */
    entrypoint?: string;
    /**
     * @remarks
     * The identifier of the code runtime environment, such as python3.12. When you create or switch the environment, use the identifier returned by ListAgentCodeRuntimes. The identifier is validated by the current version catalog and is not a fixed enum value.
     *
     * This parameter is required.
     *
     * @example
     * python3.12
     */
    languageRuntime?: string;
    /**
     * @remarks
     * The source URI of the code package. OSS URIs (oss://) or HTTPS object URLs of standard OSS public domain names (including OSS signed URLs) are supported. External sites, custom domain names, or extra authentication request headers are not supported. After a local upload, use the sourceUri returned by GetAgentCodePackageUploadUrl. The URI is re-validated and transferred during creation or update. After it is saved, a fixed oss:// URI of the platform is returned. You can reuse this fixed URI for regular updates.
     *
     * This parameter is required.
     *
     * @example
     * oss://my-agent-bucket/packages/main.zip
     */
    sourceUri?: string;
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
export declare class CreateCustomAgentRequestBodyArtifactContainer extends $dara.Model {
    /**
     * @remarks
     * The account to which the ACR image belongs. By default, this parameter is processed as current. For cross-account access, use other.
     *
     * @example
     * other
     */
    accountType?: string;
    /**
     * @remarks
     * The optional image startup command. If specified, it must be a non-empty string. If omitted, the default startup method of the image is used.
     *
     * @example
     * python app.py
     */
    entrypoint?: string;
    /**
     * @remarks
     * The original image address for cross-account ACR. This parameter is required when the source is explicitly submitted. Specify registry/namespace/repo:tag or registry/namespace/repo@sha256:<64-character lowercase hexadecimal>. Omit the protocol prefix. Both address formats support direct pull and caching.
     *
     * @example
     * registry.example.cn-hangzhou.cr.aliyuncs.com/team/agent:v1
     */
    image?: string;
    /**
     * @remarks
     * The ID of the ACR instance to which the image repository belongs. This parameter cannot be empty.
     *
     * @example
     * cri-a1b2c3d4e5f6
     */
    instanceId?: string;
    /**
     * @remarks
     * The namespace to which the ACR image repository belongs. This parameter cannot be empty.
     *
     * @example
     * my-agent
     */
    namespace?: string;
    /**
     * @remarks
     * The name of the image repository in the ACR namespace. This parameter cannot be empty.
     *
     * @example
     * chat-agent
     */
    repo?: string;
    /**
     * @remarks
     * The image tag used for deployment. This parameter cannot be empty. When you update the tag, you must also provide artifact.port and other required image fields.
     *
     * @example
     * v1.0.0
     */
    tag?: string;
    /**
     * @remarks
     * The image source type. A value of acr indicates an ACR image, and custom indicates a custom image source. For the configuration of the corresponding source, refer to the descriptions of artifact.container and customImage.
     *
     * This parameter is required.
     *
     * @example
     * acr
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
export declare class CreateCustomAgentRequestBodyArtifact extends $dara.Model {
    /**
     * @remarks
     * The code package deployment configuration. This parameter is mutually exclusive with container. You must provide sourceUri, languageRuntime, and entrypoint at the same time, and specify artifact.port. ZIP and TAR.GZ formats are supported. Dependencies must be included in the package by the caller.
     */
    code?: CreateCustomAgentRequestBodyArtifactCode;
    /**
     * @remarks
     * The container image deployment configuration. This parameter is mutually exclusive with code. For Container Registry (ACR) sources, specify type=acr, instanceId, namespace, repo, and tag. For custom sources, specify type=custom and submit the complete customImage.
     */
    container?: CreateCustomAgentRequestBodyArtifactContainer;
    /**
     * @remarks
     * The TCP port on which the agent service listens. Valid values: 1 to 65535.
     *
     * This parameter is required.
     *
     * @example
     * 8080
     */
    port?: number;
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
export declare class CreateCustomAgentRequestBodyCustomImagePullNetwork extends $dara.Model {
    /**
     * @remarks
     * The vSwitch ID. This parameter is required when type is set to vpc and must belong to the selected VPC.
     *
     * @example
     * sg-example
     */
    securityGroupId?: string;
    /**
     * @remarks
     * The network type. This parameter is required when pullNetwork is submitted and is validated by the backend. A default public network is created, which is independent of the agent runtime network.
     *
     * @example
     * public
     */
    type?: string;
    /**
     * @remarks
     * The vSwitch ID. This parameter is required when type is set to vpc and must belong to the selected VPC.
     *
     * @example
     * vsw-example
     */
    vSwitchId?: string;
    /**
     * @remarks
     * The VPC ID. This parameter is required when type is set to vpc. The associated account and region are validated by the backend.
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
export declare class CreateCustomAgentRequestBodyCustomImage extends $dara.Model {
    /**
     * @remarks
     * The image address. This parameter is required when customImage is submitted and is validated by the backend. Specify the full registry[:port]/repository:tag or registry[:port]/repository@sha256:digest format. Multi-level paths are supported. Do not include the protocol or user information.
     *
     * @example
     * registry.example.com/team/agent:v1
     */
    image?: string;
    /**
     * @remarks
     * The password or token for the repository.
     *
     * @example
     * example-registry-token
     */
    password?: string;
    /**
     * @remarks
     * The pull network configuration. This parameter is required when customImage is submitted and is validated by the backend. Specify the complete independent pull network configuration. For public networks, only pass type=public.
     */
    pullNetwork?: CreateCustomAgentRequestBodyCustomImagePullNetwork;
    /**
     * @remarks
     * Specifies whether to skip HTTPS certificate verification.
     *
     * @example
     * false
     */
    skipTlsVerify?: boolean;
    /**
     * @remarks
     * The username for the repository.
     *
     * @example
     * reader
     */
    username?: string;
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
export declare class CreateCustomAgentRequestBodyDefaultEndpointElasticityPolicyDynamicPolicyPoliciesTimePoints extends $dara.Model {
    /**
     * @remarks
     * Required. Valid values: 1 to 100.
     *
     * @example
     * 5
     */
    maxInstances?: number;
    /**
     * @remarks
     * Required. Valid values: 0 to 100. This value cannot be greater than maxInstances in the same item.
     *
     * @example
     * 1
     */
    minInstances?: number;
    /**
     * @remarks
     * Required only for each trigger point of monthly. Must be non-empty and deduplicated. Valid values are integers from 1 to 31. Each row is selected independently. If the date does not exist in the month, it does not trigger and is not postponed to the end of the month. Must be omitted for other cycles.
     */
    monthDays?: number[];
    /**
     * @remarks
     * Required. Format: HH:mm:ss. Interpreted in the time zone of the policy. Accurate to the minute, and the seconds are fixed at 00.
     *
     * @example
     * 09:00:00
     */
    time?: string;
    /**
     * @remarks
     * Required only for each trigger point of weekly. Must be non-empty and deduplicated. Valid values are integers from 1 to 7, where 1 represents Monday and 7 represents Sunday. Each row is selected independently. Must be omitted for other cycles.
     */
    weekdays?: number[];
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
export declare class CreateCustomAgentRequestBodyDefaultEndpointElasticityPolicyDynamicPolicyPolicies extends $dara.Model {
    /**
     * @remarks
     * Required only when validity=range. The format is the same as startTime, and the seconds are fixed at 00. It must be later than startTime. The interval does not include the end time. For forever, the start and end times must be omitted. Valid dates and cross-field constraints are validated by the console.
     *
     * @example
     * 2026-12-01T00:00:00
     */
    endTime?: string;
    /**
     * @remarks
     * Required. Must be unique and stable within the endpoint. Generated by the frontend when added, and retained during editing and retries.
     *
     * @example
     * policy-weekday
     */
    id?: string;
    /**
     * @remarks
     * Required. 5 indicates normal, and 10 indicates high priority. The default selection for new policies is normal. You must explicitly include it during submission. The API does not set a default value. When the final dynamicPolicy.enabled is true, the validity periods of high-priority policies cannot overlap, but end-to-end connection is allowed. Long-term high-priority policies can overlap with other high-priority policies. When disabled, overlapping drafts can be saved, and the final configuration is validated when re-enabled. The validity of other fields and trigger conflicts within the policy are always validated. priority must be explicitly provided.
     *
     * @example
     * 5
     */
    priority?: number;
    /**
     * @remarks
     * Required. daily means every day, weekly means every week, and monthly means every month. Only submit the fields corresponding to the cycle.
     *
     * @example
     * weekly
     */
    repeat?: string;
    /**
     * @remarks
     * Required only when validity=range. Format: YYYY-MM-DDTHH:mm:ss in the policy time zone, without a time zone offset. The seconds are fixed at 00. The interval includes the start time. When editing, existing past start times are retained, and updates or retries are not rejected because they are earlier than the current time.
     *
     * @example
     * 2026-11-01T00:00:00
     */
    startTime?: string;
    /**
     * @remarks
     * Required and non-empty. Each item must be complete. The day of the week or day of the month is configured independently for each item. Within the same policy, daily triggers conflict if the time is the same. weekly and monthly triggers conflict only if the time is the same and the date sets intersect. This is validated by the console.
     */
    timePoints?: CreateCustomAgentRequestBodyDefaultEndpointElasticityPolicyDynamicPolicyPoliciesTimePoints[];
    /**
     * @remarks
     * Required. A valid IANA time zone. All dates and times in this policy are interpreted in this time zone.
     *
     * @example
     * Asia/Shanghai
     */
    timeZone?: string;
    /**
     * @remarks
     * Required. forever indicates long-term validity, and range indicates short-term validity. After expiration, the policy and its trigger results exit the current calculation, and the remaining policies are recalculated. If no candidates exist, the basic values are restored. The saved configuration is not automatically deleted.
     *
     * @example
     * range
     */
    validity?: string;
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
export declare class CreateCustomAgentRequestBodyDefaultEndpointElasticityPolicyDynamicPolicy extends $dara.Model {
    /**
     * @remarks
     * Required during creation. If omitted during an update, the original value is retained. Disabling it retains the existing policies and restores the basic upper and lower limits. Re-enabling it triggers immediate calculation. When finally enabled, policies cannot be empty.
     *
     * @example
     * true
     */
    enabled?: boolean;
    /**
     * @remarks
     * Required during creation. If omitted during an update, the original list is retained. If passed, the entire list is replaced and not merged by ID. To clear the list, you must also ensure that the final enabled value is false. Each item must be complete. Conditional requirements and cross-field constraints are validated by the server. The display order does not indicate priority.
     */
    policies?: CreateCustomAgentRequestBodyDefaultEndpointElasticityPolicyDynamicPolicyPolicies[];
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
export declare class CreateCustomAgentRequestBodyDefaultEndpointElasticityPolicy extends $dara.Model {
    /**
     * @remarks
     * Provide the complete configuration during creation. If omitted during an update, the original configuration is retained. If passed, it is merged by field. Null values are not accepted. The response returns the saved complete configuration. If no dynamic configuration exists in history, it is normalized to enabled=false and policies=[].
     */
    dynamicPolicy?: CreateCustomAgentRequestBodyDefaultEndpointElasticityPolicyDynamicPolicy;
    /**
     * @remarks
     * Independent of dynamicPolicy.enabled. If omitted during an update, the original value is retained.
     *
     * @example
     * true
     */
    enabled?: boolean;
    /**
     * @remarks
     * Valid values: 0 to 100. This value cannot be less than minSandboxCount. The basic upper and lower limits are used when dynamic scaling is disabled or no candidates exist.
     *
     * @example
     * 5
     */
    maxSandboxCount?: number;
    /**
     * @remarks
     * A non-negative integer. Specify this field when explicitly creating a watermark policy. The default value for new forms is 1. The default value for legacy requests is 0. If omitted during an update, the original value is retained. A value of 0 disables extra reservation. During scheduled periods, the previous value is retained. When the watermark takes effect, it cannot exceed the maximum number of instances multiplied by the number of sessions per instance of the bound version. The watermark cannot be enabled if each instance has only one session.
     *
     * @example
     * 2
     */
    minIdleSessions?: number;
    /**
     * @remarks
     * Valid values: 0 to 100. This value cannot be greater than maxSandboxCount. Submit this field in pairs with maxSandboxCount during an update. If both are omitted, the original values are retained. If dynamic candidates exist, the dynamic results are not overwritten.
     *
     * @example
     * 1
     */
    minSandboxCount?: number;
    /**
     * @remarks
     * SESSION_WATERLINE scales based on the number of idle sessions. SCHEDULED uses enabled non-empty scheduled rules. When updating only the mode, the scheduled switch is toggled synchronously. If both are passed, they must be consistent. Legacy requests can still toggle through dynamicPolicy.
     *
     * @example
     * SESSION_WATERLINE
     */
    scalingMode?: string;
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
export declare class CreateCustomAgentRequestBodyEnvironmentVariables extends $dara.Model {
    /**
     * @remarks
     * The name of the environment variable. It cannot be empty and must be unique within the current list of environment variables.
     *
     * This parameter is required.
     *
     * @example
     * LOG_LEVEL
     */
    name?: string;
    /**
     * @remarks
     * The value of the environment variable. It must be a string. Empty strings are allowed.
     *
     * This parameter is required.
     *
     * @example
     * info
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
export declare class CreateCustomAgentRequestBodyEnvironment extends $dara.Model {
    /**
     * @remarks
     * The list of environment variables. Each item includes a name and a value. The entire list is replaced during an update.
     */
    variables?: CreateCustomAgentRequestBodyEnvironmentVariables[];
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
export declare class CreateCustomAgentRequestBodyHealthCheck extends $dara.Model {
    /**
     * @remarks
     * This parameter is currently invalid. Omit this parameter.
     *
     * @example
     * 1
     *
     * @deprecated
     */
    healthyThreshold?: number;
    /**
     * @remarks
     * The interval between two health checks, in seconds. Must be a positive integer. Default value: 10.
     *
     * @example
     * 10
     */
    intervalSeconds?: number;
    /**
     * @remarks
     * The HTTP health check path. Must start with a forward slash (/). Default value: /healthz.
     *
     * @example
     * /healthz
     */
    path?: string;
    /**
     * @remarks
     * The port accessed for health checks. Required when a health check is configured. Valid values: 1 to 65535.
     *
     * @example
     * 8080
     */
    port?: number;
    /**
     * @remarks
     * The timeout period for a single health check, in seconds. Must be a positive integer and less than intervalSeconds. Default value: 2.
     *
     * @example
     * 2
     */
    timeoutSeconds?: number;
    /**
     * @remarks
     * The number of consecutive health check failures required to mark the instance as unhealthy. Must be a positive integer. Default value: 3.
     *
     * @example
     * 3
     */
    unhealthyThreshold?: number;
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
export declare class CreateCustomAgentRequestBodyLoggingSls extends $dara.Model {
    /**
     * @remarks
     * The name of the SLS Logstore that receives agent logs.
     *
     * @example
     * agent-runtime
     */
    logstore?: string;
    /**
     * @remarks
     * The name of the SLS project that receives agent logs.
     *
     * @example
     * my-agent-logs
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
export declare class CreateCustomAgentRequestBodyLogging extends $dara.Model {
    /**
     * @remarks
     * The SLS log delivery destination. When this object is configured, neither project nor logstore can be empty.
     */
    sls?: CreateCustomAgentRequestBodyLoggingSls;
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
export declare class CreateCustomAgentRequestBodyNetworkAccessInternet extends $dara.Model {
    /**
     * @remarks
     * Specifies whether to allow the agent to access the Internet. A Boolean value is required when accessInternet is configured. The workspace must also allow Internet access for this setting to take effect.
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
export declare class CreateCustomAgentRequestBodyNetworkAccessVpc extends $dara.Model {
    /**
     * @remarks
     * Specifies whether to allow the agent to access the user VPC configured for the workspace. A Boolean value is required when accessVpc is configured. The workspace must also allow VPC access for this setting to take effect.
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
export declare class CreateCustomAgentRequestBodyNetwork extends $dara.Model {
    /**
     * @remarks
     * The Internet access configuration. If this item is omitted, Internet access is not restricted on the agent side. However, the workspace must still allow Internet access.
     */
    accessInternet?: CreateCustomAgentRequestBodyNetworkAccessInternet;
    /**
     * @remarks
     * The user VPC access configuration. If this item is omitted, VPC access is not restricted on the agent side. However, the workspace must be configured to allow access to the user VPC.
     */
    accessVpc?: CreateCustomAgentRequestBodyNetworkAccessVpc;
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
export declare class CreateCustomAgentRequestBodyObservability extends $dara.Model {
    /**
     * @remarks
     * Specifies whether to enable agent observability.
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
export declare class CreateCustomAgentRequestBodyOssMounts extends $dara.Model {
    /**
     * @remarks
     * The name of the OSS bucket. Required for each mount item. The name must be 3 to 63 characters in length and can contain only lowercase letters, digits, and hyphens. It cannot start or end with a hyphen.
     *
     * @example
     * my-agent-data
     */
    bucketName?: string;
    /**
     * @remarks
     * The absolute mount path in the container, such as /data/train. Mount targets cannot be duplicated or form parent-child overrides, and must avoid platform-reserved directories.
     *
     * @example
     * /mnt/oss/train
     */
    mountPath?: string;
    /**
     * @remarks
     * The non-empty relative object directory prefix within the bucket. Required for each mount item.
     *
     * @example
     * datasets/train
     */
    path?: string;
    /**
     * @remarks
     * Specifies whether to mount as read-only. true indicates read-only, and false indicates read and write. If omitted, the default value is false.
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
export declare class CreateCustomAgentRequestBodyProtocolPaths extends $dara.Model {
    /**
     * @remarks
     * The purpose description of the current API path.
     *
     * @example
     * AG-UI conversation API
     */
    description?: string;
    /**
     * @remarks
     * The non-empty API path corresponding to the current protocol.
     *
     * This parameter is required.
     *
     * @example
     * /agui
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
export declare class CreateCustomAgentRequestBodyProtocol extends $dara.Model {
    /**
     * @remarks
     * The request header configuration for the current protocol. The key is a non-empty request header name, and the value must be a string.
     */
    headers?: {
        [key: string]: string;
    };
    /**
     * @remarks
     * The list of API paths corresponding to the current protocol.
     */
    paths?: CreateCustomAgentRequestBodyProtocolPaths[];
    /**
     * @remarks
     * The invocation protocol type. Valid values: agui (AG-UI protocol), openai-chat-completion (OpenAI Chat Completions compatible protocol), and custom (custom protocol).
     *
     * This parameter is required.
     *
     * @example
     * agui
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
export declare class CreateCustomAgentRequestBodyRuntimeCompute extends $dara.Model {
    /**
     * @remarks
     * The compute specification. INTERACTIVE provides 1 vCPU and 2 GiB of memory. STANDARD provides 2 vCPUs and 4 GiB of memory. HEAVY provides 4 vCPUs and 8 GiB of memory.
     *
     * This parameter is required.
     *
     * @example
     * STANDARD
     */
    computeClass?: string;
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
export declare class CreateCustomAgentRequestBodyRuntimeHpa extends $dara.Model {
    /**
     * @remarks
     * Specifies whether to enable elastic scaling. Default value: false.
     *
     * This parameter is required.
     */
    enabled?: boolean;
    /**
     * @remarks
     * The maximum number of concurrent sessions allowed per instance. Valid values: 1 to 20. Default value: 20.
     *
     * @example
     * 20
     */
    maxConcurrentSessionsPerSandbox?: number;
    /**
     * @remarks
     * The maximum number of instances. Valid values: 0 to 100. Default value: 10. This value cannot be less than minSandboxCount.
     *
     * @example
     * 10
     */
    maxSandboxCount?: number;
    /**
     * @remarks
     * The minimum number of instances. Valid values: 0 to 100. Default value: 1. This value cannot be greater than maxSandboxCount.
     *
     * @example
     * 1
     */
    minSandboxCount?: number;
    /**
     * @remarks
     * The maximum idle time for a session, in seconds. Valid values: 60 to 86400. Default value: 600.
     *
     * @example
     * 600
     */
    sessionTtlSeconds?: number;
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
export declare class CreateCustomAgentRequestBodyRuntimeSessionPolicy extends $dara.Model {
    /**
     * @remarks
     * The name of the request header used for session identification. Required when type is set to ISOLATED_HEADER_FIELD. Must be a valid HTTP request header name. Do not specify this parameter for other policy types.
     *
     * @example
     * X-Session-Id
     */
    headerName?: string;
    /**
     * @remarks
     * The session policy type. Valid values: AFFINITY (session affinity), ISOLATED_HEADER_FIELD (uses the request header specified by headerName to associate sessions), ISOLATED_COOKIE (not recommended), and DISABLED (a compatibility option that returns AFFINITY in the response).
     *
     * This parameter is required.
     *
     * @example
     * AFFINITY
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
export declare class CreateCustomAgentRequestBodyRuntime extends $dara.Model {
    /**
     * @remarks
     * The compute resource configuration for the agent runtime instance.
     *
     * This parameter is required.
     */
    compute?: CreateCustomAgentRequestBodyRuntimeCompute;
    /**
     * @remarks
     * The elastic scaling and session configuration. Omitted fields use default values. To retain the original policy during an update, submit the complete hpa object or omit the entire runtime object.
     */
    hpa?: CreateCustomAgentRequestBodyRuntimeHpa;
    /**
     * @remarks
     * The session policy configuration. Specifies how sessions are associated with requests.
     *
     * This parameter is required.
     */
    sessionPolicy?: CreateCustomAgentRequestBodyRuntimeSessionPolicy;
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
export declare class CreateCustomAgentRequestBody extends $dara.Model {
    /**
     * @remarks
     * The inbound access mode.
     *
     * @example
     * API_KEY
     */
    accessMode?: string;
    /**
     * @remarks
     * The user access scope.
     *
     * @example
     * ALL
     */
    accessScope?: string;
    /**
     * @remarks
     * The NAS storage mount configuration. Currently supports the AgenticFS type, which is used to mount file directories in access points to agent runtime instances. The AgenticFS directory mount list. The total number of items with ossMounts cannot exceed 10. If omitted or set to [] during creation, no mounts exist. If omitted during an update, the original value is retained. If set to [], the list is cleared. Null is not accepted.
     */
    agenticFsMounts?: CreateCustomAgentRequestBodyAgenticFsMounts[];
    /**
     * @remarks
     * The deployment artifact configuration. You must specify the service listening port in the port parameter and choose either code or container as the deployment method.
     *
     * This parameter is required.
     */
    artifact?: CreateCustomAgentRequestBodyArtifact;
    /**
     * @remarks
     * The custom image source. This parameter is required when artifact.container.type is set to custom and can be omitted for other sources.
     */
    customImage?: CreateCustomAgentRequestBodyCustomImage;
    /**
     * @remarks
     * Optional. For applicable runtime forms, submit the complete policy in the same request when creating the default endpoint. You must include the master switch, basic upper and lower limits, and the complete dynamicPolicy. For explicit watermarks, you must also specify minIdleSessions. The server saves the agent, default endpoint, and policy in a single creation request. If the request fails, no agent without a default endpoint is retained. If omitted, the existing creation behavior is used. You can modify it later by calling UpdateServiceEndpoint.
     */
    defaultEndpointElasticityPolicy?: CreateCustomAgentRequestBodyDefaultEndpointElasticityPolicy;
    /**
     * @remarks
     * The description of the agent purpose. A maximum of 1,024 characters are allowed after leading and trailing whitespaces are removed.
     *
     * @example
     * A custom agent that provides conversation services
     */
    description?: string;
    /**
     * @remarks
     * The environment variable configuration passed to the agent runtime process.
     */
    environment?: CreateCustomAgentRequestBodyEnvironment;
    /**
     * @remarks
     * The optional HTTP health check configuration. The port field is required when this object is provided. Unspecified fields use default values. Omitting this object during creation means no health check is configured. During an update, omitting this top-level field retains the original configuration, while passing null removes the health check.
     */
    healthCheck?: CreateCustomAgentRequestBodyHealthCheck;
    /**
     * @remarks
     * The log delivery configuration for the agent. You can specify the Simple Log Service (SLS) project and Logstore. After a successful creation or update, verify that logs are delivered properly.
     */
    logging?: CreateCustomAgentRequestBodyLogging;
    /**
     * @remarks
     * The name of the custom code or image agent. The length is 1 to 128 characters after leading and trailing spaces are removed. The name must be unique within the same workspace.
     *
     * This parameter is required.
     *
     * @example
     * my-custom-agent
     */
    name?: string;
    /**
     * @remarks
     * The network access configuration for the agent. If this object is provided, omitted access items are treated as allowed. The actual accessible scope is still restricted by the workspace network configuration. To retain the original restrictions during an update, specify both accessInternet and accessVpc.
     */
    network?: CreateCustomAgentRequestBodyNetwork;
    /**
     * @remarks
     * The high-code agent observability configuration.
     */
    observability?: CreateCustomAgentRequestBodyObservability;
    /**
     * @remarks
     * The list of OSS directory mounts. The total number of items in this list and agenticFsMounts cannot exceed 10. The entire list is replaced during an update. Pass an empty array to clear the list.
     */
    ossMounts?: CreateCustomAgentRequestBodyOssMounts[];
    /**
     * @remarks
     * The list of invocation protocols supported by the agent. Each item includes the protocol type and optional paths and headers. The entire list is replaced during an update.
     */
    protocol?: CreateCustomAgentRequestBodyProtocol[];
    /**
     * @remarks
     * The ARN of the RAM role used by the agent to access user cloud resources. The role must have the permissions to access the cloud resources.
     *
     * This parameter is required.
     *
     * @example
     * acs:ram::1234567890123456:role/agentcore-runtime-role
     */
    roleArn?: string;
    /**
     * @remarks
     * The runtime configuration. You must specify both compute and sessionPolicy. Omitted fields in hpa use default values.
     *
     * This parameter is required.
     */
    runtime?: CreateCustomAgentRequestBodyRuntime;
    /**
     * @remarks
     * If omitted during creation, the default value is false. Explicitly set to true or false. New contracts reject null and invalid types. Existing compatible endpoints are handled according to migration agreements.
     *
     * @example
     * true
     */
    useImageCache?: boolean;
    /**
     * @remarks
     * Default value: false. When set to true, the code package or custom image agent mounts the platform or private OSS configured for the current workspace during the first deployment.
     *
     * @example
     * true
     */
    workspaceStorageMountEnabled?: boolean;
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
export declare class CreateCustomAgentRequest extends $dara.Model {
    /**
     * @remarks
     * The JSON configuration of the custom code or image agent. You must specify name, artifact, roleArn, and runtime.
     */
    body?: CreateCustomAgentRequestBody;
    /**
     * @remarks
     * The idempotency token passed as a query parameter. Required when explicitly submitting customImage or container.type=custom. Optional for ACR image and code package submissions. The token must be 1 to 128 characters in length and can contain letters, digits, periods, underscores, colons, and hyphens. Reuse the same token for retries of the same submission. Using the same token with different parameters will be rejected.
     *
     * @example
     * custom-agent-request-20261010-001
     */
    clientToken?: string;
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
