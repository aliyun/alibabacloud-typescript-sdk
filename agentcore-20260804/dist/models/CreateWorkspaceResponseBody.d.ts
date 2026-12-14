import * as $dara from '@darabonba/typescript';
export declare class CreateWorkspaceResponseBodyDataNetworkConfigurationVpc extends $dara.Model {
    /**
     * @remarks
     * Whether to enable the VPC network.
     *
     * @example
     * true
     */
    enabled?: boolean;
    /**
     * @remarks
     * The list of vSwitch IDs.
     */
    vSwitchIds?: string[];
    /**
     * @remarks
     * The user VPC ID.
     *
     * @example
     * vpc-bp1234567890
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
export declare class CreateWorkspaceResponseBodyDataNetworkConfiguration extends $dara.Model {
    /**
     * @remarks
     * The configuration value of the private network ingress switch.
     *
     * @example
     * true
     */
    privateIngressEnabled?: boolean;
    /**
     * @remarks
     * Returns the target configuration value; Updating indicates that the change is still in progress, and UpdateFailed indicates that the current round of change has failed. Controls only the platform public network egress for the latest version of managed and custom agents; does not control pinned historical versions, model/MCP proxy egress, or the public network egress of the user\"s own VPC.
     *
     * @example
     * true
     */
    publicEgressEnabled?: boolean;
    /**
     * @remarks
     * Returns the target configuration value; Updating indicates that the change is in progress, and UpdateFailed indicates that the change has failed. When disabled, all Agent Endpoint public network entries in the workspace are closed, and the original public network entries are restored when re-enabled; INNER_DIRECT and user VPC entries are not affected, and collaboration and Element Web entries are not within the scope of control.
     *
     * @example
     * true
     */
    publicIngressEnabled?: boolean;
    /**
     * @remarks
     * The user VPC network configuration.
     */
    vpc?: CreateWorkspaceResponseBodyDataNetworkConfigurationVpc;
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
export declare class CreateWorkspaceResponseBodyDataTags extends $dara.Model {
    /**
     * @remarks
     * The tag key.
     *
     * This parameter is required.
     *
     * @example
     * environment
     */
    key?: string;
    /**
     * @remarks
     * The tag value.
     *
     * This parameter is required.
     *
     * @example
     * development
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
export declare class CreateWorkspaceResponseBodyData extends $dara.Model {
    /**
     * @remarks
     * The AI Registry namespace ID. Returned after related resources are bound; may be empty during initialization.
     *
     * @example
     * namespace-0123456789abcdef
     *
     * **if can be null:**
     * true
     */
    aiRegistryNamespaceId?: string;
    /**
     * @remarks
     * The OSS storage authorization status.
     *
     * @example
     * AUTHORIZED
     */
    authorizationStatus?: string;
    /**
     * @remarks
     * The private OSS bucket name.
     *
     * @example
     * bucket-001
     */
    bucketName?: string;
    /**
     * @remarks
     * The Cloud Monitor workspace ID. Returned after related resources are bound; may be empty during initialization. When binding to an existing user CMS workspace, returns the CMS workspace name specified in the creation request.
     *
     * @example
     * cms-ws-0123456789abcdef
     *
     * **if can be null:**
     * true
     */
    cmsWorkspaceId?: string;
    /**
     * @remarks
     * The workspace creation time in ISO-8601 format.
     *
     * This parameter is required.
     *
     * @example
     * 2026-08-28T10:00:00+08:00
     */
    createTime?: string;
    /**
     * @remarks
     * The workspace name.
     *
     * @example
     * production-agents
     */
    name?: string;
    /**
     * @remarks
     * The network configuration of the workspace.
     */
    networkConfiguration?: CreateWorkspaceResponseBodyDataNetworkConfiguration;
    /**
     * @remarks
     * The region ID where the workspace is located.
     *
     * @example
     * cn-hangzhou
     */
    regionId?: string;
    /**
     * @remarks
     * The resource group ID to which the workspace belongs. May not yet be returned when the creation request is accepted.
     *
     * @example
     * rg-acfm1234567890
     *
     * **if can be null:**
     * true
     */
    resourceGroupId?: string;
    /**
     * @remarks
     * The workspace status.
     *
     * @example
     * Initialized
     */
    status?: string;
    /**
     * @remarks
     * Supplementary reason for the current workspace status; used to display the specific reason when initialization fails or authorization is pending. May be empty under normal circumstances.
     *
     * @example
     * Waiting for OSS RAM authorization
     *
     * **if can be null:**
     * true
     */
    statusReason?: string;
    /**
     * @remarks
     * The workspace storage type.
     *
     * @example
     * PRIVATE
     */
    storageType?: string;
    /**
     * @remarks
     * The workspace tag list. Returns an empty array when no tags are set.
     *
     * This parameter is required.
     */
    tags?: CreateWorkspaceResponseBodyDataTags[];
    /**
     * @remarks
     * The tenant ID to which the workspace belongs.
     *
     * @example
     * tenant-123456
     */
    tenantId?: string;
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
export declare class CreateWorkspaceResponseBody extends $dara.Model {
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
     * The workspace details.
     */
    data?: CreateWorkspaceResponseBodyData;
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
     * Whether the request was successful.
     *
     * @example
     * true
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
