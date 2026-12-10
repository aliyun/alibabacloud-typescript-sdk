import * as $dara from '@darabonba/typescript';
export declare class GetModelConnectionResponseBodyDataGovernanceFallbackConfigTarget extends $dara.Model {
    /**
     * @remarks
     * The ID of the fallback connection in the same workspace.
     *
     * @example
     * mc-2
     */
    connectionId?: string;
    /**
     * @remarks
     * The model ID in the fallback connection.
     *
     * @example
     * model-1
     */
    modelId?: string;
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
export declare class GetModelConnectionResponseBodyDataGovernanceFallbackConfig extends $dara.Model {
    /**
     * @remarks
     * The fallback target. A value of null clears the target but retains the switch.
     *
     * **if can be null:**
     * true
     */
    target?: GetModelConnectionResponseBodyDataGovernanceFallbackConfigTarget;
    /**
     * @remarks
     * The trigger scope. Valid values: UPSTREAM_ONLY for upstream errors only, and GATEWAY_AND_UPSTREAM for both gateway and upstream errors.
     *
     * @example
     * UPSTREAM_ONLY
     */
    triggerScope?: string;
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
export declare class GetModelConnectionResponseBodyDataGovernanceFallback extends $dara.Model {
    /**
     * @remarks
     * The fallback parameters. The entire configuration is replaced when this parameter is passed. Null values are not accepted.
     *
     * **if can be null:**
     * false
     */
    config?: GetModelConnectionResponseBodyDataGovernanceFallbackConfig;
    /**
     * @remarks
     * The switch. Parameters are retained when the feature is disabled. Fallback is not executed when the feature is enabled and the target is empty.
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
export declare class GetModelConnectionResponseBodyDataGovernanceRetryConfig extends $dara.Model {
    /**
     * @remarks
     * The number of retries. Valid values: 1 to 10, excluding the initial call.
     *
     * @example
     * 2
     */
    maxRetries?: number;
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
export declare class GetModelConnectionResponseBodyDataGovernanceRetry extends $dara.Model {
    /**
     * @remarks
     * The basic retry parameters. The entire configuration is replaced when this parameter is passed. Null values are not accepted.
     *
     * **if can be null:**
     * false
     */
    config?: GetModelConnectionResponseBodyDataGovernanceRetryConfig;
    /**
     * @remarks
     * The switch. The original value is retained if this parameter is missing.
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
export declare class GetModelConnectionResponseBodyDataGovernanceTimeoutConfig extends $dara.Model {
    /**
     * @remarks
     * The timeout period in seconds. The value must be a non-negative integer. A value of 0 indicates no limit for this item.
     *
     * @example
     * 60
     */
    seconds?: number;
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
export declare class GetModelConnectionResponseBodyDataGovernanceTimeout extends $dara.Model {
    /**
     * @remarks
     * The request timeout parameters. The entire configuration is replaced when this parameter is passed. Null values are not accepted.
     *
     * **if can be null:**
     * false
     */
    config?: GetModelConnectionResponseBodyDataGovernanceTimeoutConfig;
    /**
     * @remarks
     * The switch. The original value is retained if this parameter is missing.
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
export declare class GetModelConnectionResponseBodyDataGovernance extends $dara.Model {
    /**
     * @remarks
     * The fallback model configuration.
     */
    fallback?: GetModelConnectionResponseBodyDataGovernanceFallback;
    /**
     * @remarks
     * The basic retry configuration.
     */
    retry?: GetModelConnectionResponseBodyDataGovernanceRetry;
    /**
     * @remarks
     * The request timeout configuration.
     */
    timeout?: GetModelConnectionResponseBodyDataGovernanceTimeout;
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
export declare class GetModelConnectionResponseBodyData extends $dara.Model {
    /**
     * @remarks
     * The number of API keys configured in the model connection.
     *
     * @example
     * 1
     */
    apiKeyCount?: number;
    /**
     * @remarks
     * The list of API keys used to access the upstream model service. The list must contain at least one non-empty value.
     */
    apiKeys?: string[];
    /**
     * @remarks
     * The model connection ID.
     *
     * @example
     * mc-1
     */
    connectionId?: string;
    /**
     * @remarks
     * The time when the resource was created. The time follows the RFC 3339 UTC format.
     *
     * @example
     * 2026-08-09T00:00:00Z
     */
    createdAt?: string;
    /**
     * @remarks
     * Indicates whether access credentials are configured for the model connection.
     */
    credentialConfigured?: boolean;
    /**
     * @remarks
     * The description of the model connection. The description can be up to 255 characters in length.
     *
     * @example
     * description
     */
    description?: string;
    /**
     * @remarks
     * The absolute HTTP or HTTPS URL of the upstream model service. The URL can be up to 1,024 characters in length.
     *
     * @example
     * https://dashscope.aliyuncs.com/compatible-mode/v1
     */
    endpoint?: string;
    /**
     * @remarks
     * The current governance configuration saved for the model connection, including rate limiting, request timeout, basic retry, and fallback model policies.
     */
    governance?: GetModelConnectionResponseBodyDataGovernance;
    /**
     * @remarks
     * The name of the model connection. The name must be 1 to 128 non-whitespace characters in length.
     *
     * @example
     * name
     */
    name?: string;
    /**
     * @remarks
     * The protocol to invoke the model. Currently, only OpenAI/v1 is supported. If Settings are not specified during model creation for the connection, this default value is used.
     *
     * @example
     * OpenAI/v1
     */
    protocol?: string;
    /**
     * @remarks
     * The model provider type.
     *
     * @example
     * qwen
     */
    providerType?: string;
    /**
     * @remarks
     * The region ID of the resource.
     *
     * @example
     * cn-hangzhou
     */
    regionId?: string;
    /**
     * @remarks
     * The resource status.
     *
     * @example
     * Active
     */
    status?: string;
    /**
     * @remarks
     * The failure summary returned when the model connection fails to be published or when deletion fails but the connection remains in the Deleting state. This field is empty for other states.
     *
     * @example
     * GatewayOperationException
     */
    statusReason?: string;
    /**
     * @remarks
     * The time when the resource was last updated. The time follows the RFC 3339 UTC format.
     *
     * @example
     * 2026-08-09T00:00:00Z
     */
    updatedAt?: string;
    /**
     * @remarks
     * The workspace ID.
     *
     * @example
     * ws-1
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
export declare class GetModelConnectionResponseBody extends $dara.Model {
    /**
     * @remarks
     * The business status code. A value of SUCCESS indicates success.
     *
     * @example
     * SUCCESS
     */
    code?: string;
    /**
     * @remarks
     * The detailed information about the model connection.
     */
    data?: GetModelConnectionResponseBodyData;
    /**
     * @remarks
     * The HTTP status code. A value of 200 indicates success.
     *
     * @example
     * 200
     */
    httpStatusCode?: number;
    /**
     * @remarks
     * The request processing result message.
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
     * request-1
     */
    requestId?: string;
    /**
     * @remarks
     * Indicates whether the request succeeded.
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
