"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateModelConnectionRequest = exports.CreateModelConnectionRequestBody = exports.CreateModelConnectionRequestBodyGovernance = exports.CreateModelConnectionRequestBodyGovernanceTimeout = exports.CreateModelConnectionRequestBodyGovernanceTimeoutConfig = exports.CreateModelConnectionRequestBodyGovernanceRetry = exports.CreateModelConnectionRequestBodyGovernanceRetryConfig = exports.CreateModelConnectionRequestBodyGovernanceFallback = exports.CreateModelConnectionRequestBodyGovernanceFallbackConfig = exports.CreateModelConnectionRequestBodyGovernanceFallbackConfigTarget = void 0;
// This file is auto-generated, don't edit it
const $dara = __importStar(require("@darabonba/typescript"));
class CreateModelConnectionRequestBodyGovernanceFallbackConfigTarget extends $dara.Model {
    static names() {
        return {
            connectionId: 'connectionId',
            modelId: 'modelId',
        };
    }
    static types() {
        return {
            connectionId: 'string',
            modelId: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateModelConnectionRequestBodyGovernanceFallbackConfigTarget = CreateModelConnectionRequestBodyGovernanceFallbackConfigTarget;
class CreateModelConnectionRequestBodyGovernanceFallbackConfig extends $dara.Model {
    static names() {
        return {
            target: 'target',
            triggerScope: 'triggerScope',
        };
    }
    static types() {
        return {
            target: CreateModelConnectionRequestBodyGovernanceFallbackConfigTarget,
            triggerScope: 'string',
        };
    }
    validate() {
        if (this.target && typeof this.target.validate === 'function') {
            this.target.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateModelConnectionRequestBodyGovernanceFallbackConfig = CreateModelConnectionRequestBodyGovernanceFallbackConfig;
class CreateModelConnectionRequestBodyGovernanceFallback extends $dara.Model {
    static names() {
        return {
            config: 'config',
            enabled: 'enabled',
        };
    }
    static types() {
        return {
            config: CreateModelConnectionRequestBodyGovernanceFallbackConfig,
            enabled: 'boolean',
        };
    }
    validate() {
        if (this.config && typeof this.config.validate === 'function') {
            this.config.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateModelConnectionRequestBodyGovernanceFallback = CreateModelConnectionRequestBodyGovernanceFallback;
class CreateModelConnectionRequestBodyGovernanceRetryConfig extends $dara.Model {
    static names() {
        return {
            maxRetries: 'maxRetries',
        };
    }
    static types() {
        return {
            maxRetries: 'number',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateModelConnectionRequestBodyGovernanceRetryConfig = CreateModelConnectionRequestBodyGovernanceRetryConfig;
class CreateModelConnectionRequestBodyGovernanceRetry extends $dara.Model {
    static names() {
        return {
            config: 'config',
            enabled: 'enabled',
        };
    }
    static types() {
        return {
            config: CreateModelConnectionRequestBodyGovernanceRetryConfig,
            enabled: 'boolean',
        };
    }
    validate() {
        if (this.config && typeof this.config.validate === 'function') {
            this.config.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateModelConnectionRequestBodyGovernanceRetry = CreateModelConnectionRequestBodyGovernanceRetry;
class CreateModelConnectionRequestBodyGovernanceTimeoutConfig extends $dara.Model {
    static names() {
        return {
            seconds: 'seconds',
        };
    }
    static types() {
        return {
            seconds: 'number',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateModelConnectionRequestBodyGovernanceTimeoutConfig = CreateModelConnectionRequestBodyGovernanceTimeoutConfig;
class CreateModelConnectionRequestBodyGovernanceTimeout extends $dara.Model {
    static names() {
        return {
            config: 'config',
            enabled: 'enabled',
        };
    }
    static types() {
        return {
            config: CreateModelConnectionRequestBodyGovernanceTimeoutConfig,
            enabled: 'boolean',
        };
    }
    validate() {
        if (this.config && typeof this.config.validate === 'function') {
            this.config.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateModelConnectionRequestBodyGovernanceTimeout = CreateModelConnectionRequestBodyGovernanceTimeout;
class CreateModelConnectionRequestBodyGovernance extends $dara.Model {
    static names() {
        return {
            fallback: 'fallback',
            retry: 'retry',
            timeout: 'timeout',
        };
    }
    static types() {
        return {
            fallback: CreateModelConnectionRequestBodyGovernanceFallback,
            retry: CreateModelConnectionRequestBodyGovernanceRetry,
            timeout: CreateModelConnectionRequestBodyGovernanceTimeout,
        };
    }
    validate() {
        if (this.fallback && typeof this.fallback.validate === 'function') {
            this.fallback.validate();
        }
        if (this.retry && typeof this.retry.validate === 'function') {
            this.retry.validate();
        }
        if (this.timeout && typeof this.timeout.validate === 'function') {
            this.timeout.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateModelConnectionRequestBodyGovernance = CreateModelConnectionRequestBodyGovernance;
class CreateModelConnectionRequestBody extends $dara.Model {
    static names() {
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
    static types() {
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
        if (Array.isArray(this.apiKeys)) {
            $dara.Model.validateArray(this.apiKeys);
        }
        if (this.governance && typeof this.governance.validate === 'function') {
            this.governance.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateModelConnectionRequestBody = CreateModelConnectionRequestBody;
class CreateModelConnectionRequest extends $dara.Model {
    static names() {
        return {
            body: 'body',
            clientToken: 'clientToken',
        };
    }
    static types() {
        return {
            body: CreateModelConnectionRequestBody,
            clientToken: 'string',
        };
    }
    validate() {
        if (this.body && typeof this.body.validate === 'function') {
            this.body.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateModelConnectionRequest = CreateModelConnectionRequest;
//# sourceMappingURL=CreateModelConnectionRequest.js.map