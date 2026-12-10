import * as $dara from '@darabonba/typescript';
export declare class UpdateModelConnectionRequestBodyGovernanceFallbackConfigTarget extends $dara.Model {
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
export declare class UpdateModelConnectionRequestBodyGovernanceFallbackConfig extends $dara.Model {
    /**
     * @remarks
     * The fallback target. A value of null clears the target but retains the switch status.
     *
     * **if can be null:**
     * true
     */
    target?: UpdateModelConnectionRequestBodyGovernanceFallbackConfigTarget;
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
export declare class UpdateModelConnectionRequestBodyGovernanceFallback extends $dara.Model {
    /**
     * @remarks
     * The fallback parameters. When provided, the parameters completely replace the existing ones. Null values are not accepted.
     *
     * **if can be null:**
     * false
     */
    config?: UpdateModelConnectionRequestBodyGovernanceFallbackConfig;
    /**
     * @remarks
     * Specifies whether the fallback policy is enabled. If disabled, the parameters are retained. If enabled and the target is empty, the fallback is not executed.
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
export declare class UpdateModelConnectionRequestBodyGovernanceRetryConfig extends $dara.Model {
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
export declare class UpdateModelConnectionRequestBodyGovernanceRetry extends $dara.Model {
    /**
     * @remarks
     * The basic retry parameters. When provided, the parameters completely replace the existing ones. Null values are not accepted.
     *
     * **if can be null:**
     * false
     */
    config?: UpdateModelConnectionRequestBodyGovernanceRetryConfig;
    /**
     * @remarks
     * Specifies whether the timeout policy is enabled. If this parameter is missing, the original value is retained.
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
export declare class UpdateModelConnectionRequestBodyGovernanceTimeoutConfig extends $dara.Model {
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
export declare class UpdateModelConnectionRequestBodyGovernanceTimeout extends $dara.Model {
    /**
     * @remarks
     * The request timeout parameters. When provided, the parameters completely replace the existing ones. Null values are not accepted.
     *
     * **if can be null:**
     * false
     */
    config?: UpdateModelConnectionRequestBodyGovernanceTimeoutConfig;
    /**
     * @remarks
     * Specifies whether the timeout policy is enabled. If this parameter is missing, the original value is retained.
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
export declare class UpdateModelConnectionRequestBodyGovernance extends $dara.Model {
    /**
     * @remarks
     * The fallback model configuration.
     */
    fallback?: UpdateModelConnectionRequestBodyGovernanceFallback;
    /**
     * @remarks
     * The basic retry configuration.
     */
    retry?: UpdateModelConnectionRequestBodyGovernanceRetry;
    /**
     * @remarks
     * The request timeout configuration.
     */
    timeout?: UpdateModelConnectionRequestBodyGovernanceTimeout;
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
export declare class UpdateModelConnectionRequestBody extends $dara.Model {
    /**
     * @remarks
     * The list of API keys used to access the upstream model service. The list must contain at least one non-empty value. When submitted, the provided list completely replaces all existing keys. If omitted or set to null, the original key list is retained.
     */
    apiKeys?: string[];
    /**
     * @remarks
     * The description of the model connection. The maximum length is 255 characters.
     *
     * @example
     * description
     */
    description?: string;
    /**
     * @remarks
     * The absolute HTTP or HTTPS URL of the upstream model service. The maximum length is 1,024 characters.
     *
     * @example
     * https://dashscope.aliyuncs.com/compatible-mode/v1
     */
    endpoint?: string;
    /**
     * @remarks
     * The model governance configurations. Only the policies provided in this request are updated. Omitted policies remain unchanged. The enabled parameter of each policy controls whether the policy is enabled or disabled. When config is provided, it completely replaces the parameters of the policy.
     *
     * **if can be null:**
     * false
     */
    governance?: UpdateModelConnectionRequestBodyGovernance;
    /**
     * @remarks
     * The name of the model connection. The length is 1 to 128 non-whitespace characters.
     *
     * @example
     * name
     */
    name?: string;
    /**
     * @remarks
     * The model invoke protocol. Currently, only OpenAI/v1 is supported. If the Settings are not provided during model creation for the connection, this default value is used.
     *
     * @example
     * OpenAI/v1
     */
    protocol?: string;
    /**
     * @remarks
     * The model provider type. You can query predefined providers by calling [ListPredefinedModelProviders](https://api.aliyun.com/document/AgentCore/2026-08-04/ListPredefinedModelProviders). Custom, anthropic, and gemini are also supported.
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
export declare class UpdateModelConnectionRequest extends $dara.Model {
    /**
     * @remarks
     * The request body.
     */
    body?: UpdateModelConnectionRequestBody;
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
