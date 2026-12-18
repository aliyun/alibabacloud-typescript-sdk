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
exports.DeleteMemoryStoreResponseBody = exports.DeleteMemoryStoreResponseBodyData = exports.DeleteMemoryStoreResponseBodyDataSource = exports.DeleteMemoryStoreResponseBodyDataSourceResource = exports.DeleteMemoryStoreResponseBodyDataImportProgress = exports.DeleteMemoryStoreResponseBodyDataEncryption = void 0;
// This file is auto-generated, don't edit it
const $dara = __importStar(require("@darabonba/typescript"));
class DeleteMemoryStoreResponseBodyDataEncryption extends $dara.Model {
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
exports.DeleteMemoryStoreResponseBodyDataEncryption = DeleteMemoryStoreResponseBodyDataEncryption;
class DeleteMemoryStoreResponseBodyDataImportProgress extends $dara.Model {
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
exports.DeleteMemoryStoreResponseBodyDataImportProgress = DeleteMemoryStoreResponseBodyDataImportProgress;
class DeleteMemoryStoreResponseBodyDataSourceResource extends $dara.Model {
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
exports.DeleteMemoryStoreResponseBodyDataSourceResource = DeleteMemoryStoreResponseBodyDataSourceResource;
class DeleteMemoryStoreResponseBodyDataSource extends $dara.Model {
    static names() {
        return {
            resource: 'resource',
            type: 'type',
        };
    }
    static types() {
        return {
            resource: DeleteMemoryStoreResponseBodyDataSourceResource,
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
exports.DeleteMemoryStoreResponseBodyDataSource = DeleteMemoryStoreResponseBodyDataSource;
class DeleteMemoryStoreResponseBodyData extends $dara.Model {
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
            encryption: DeleteMemoryStoreResponseBodyDataEncryption,
            eventCount: 'number',
            extractInstructions: 'string',
            importProgress: DeleteMemoryStoreResponseBodyDataImportProgress,
            memoryCount: 'number',
            memoryStoreId: 'string',
            memoryStoreName: 'string',
            source: DeleteMemoryStoreResponseBodyDataSource,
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
exports.DeleteMemoryStoreResponseBodyData = DeleteMemoryStoreResponseBodyData;
class DeleteMemoryStoreResponseBody extends $dara.Model {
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
            data: DeleteMemoryStoreResponseBodyData,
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
exports.DeleteMemoryStoreResponseBody = DeleteMemoryStoreResponseBody;
//# sourceMappingURL=DeleteMemoryStoreResponseBody.js.map