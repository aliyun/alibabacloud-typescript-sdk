// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateModelConnectionRequestBodyGovernanceFallbackConfigTarget extends $dara.Model {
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
  static names(): { [key: string]: string } {
    return {
      connectionId: 'connectionId',
      modelId: 'modelId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      connectionId: 'string',
      modelId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateModelConnectionRequestBodyGovernanceFallbackConfig extends $dara.Model {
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
  static names(): { [key: string]: string } {
    return {
      target: 'target',
      triggerScope: 'triggerScope',
    };
  }

  static types(): { [key: string]: any } {
    return {
      target: CreateModelConnectionRequestBodyGovernanceFallbackConfigTarget,
      triggerScope: 'string',
    };
  }

  validate() {
    if(this.target && typeof (this.target as any).validate === 'function') {
      (this.target as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateModelConnectionRequestBodyGovernanceFallback extends $dara.Model {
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
  static names(): { [key: string]: string } {
    return {
      config: 'config',
      enabled: 'enabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: CreateModelConnectionRequestBodyGovernanceFallbackConfig,
      enabled: 'boolean',
    };
  }

  validate() {
    if(this.config && typeof (this.config as any).validate === 'function') {
      (this.config as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateModelConnectionRequestBodyGovernanceRetryConfig extends $dara.Model {
  /**
   * @remarks
   * The maximum number of retries. Valid values: 1 to 10. This number does not include the initial call.
   * 
   * @example
   * 2
   */
  maxRetries?: number;
  static names(): { [key: string]: string } {
    return {
      maxRetries: 'maxRetries',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxRetries: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateModelConnectionRequestBodyGovernanceRetry extends $dara.Model {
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
  static names(): { [key: string]: string } {
    return {
      config: 'config',
      enabled: 'enabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: CreateModelConnectionRequestBodyGovernanceRetryConfig,
      enabled: 'boolean',
    };
  }

  validate() {
    if(this.config && typeof (this.config as any).validate === 'function') {
      (this.config as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateModelConnectionRequestBodyGovernanceTimeoutConfig extends $dara.Model {
  /**
   * @remarks
   * The timeout period in seconds. The value must be a non-negative integer. A value of 0 indicates no limit.
   * 
   * @example
   * 60
   */
  seconds?: number;
  static names(): { [key: string]: string } {
    return {
      seconds: 'seconds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      seconds: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateModelConnectionRequestBodyGovernanceTimeout extends $dara.Model {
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
  static names(): { [key: string]: string } {
    return {
      config: 'config',
      enabled: 'enabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: CreateModelConnectionRequestBodyGovernanceTimeoutConfig,
      enabled: 'boolean',
    };
  }

  validate() {
    if(this.config && typeof (this.config as any).validate === 'function') {
      (this.config as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateModelConnectionRequestBodyGovernance extends $dara.Model {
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
  static names(): { [key: string]: string } {
    return {
      fallback: 'fallback',
      retry: 'retry',
      timeout: 'timeout',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fallback: CreateModelConnectionRequestBodyGovernanceFallback,
      retry: CreateModelConnectionRequestBodyGovernanceRetry,
      timeout: CreateModelConnectionRequestBodyGovernanceTimeout,
    };
  }

  validate() {
    if(this.fallback && typeof (this.fallback as any).validate === 'function') {
      (this.fallback as any).validate();
    }
    if(this.retry && typeof (this.retry as any).validate === 'function') {
      (this.retry as any).validate();
    }
    if(this.timeout && typeof (this.timeout as any).validate === 'function') {
      (this.timeout as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateModelConnectionRequestBody extends $dara.Model {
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
  static names(): { [key: string]: string } {
    return {
      apiKeys: 'apiKeys',
      description: 'description',
      endpoint: 'endpoint',
      governance: 'governance',
      name: 'name',
      protocol: 'protocol',
      providerType: 'providerType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apiKeys: { 'type': 'array', 'itemType': 'string' },
      description: 'string',
      endpoint: 'string',
      governance: CreateModelConnectionRequestBodyGovernance,
      name: 'string',
      protocol: 'string',
      providerType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.apiKeys)) {
      $dara.Model.validateArray(this.apiKeys);
    }
    if(this.governance && typeof (this.governance as any).validate === 'function') {
      (this.governance as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateModelConnectionRequest extends $dara.Model {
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
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      clientToken: 'clientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: CreateModelConnectionRequestBody,
      clientToken: 'string',
    };
  }

  validate() {
    if(this.body && typeof (this.body as any).validate === 'function') {
      (this.body as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

