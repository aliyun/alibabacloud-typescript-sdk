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
exports.ModifyAIDBClusterModelRequest = void 0;
// This file is auto-generated, don't edit it
const $dara = __importStar(require("@darabonba/typescript"));
class ModifyAIDBClusterModelRequest extends $dara.Model {
    static names() {
        return {
            customOssBucketName: 'CustomOssBucketName',
            customOssBucketPath: 'CustomOssBucketPath',
            DBClusterId: 'DBClusterId',
            directCommand: 'DirectCommand',
            displayModelName: 'DisplayModelName',
            dryRun: 'DryRun',
            environmentVariables: 'EnvironmentVariables',
            expectedRegistrationVersion: 'ExpectedRegistrationVersion',
            modelName: 'ModelName',
            regionId: 'RegionId',
            registryPassword: 'RegistryPassword',
            registryUsername: 'RegistryUsername',
            removeEnvironmentVariables: 'RemoveEnvironmentVariables',
            resetInstanceOverride: 'ResetInstanceOverride',
            restartMode: 'RestartMode',
            scope: 'Scope',
            userImage: 'UserImage',
            workerBatchSize: 'WorkerBatchSize',
        };
    }
    static types() {
        return {
            customOssBucketName: 'string',
            customOssBucketPath: 'string',
            DBClusterId: 'string',
            directCommand: 'string',
            displayModelName: 'string',
            dryRun: 'boolean',
            environmentVariables: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
            expectedRegistrationVersion: 'string',
            modelName: 'string',
            regionId: 'string',
            registryPassword: 'string',
            registryUsername: 'string',
            removeEnvironmentVariables: { 'type': 'array', 'itemType': 'string' },
            resetInstanceOverride: 'boolean',
            restartMode: 'string',
            scope: 'string',
            userImage: 'string',
            workerBatchSize: 'number',
        };
    }
    validate() {
        if (this.environmentVariables) {
            $dara.Model.validateMap(this.environmentVariables);
        }
        if (Array.isArray(this.removeEnvironmentVariables)) {
            $dara.Model.validateArray(this.removeEnvironmentVariables);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.ModifyAIDBClusterModelRequest = ModifyAIDBClusterModelRequest;
//# sourceMappingURL=ModifyAidbclusterModelRequest.js.map