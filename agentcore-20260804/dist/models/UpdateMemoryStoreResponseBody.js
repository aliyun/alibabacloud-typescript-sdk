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
exports.UpdateMemoryStoreResponseBody = exports.UpdateMemoryStoreResponseBodyData = exports.UpdateMemoryStoreResponseBodyDataSource = exports.UpdateMemoryStoreResponseBodyDataSourceResource = exports.UpdateMemoryStoreResponseBodyDataImportProgress = exports.UpdateMemoryStoreResponseBodyDataEncryption = void 0;
// This file is auto-generated, don't edit it
const $dara = __importStar(require("@darabonba/typescript"));
class UpdateMemoryStoreResponseBodyDataEncryption extends $dara.Model {
    static names() {
        return {
            coverageVersion: 'coverageVersion',
            keyStatus: 'keyStatus',
            maskedKeyId: 'maskedKeyId',
            mode: 'mode',
            scope: 'scope',
        };
    }
    static types() {
        return {
            coverageVersion: 'string',
            keyStatus: 'string',
            maskedKeyId: 'string',
            mode: 'string',
            scope: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.UpdateMemoryStoreResponseBodyDataEncryption = UpdateMemoryStoreResponseBodyDataEncryption;
class UpdateMemoryStoreResponseBodyDataImportProgress extends $dara.Model {
    static names() {
        return {
            status: 'status',
        };
    }
    static types() {
        return {
            status: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.UpdateMemoryStoreResponseBodyDataImportProgress = UpdateMemoryStoreResponseBodyDataImportProgress;
class UpdateMemoryStoreResponseBodyDataSourceResource extends $dara.Model {
    static names() {
        return {
            agentIds: 'agentIds',
            agentNames: 'agentNames',
            agentSpace: 'agentSpace',
            beginTime: 'beginTime',
            minStepCount: 'minStepCount',
            serviceNames: 'serviceNames',
        };
    }
    static types() {
        return {
            agentIds: { 'type': 'array', 'itemType': 'string' },
            agentNames: { 'type': 'array', 'itemType': 'string' },
            agentSpace: 'string',
            beginTime: 'string',
            minStepCount: 'number',
            serviceNames: { 'type': 'array', 'itemType': 'string' },
        };
    }
    validate() {
        if (Array.isArray(this.agentIds)) {
            $dara.Model.validateArray(this.agentIds);
        }
        if (Array.isArray(this.agentNames)) {
            $dara.Model.validateArray(this.agentNames);
        }
        if (Array.isArray(this.serviceNames)) {
            $dara.Model.validateArray(this.serviceNames);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.UpdateMemoryStoreResponseBodyDataSourceResource = UpdateMemoryStoreResponseBodyDataSourceResource;
class UpdateMemoryStoreResponseBodyDataSource extends $dara.Model {
    static names() {
        return {
            resource: 'resource',
            type: 'type',
        };
    }
    static types() {
        return {
            resource: UpdateMemoryStoreResponseBodyDataSourceResource,
            type: 'string',
        };
    }
    validate() {
        if (this.resource && typeof this.resource.validate === 'function') {
            this.resource.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.UpdateMemoryStoreResponseBodyDataSource = UpdateMemoryStoreResponseBodyDataSource;
class UpdateMemoryStoreResponseBodyData extends $dara.Model {
    static names() {
        return {
            createdAt: 'createdAt',
            description: 'description',
            encryption: 'encryption',
            eventCount: 'eventCount',
            extractInstructions: 'extractInstructions',
            importProgress: 'importProgress',
            memoryCount: 'memoryCount',
            memoryStoreId: 'memoryStoreId',
            memoryStoreName: 'memoryStoreName',
            source: 'source',
            status: 'status',
            updatedAt: 'updatedAt',
            workspaceId: 'workspaceId',
        };
    }
    static types() {
        return {
            createdAt: 'string',
            description: 'string',
            encryption: UpdateMemoryStoreResponseBodyDataEncryption,
            eventCount: 'number',
            extractInstructions: 'string',
            importProgress: UpdateMemoryStoreResponseBodyDataImportProgress,
            memoryCount: 'number',
            memoryStoreId: 'string',
            memoryStoreName: 'string',
            source: UpdateMemoryStoreResponseBodyDataSource,
            status: 'string',
            updatedAt: 'string',
            workspaceId: 'string',
        };
    }
    validate() {
        if (this.encryption && typeof this.encryption.validate === 'function') {
            this.encryption.validate();
        }
        if (this.importProgress && typeof this.importProgress.validate === 'function') {
            this.importProgress.validate();
        }
        if (this.source && typeof this.source.validate === 'function') {
            this.source.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.UpdateMemoryStoreResponseBodyData = UpdateMemoryStoreResponseBodyData;
class UpdateMemoryStoreResponseBody extends $dara.Model {
    static names() {
        return {
            code: 'code',
            data: 'data',
            httpStatusCode: 'httpStatusCode',
            message: 'message',
            requestId: 'requestId',
            success: 'success',
        };
    }
    static types() {
        return {
            code: 'string',
            data: UpdateMemoryStoreResponseBodyData,
            httpStatusCode: 'number',
            message: 'string',
            requestId: 'string',
            success: 'boolean',
        };
    }
    validate() {
        if (this.data && typeof this.data.validate === 'function') {
            this.data.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.UpdateMemoryStoreResponseBody = UpdateMemoryStoreResponseBody;
//# sourceMappingURL=UpdateMemoryStoreResponseBody.js.map