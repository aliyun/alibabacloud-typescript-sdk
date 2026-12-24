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
exports.DescribeKnowledgeBaseAttributeResponseBody = exports.DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfig = exports.DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRules = exports.DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesStrategy = exports.DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesStrategyParameters = exports.DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesMatch = exports.DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigDefaultStrategy = exports.DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigDefaultStrategyParameters = void 0;
// This file is auto-generated, don't edit it
const $dara = __importStar(require("@darabonba/typescript"));
class DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigDefaultStrategyParameters extends $dara.Model {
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
exports.DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigDefaultStrategyParameters = DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigDefaultStrategyParameters;
class DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigDefaultStrategy extends $dara.Model {
    static names() {
        return {
            parameters: 'Parameters',
            type: 'Type',
        };
    }
    static types() {
        return {
            parameters: DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigDefaultStrategyParameters,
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
exports.DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigDefaultStrategy = DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigDefaultStrategy;
class DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesMatch extends $dara.Model {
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
exports.DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesMatch = DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesMatch;
class DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesStrategyParameters extends $dara.Model {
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
exports.DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesStrategyParameters = DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesStrategyParameters;
class DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesStrategy extends $dara.Model {
    static names() {
        return {
            parameters: 'Parameters',
            type: 'Type',
        };
    }
    static types() {
        return {
            parameters: DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesStrategyParameters,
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
exports.DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesStrategy = DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesStrategy;
class DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRules extends $dara.Model {
    static names() {
        return {
            match: 'Match',
            strategy: 'Strategy',
        };
    }
    static types() {
        return {
            match: DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesMatch,
            strategy: DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesStrategy,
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
exports.DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRules = DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRules;
class DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfig extends $dara.Model {
    static names() {
        return {
            defaultStrategy: 'DefaultStrategy',
            rules: 'Rules',
        };
    }
    static types() {
        return {
            defaultStrategy: DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigDefaultStrategy,
            rules: { 'type': 'array', 'itemType': DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRules },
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
exports.DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfig = DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfig;
class DescribeKnowledgeBaseAttributeResponseBody extends $dara.Model {
    static names() {
        return {
            administrators: 'Administrators',
            bindingAppCount: 'BindingAppCount',
            creationTime: 'CreationTime',
            description: 'Description',
            embeddingDimension: 'EmbeddingDimension',
            embeddingModel: 'EmbeddingModel',
            indexMode: 'IndexMode',
            inheritSpaceStrategy: 'InheritSpaceStrategy',
            knowledgeBaseId: 'KnowledgeBaseId',
            knowledgeBaseType: 'KnowledgeBaseType',
            knowledgeSpaceId: 'KnowledgeSpaceId',
            name: 'Name',
            requestId: 'RequestId',
            rerankModel: 'RerankModel',
            searchMode: 'SearchMode',
            shardCount: 'ShardCount',
            shardingStrategyConfig: 'ShardingStrategyConfig',
            sourceDeleteSyncEnabled: 'SourceDeleteSyncEnabled',
            stagingEnabled: 'StagingEnabled',
            status: 'Status',
            totalDocs: 'TotalDocs',
            totalSizeBytes: 'TotalSizeBytes',
        };
    }
    static types() {
        return {
            administrators: { 'type': 'array', 'itemType': 'string' },
            bindingAppCount: 'number',
            creationTime: 'string',
            description: 'string',
            embeddingDimension: 'number',
            embeddingModel: 'string',
            indexMode: 'string',
            inheritSpaceStrategy: 'boolean',
            knowledgeBaseId: 'string',
            knowledgeBaseType: 'string',
            knowledgeSpaceId: 'string',
            name: 'string',
            requestId: 'string',
            rerankModel: 'string',
            searchMode: 'string',
            shardCount: 'number',
            shardingStrategyConfig: DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfig,
            sourceDeleteSyncEnabled: 'boolean',
            stagingEnabled: 'boolean',
            status: 'string',
            totalDocs: 'number',
            totalSizeBytes: 'number',
        };
    }
    validate() {
        if (Array.isArray(this.administrators)) {
            $dara.Model.validateArray(this.administrators);
        }
        if (this.shardingStrategyConfig && typeof this.shardingStrategyConfig.validate === 'function') {
            this.shardingStrategyConfig.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.DescribeKnowledgeBaseAttributeResponseBody = DescribeKnowledgeBaseAttributeResponseBody;
//# sourceMappingURL=DescribeKnowledgeBaseAttributeResponseBody.js.map