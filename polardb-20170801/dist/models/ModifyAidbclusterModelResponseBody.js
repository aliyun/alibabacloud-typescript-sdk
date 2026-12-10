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
exports.ModifyAIDBClusterModelResponseBody = exports.ModifyAIDBClusterModelResponseBodyWorkerDiffs = exports.ModifyAIDBClusterModelResponseBodyHeadDiffs = void 0;
// This file is auto-generated, don't edit it
const $dara = __importStar(require("@darabonba/typescript"));
class ModifyAIDBClusterModelResponseBodyHeadDiffs extends $dara.Model {
    static names() {
        return {
            field: 'Field',
            newValue: 'NewValue',
            oldValue: 'OldValue',
        };
    }
    static types() {
        return {
            field: 'string',
            newValue: 'string',
            oldValue: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.ModifyAIDBClusterModelResponseBodyHeadDiffs = ModifyAIDBClusterModelResponseBodyHeadDiffs;
class ModifyAIDBClusterModelResponseBodyWorkerDiffs extends $dara.Model {
    static names() {
        return {
            field: 'Field',
            newValue: 'NewValue',
            oldValue: 'OldValue',
        };
    }
    static types() {
        return {
            field: 'string',
            newValue: 'string',
            oldValue: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.ModifyAIDBClusterModelResponseBodyWorkerDiffs = ModifyAIDBClusterModelResponseBodyWorkerDiffs;
class ModifyAIDBClusterModelResponseBody extends $dara.Model {
    static names() {
        return {
            dryRun: 'DryRun',
            environmentVariableRemovals: 'EnvironmentVariableRemovals',
            environmentVariableUpserts: 'EnvironmentVariableUpserts',
            headDiffs: 'HeadDiffs',
            modelType: 'ModelType',
            preserveHeadPod: 'PreserveHeadPod',
            previewSummary: 'PreviewSummary',
            requestId: 'RequestId',
            servedModelNameChanged: 'ServedModelNameChanged',
            targetModelName: 'TargetModelName',
            targetOssPath: 'TargetOssPath',
            taskId: 'TaskId',
            totalBatches: 'TotalBatches',
            totalMsds: 'TotalMsds',
            updateStrategy: 'UpdateStrategy',
            warnings: 'Warnings',
            workerDiffs: 'WorkerDiffs',
        };
    }
    static types() {
        return {
            dryRun: 'boolean',
            environmentVariableRemovals: { 'type': 'array', 'itemType': 'string' },
            environmentVariableUpserts: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
            headDiffs: { 'type': 'array', 'itemType': ModifyAIDBClusterModelResponseBodyHeadDiffs },
            modelType: 'string',
            preserveHeadPod: 'boolean',
            previewSummary: { 'type': 'array', 'itemType': 'string' },
            requestId: 'string',
            servedModelNameChanged: 'boolean',
            targetModelName: 'string',
            targetOssPath: 'string',
            taskId: 'number',
            totalBatches: 'number',
            totalMsds: 'number',
            updateStrategy: 'string',
            warnings: { 'type': 'array', 'itemType': 'string' },
            workerDiffs: { 'type': 'array', 'itemType': ModifyAIDBClusterModelResponseBodyWorkerDiffs },
        };
    }
    validate() {
        if (Array.isArray(this.environmentVariableRemovals)) {
            $dara.Model.validateArray(this.environmentVariableRemovals);
        }
        if (this.environmentVariableUpserts) {
            $dara.Model.validateMap(this.environmentVariableUpserts);
        }
        if (Array.isArray(this.headDiffs)) {
            $dara.Model.validateArray(this.headDiffs);
        }
        if (Array.isArray(this.previewSummary)) {
            $dara.Model.validateArray(this.previewSummary);
        }
        if (Array.isArray(this.warnings)) {
            $dara.Model.validateArray(this.warnings);
        }
        if (Array.isArray(this.workerDiffs)) {
            $dara.Model.validateArray(this.workerDiffs);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.ModifyAIDBClusterModelResponseBody = ModifyAIDBClusterModelResponseBody;
//# sourceMappingURL=ModifyAidbclusterModelResponseBody.js.map