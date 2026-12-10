import * as $dara from '@darabonba/typescript';
export declare class CreateModelConnectionRequestBodyGovernanceFallbackConfigTarget extends $dara.Model {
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
     * The ID of the model in the fallback connection.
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
export declare class CreateModelConnectionRequestBodyGovernanceFallbackConfig extends $dara.Model {
    /**
     * @remarks
     * The fallback target. A value of null indicates that the target is cleared, but the switch is retained.
     *
     * **if can be null:**
     * true
     */
    target?: CreateModelConnectionRequestBodyGovernanceFallbackConfigTarget;
    /**
     * @remarks
     * The trigger scope. UPSTREAM_ONLY indicates upstream errors only. GATEWAY_AND_UPSTREAM indicates both gateway and upstream errors.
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
export declare class CreateModelConnectionRequestBodyGovernanceFallback extends $dara.Model {
    /**
     * @remarks
     * The fallback parameters. When this parameter is passed, the entire configuration is replaced. Null values are not accepted.
     *
     * **if can be null:**
     * false
     */
    config?: CreateModelConnectionRequestBodyGovernanceFallbackConfig;
    /**
     * @remarks
     * Specifies whether to enable the feature. If the feature is disabled, the parameters are retained. If the feature is enabled and the target is empty, the fallback is not executed.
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
export declare class CreateModelConnectionRequestBodyGovernanceRetryConfig extends $dara.Model {
    /**
     * @remarks
     * The maximum number of retries. Valid values: 1 to 10. This number does not include the initial call.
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
export declare class CreateModelConnectionRequestBodyGovernanceRetry extends $dara.Model {
    /**
     * @remarks
     * The basic retry parameters. When this parameter is passed, the entire configuration is replaced. Null values are not accepted.
     *
     * **if can be null:**
     * false
     */
    config?: CreateModelConnectionRequestBodyGovernanceRetryConfig;
    /**
     * @remarks
     * Specifies whether to enable the feature. If this parameter is missing, the original value is retained.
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
export declare class CreateModelConnectionRequestBodyGovernanceTimeoutConfig extends $dara.Model {
    /**
     * @remarks
     * The timeout period in seconds. The value must be a non-negative integer. A value of 0 indicates no limit.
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
export declare class CreateModelConnectionRequestBodyGovernanceTimeout extends $dara.Model {
    /**
     * @remarks
     * The request timeout parameters. When this parameter is passed, the entire configuration is replaced. Null values are not accepted.
     *
     * **if can be null:**
     * false
     */
    config?: CreateModelConnectionRequestBodyGovernanceTimeoutConfig;
    /**
     * @remarks
     * Specifies whether to enable the feature. If this parameter is missing, the original value is retained.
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
export declare class CreateModelConnectionRequestBodyGovernance extends $dara.Model {
    /**
     * @remarks
     * The fallback model configuration.
     */
    fallback?: CreateModelConnectionRequestBodyGovernanceFallback;
    /**
     * @remarks
     * The basic retry configuration.
     */
    retry?: CreateModelConnectionRequestBodyGovernanceRetry;
    /**
     * @remarks
     * The request timeout configuration.
     */
    timeout?: CreateModelConnectionRequestBodyGovernanceTimeout;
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
export declare class CreateModelConnectionRequestBody extends $dara.Model {
    /**
     * @remarks
     * The list of API keys used to access the upstream model service. The list must contain at least one non-empty value.
     *
     * This parameter is required.
     */
    apiKeys?: string[];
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
     * This parameter is required.
     *
     * @example
     * https://dashscope.aliyuncs.com/compatible-mode/v1
     */
    endpoint?: string;
    /**
     * @remarks
     * The model governance configuration. You can configure throttling, request timeout, basic retry, and fallback model policies when you create a connection. Policies that are not provided are not enabled.
     *
     * **if can be null:**
     * false
     */
    governance?: CreateModelConnectionRequestBodyGovernance;
    /**
     * @remarks
     * The name of the model connection. The name must be 1 to 128 non-whitespace characters in length.
     *
     * This parameter is required.
     *
     * @example
     * name
     */
    name?: string;
    /**
     * @remarks
     * The model invoke protocol. Currently, only OpenAI/v1 is supported. If the Settings are not specified during model creation, this default value is used.
     *
     * @example
     * OpenAI/v1
     */
    protocol?: string;
    /**
     * @remarks
     * The model provider type. Predefined providers can be queried by calling [ListPredefinedModelProviders](https://api.aliyun.com/document/AgentCore/2026-08-04/ListPredefinedModelProviders). The custom, anthropic, and gemini types are also supported.
     *
     * This parameter is required.
     *
     * @example
     * qwen
     */
    providerType?: string;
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
export declare class CreateModelConnectionRequest extends $dara.Model {
    /**
     * @remarks
     * The request body.
     */
    body?: CreateModelConnectionRequestBody;
    /**
     * @remarks
     * The client token used for idempotence. This parameter is not supported.
     *
     * @example
     * client-token-1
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
