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
exports.ListMemoryStoresResponseBody = exports.ListMemoryStoresResponseBodyItems = exports.ListMemoryStoresResponseBodyItemsSource = exports.ListMemoryStoresResponseBodyItemsSourceResource = exports.ListMemoryStoresResponseBodyItemsImportProgress = exports.ListMemoryStoresResponseBodyItemsEncryption = void 0;
// This file is auto-generated, don't edit it
const $dara = __importStar(require("@darabonba/typescript"));
class ListMemoryStoresResponseBodyItemsEncryption extends $dara.Model {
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
exports.ListMemoryStoresResponseBodyItemsEncryption = ListMemoryStoresResponseBodyItemsEncryption;
class ListMemoryStoresResponseBodyItemsImportProgress extends $dara.Model {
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
exports.ListMemoryStoresResponseBodyItemsImportProgress = ListMemoryStoresResponseBodyItemsImportProgress;
class ListMemoryStoresResponseBodyItemsSourceResource extends $dara.Model {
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
exports.ListMemoryStoresResponseBodyItemsSourceResource = ListMemoryStoresResponseBodyItemsSourceResource;
class ListMemoryStoresResponseBodyItemsSource extends $dara.Model {
    static names() {
        return {
            resource: 'resource',
            type: 'type',
        };
    }
    static types() {
        return {
            resource: ListMemoryStoresResponseBodyItemsSourceResource,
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
exports.ListMemoryStoresResponseBodyItemsSource = ListMemoryStoresResponseBodyItemsSource;
class ListMemoryStoresResponseBodyItems extends $dara.Model {
    static names() {
        return {
            createdAt: 'createdAt',
            description: 'description',
            encryption: 'encryption',
            extractInstructions: 'extractInstructions',
            importProgress: 'importProgress',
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
            encryption: ListMemoryStoresResponseBodyItemsEncryption,
            extractInstructions: 'string',
            importProgress: ListMemoryStoresResponseBodyItemsImportProgress,
            memoryStoreId: 'string',
            memoryStoreName: 'string',
            source: ListMemoryStoresResponseBodyItemsSource,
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
exports.ListMemoryStoresResponseBodyItems = ListMemoryStoresResponseBodyItems;
class ListMemoryStoresResponseBody extends $dara.Model {
    static names() {
        return {
            code: 'code',
            customerManagedEncryptionAvailable: 'customerManagedEncryptionAvailable',
            httpStatusCode: 'httpStatusCode',
            items: 'items',
            maxResults: 'maxResults',
            message: 'message',
            nextToken: 'nextToken',
            requestId: 'requestId',
            success: 'success',
            totalCount: 'totalCount',
        };
    }
    static types() {
        return {
            code: 'string',
            customerManagedEncryptionAvailable: 'boolean',
            httpStatusCode: 'number',
            items: { 'type': 'array', 'itemType': ListMemoryStoresResponseBodyItems },
            maxResults: 'number',
            message: 'string',
            nextToken: 'string',
            requestId: 'string',
            success: 'boolean',
            totalCount: 'number',
        };
    }
    validate() {
        if (Array.isArray(this.items)) {
            $dara.Model.validateArray(this.items);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.ListMemoryStoresResponseBody = ListMemoryStoresResponseBody;
//# sourceMappingURL=ListMemoryStoresResponseBody.js.map