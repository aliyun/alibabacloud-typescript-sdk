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
exports.CreateKnowledgeBaseRequest = exports.CreateKnowledgeBaseRequestShardingStrategyConfig = exports.CreateKnowledgeBaseRequestShardingStrategyConfigRules = exports.CreateKnowledgeBaseRequestShardingStrategyConfigRulesStrategy = exports.CreateKnowledgeBaseRequestShardingStrategyConfigRulesStrategyParameters = exports.CreateKnowledgeBaseRequestShardingStrategyConfigRulesMatch = exports.CreateKnowledgeBaseRequestShardingStrategyConfigDefaultStrategy = exports.CreateKnowledgeBaseRequestShardingStrategyConfigDefaultStrategyParameters = void 0;
// This file is auto-generated, don't edit it
const $dara = __importStar(require("@darabonba/typescript"));
class CreateKnowledgeBaseRequestShardingStrategyConfigDefaultStrategyParameters extends $dara.Model {
    static names() {
        return {
            maxTokens: 'MaxTokens',
            mergePeers: 'MergePeers',
        };
    }
    static types() {
        return {
            maxTokens: 'number',
            mergePeers: 'boolean',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateKnowledgeBaseRequestShardingStrategyConfigDefaultStrategyParameters = CreateKnowledgeBaseRequestShardingStrategyConfigDefaultStrategyParameters;
class CreateKnowledgeBaseRequestShardingStrategyConfigDefaultStrategy extends $dara.Model {
    static names() {
        return {
            parameters: 'Parameters',
            type: 'Type',
        };
    }
    static types() {
        return {
            parameters: CreateKnowledgeBaseRequestShardingStrategyConfigDefaultStrategyParameters,
            type: 'string',
        };
    }
    validate() {
        if (this.parameters && typeof this.parameters.validate === 'function') {
            this.parameters.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateKnowledgeBaseRequestShardingStrategyConfigDefaultStrategy = CreateKnowledgeBaseRequestShardingStrategyConfigDefaultStrategy;
class CreateKnowledgeBaseRequestShardingStrategyConfigRulesMatch extends $dara.Model {
    static names() {
        return {
            contentType: 'ContentType',
        };
    }
    static types() {
        return {
            contentType: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateKnowledgeBaseRequestShardingStrategyConfigRulesMatch = CreateKnowledgeBaseRequestShardingStrategyConfigRulesMatch;
class CreateKnowledgeBaseRequestShardingStrategyConfigRulesStrategyParameters extends $dara.Model {
    static names() {
        return {
            markdownTables: 'MarkdownTables',
            maxTokens: 'MaxTokens',
        };
    }
    static types() {
        return {
            markdownTables: 'string',
            maxTokens: 'number',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateKnowledgeBaseRequestShardingStrategyConfigRulesStrategyParameters = CreateKnowledgeBaseRequestShardingStrategyConfigRulesStrategyParameters;
class CreateKnowledgeBaseRequestShardingStrategyConfigRulesStrategy extends $dara.Model {
    static names() {
        return {
            parameters: 'Parameters',
            type: 'Type',
        };
    }
    static types() {
        return {
            parameters: CreateKnowledgeBaseRequestShardingStrategyConfigRulesStrategyParameters,
            type: 'string',
        };
    }
    validate() {
        if (this.parameters && typeof this.parameters.validate === 'function') {
            this.parameters.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateKnowledgeBaseRequestShardingStrategyConfigRulesStrategy = CreateKnowledgeBaseRequestShardingStrategyConfigRulesStrategy;
class CreateKnowledgeBaseRequestShardingStrategyConfigRules extends $dara.Model {
    static names() {
        return {
            match: 'Match',
            strategy: 'Strategy',
        };
    }
    static types() {
        return {
            match: CreateKnowledgeBaseRequestShardingStrategyConfigRulesMatch,
            strategy: CreateKnowledgeBaseRequestShardingStrategyConfigRulesStrategy,
        };
    }
    validate() {
        if (this.match && typeof this.match.validate === 'function') {
            this.match.validate();
        }
        if (this.strategy && typeof this.strategy.validate === 'function') {
            this.strategy.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateKnowledgeBaseRequestShardingStrategyConfigRules = CreateKnowledgeBaseRequestShardingStrategyConfigRules;
class CreateKnowledgeBaseRequestShardingStrategyConfig extends $dara.Model {
    static names() {
        return {
            defaultStrategy: 'DefaultStrategy',
            rules: 'Rules',
        };
    }
    static types() {
        return {
            defaultStrategy: CreateKnowledgeBaseRequestShardingStrategyConfigDefaultStrategy,
            rules: { 'type': 'array', 'itemType': CreateKnowledgeBaseRequestShardingStrategyConfigRules },
        };
    }
    validate() {
        if (this.defaultStrategy && typeof this.defaultStrategy.validate === 'function') {
            this.defaultStrategy.validate();
        }
        if (Array.isArray(this.rules)) {
            $dara.Model.validateArray(this.rules);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateKnowledgeBaseRequestShardingStrategyConfig = CreateKnowledgeBaseRequestShardingStrategyConfig;
class CreateKnowledgeBaseRequest extends $dara.Model {
    static names() {
        return {
            administrators: 'Administrators',
            description: 'Description',
            embeddingDimension: 'EmbeddingDimension',
            embeddingModel: 'EmbeddingModel',
            indexMode: 'IndexMode',
            knowledgeBaseType: 'KnowledgeBaseType',
            knowledgeSpaceId: 'KnowledgeSpaceId',
            name: 'Name',
            regionId: 'RegionId',
            rerankModel: 'RerankModel',
            searchMode: 'SearchMode',
            shardingStrategyConfig: 'ShardingStrategyConfig',
            sourceDeleteSyncEnabled: 'SourceDeleteSyncEnabled',
            stagingEnabled: 'StagingEnabled',
        };
    }
    static types() {
        return {
            administrators: 'string',
            description: 'string',
            embeddingDimension: 'number',
            embeddingModel: 'string',
            indexMode: 'string',
            knowledgeBaseType: 'string',
            knowledgeSpaceId: 'string',
            name: 'string',
            regionId: 'string',
            rerankModel: 'string',
            searchMode: 'string',
            shardingStrategyConfig: CreateKnowledgeBaseRequestShardingStrategyConfig,
            sourceDeleteSyncEnabled: 'boolean',
            stagingEnabled: 'boolean',
        };
    }
    validate() {
        if (this.shardingStrategyConfig && typeof this.shardingStrategyConfig.validate === 'function') {
            this.shardingStrategyConfig.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateKnowledgeBaseRequest = CreateKnowledgeBaseRequest;
//# sourceMappingURL=CreateKnowledgeBaseRequest.js.map