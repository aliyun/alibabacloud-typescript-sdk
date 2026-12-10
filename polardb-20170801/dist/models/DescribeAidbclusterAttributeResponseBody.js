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
exports.DescribeAIDBClusterAttributeResponseBody = exports.DescribeAIDBClusterAttributeResponseBodyVolumes = exports.DescribeAIDBClusterAttributeResponseBodyVnodeKubernetesConfig = exports.DescribeAIDBClusterAttributeResponseBodyVnodeKubernetesConfigTaints = exports.DescribeAIDBClusterAttributeResponseBodyVnodeKubernetesConfigLabels = exports.DescribeAIDBClusterAttributeResponseBodyTimeSlicesInfo = exports.DescribeAIDBClusterAttributeResponseBodyTimeSlicesInfoTimeSlices = exports.DescribeAIDBClusterAttributeResponseBodySupportedApis = exports.DescribeAIDBClusterAttributeResponseBodySecurityIPGroups = exports.DescribeAIDBClusterAttributeResponseBodyItems = exports.DescribeAIDBClusterAttributeResponseBodyItemsSupportedApis = exports.DescribeAIDBClusterAttributeResponseBodyItemsChildVolumes = exports.DescribeAIDBClusterAttributeResponseBodyEndpointList = exports.DescribeAIDBClusterAttributeResponseBodyEndpointListNetInfoItems = exports.DescribeAIDBClusterAttributeResponseBodyDBNodes = exports.DescribeAIDBClusterAttributeResponseBodyDBNodesSupportedApis = exports.DescribeAIDBClusterAttributeResponseBodyDBNodesChildVolumes = void 0;
// This file is auto-generated, don't edit it
const $dara = __importStar(require("@darabonba/typescript"));
class DescribeAIDBClusterAttributeResponseBodyDBNodesChildVolumes extends $dara.Model {
    static names() {
        return {
            mountPath: 'MountPath',
            name: 'Name',
            sizeGB: 'SizeGB',
            storageCategory: 'StorageCategory',
            storageType: 'StorageType',
        };
    }
    static types() {
        return {
            mountPath: 'string',
            name: 'string',
            sizeGB: 'string',
            storageCategory: 'string',
            storageType: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.DescribeAIDBClusterAttributeResponseBodyDBNodesChildVolumes = DescribeAIDBClusterAttributeResponseBodyDBNodesChildVolumes;
class DescribeAIDBClusterAttributeResponseBodyDBNodesSupportedApis extends $dara.Model {
    static names() {
        return {
            apiName: 'ApiName',
            generationMode: 'GenerationMode',
            path: 'Path',
            protocol: 'Protocol',
        };
    }
    static types() {
        return {
            apiName: 'string',
            generationMode: 'string',
            path: 'string',
            protocol: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.DescribeAIDBClusterAttributeResponseBodyDBNodesSupportedApis = DescribeAIDBClusterAttributeResponseBodyDBNodesSupportedApis;
class DescribeAIDBClusterAttributeResponseBodyDBNodes extends $dara.Model {
    static names() {
        return {
            childVolumes: 'ChildVolumes',
            command: 'Command',
            containerEnv: 'ContainerEnv',
            cpuCores: 'CpuCores',
            creationTime: 'CreationTime',
            currentCapacity: 'CurrentCapacity',
            customModelName: 'CustomModelName',
            DBInstanceClass: 'DBInstanceClass',
            DBInstanceStatus: 'DBInstanceStatus',
            DBInstanceStatusDesc: 'DBInstanceStatusDesc',
            DBNodeClass: 'DBNodeClass',
            DBNodeDescription: 'DBNodeDescription',
            DBNodeId: 'DBNodeId',
            DBNodeStatus: 'DBNodeStatus',
            dedicatedHostModel: 'DedicatedHostModel',
            deployForm: 'DeployForm',
            directCommand: 'DirectCommand',
            displayModelName: 'DisplayModelName',
            GPU: 'GPU',
            imageName: 'ImageName',
            linkIP: 'LinkIP',
            logIndex: 'LogIndex',
            memorySize: 'MemorySize',
            modelId: 'ModelId',
            modelName: 'ModelName',
            modelParams: 'ModelParams',
            modelSpaceName: 'ModelSpaceName',
            modelType: 'ModelType',
            publicIp: 'PublicIp',
            supportedApis: 'SupportedApis',
            VNodeId: 'VNodeId',
            VPCId: 'VPCId',
            vSwitchId: 'VSwitchId',
            zoneId: 'ZoneId',
        };
    }
    static types() {
        return {
            childVolumes: { 'type': 'array', 'itemType': DescribeAIDBClusterAttributeResponseBodyDBNodesChildVolumes },
            command: 'string',
            containerEnv: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
            cpuCores: 'string',
            creationTime: 'string',
            currentCapacity: 'number',
            customModelName: 'string',
            DBInstanceClass: 'string',
            DBInstanceStatus: 'string',
            DBInstanceStatusDesc: 'string',
            DBNodeClass: 'string',
            DBNodeDescription: 'string',
            DBNodeId: 'string',
            DBNodeStatus: 'string',
            dedicatedHostModel: 'boolean',
            deployForm: 'string',
            directCommand: 'string',
            displayModelName: 'string',
            GPU: 'string',
            imageName: 'string',
            linkIP: 'string',
            logIndex: 'string',
            memorySize: 'string',
            modelId: 'any',
            modelName: 'string',
            modelParams: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
            modelSpaceName: 'string',
            modelType: 'string',
            publicIp: 'string',
            supportedApis: { 'type': 'array', 'itemType': DescribeAIDBClusterAttributeResponseBodyDBNodesSupportedApis },
            VNodeId: 'string',
            VPCId: 'string',
            vSwitchId: 'string',
            zoneId: 'string',
        };
    }
    validate() {
        if (Array.isArray(this.childVolumes)) {
            $dara.Model.validateArray(this.childVolumes);
        }
        if (this.containerEnv) {
            $dara.Model.validateMap(this.containerEnv);
        }
        if (this.modelParams) {
            $dara.Model.validateMap(this.modelParams);
        }
        if (Array.isArray(this.supportedApis)) {
            $dara.Model.validateArray(this.supportedApis);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.DescribeAIDBClusterAttributeResponseBodyDBNodes = DescribeAIDBClusterAttributeResponseBodyDBNodes;
class DescribeAIDBClusterAttributeResponseBodyEndpointListNetInfoItems extends $dara.Model {
    static names() {
        return {
            connectionString: 'ConnectionString',
            netType: 'NetType',
            port: 'Port',
        };
    }
    static types() {
        return {
            connectionString: 'string',
            netType: 'string',
            port: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.DescribeAIDBClusterAttributeResponseBodyEndpointListNetInfoItems = DescribeAIDBClusterAttributeResponseBodyEndpointListNetInfoItems;
class DescribeAIDBClusterAttributeResponseBodyEndpointList extends $dara.Model {
    static names() {
        return {
            netInfoItems: 'NetInfoItems',
        };
    }
    static types() {
        return {
            netInfoItems: { 'type': 'array', 'itemType': DescribeAIDBClusterAttributeResponseBodyEndpointListNetInfoItems },
        };
    }
    validate() {
        if (Array.isArray(this.netInfoItems)) {
            $dara.Model.validateArray(this.netInfoItems);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.DescribeAIDBClusterAttributeResponseBodyEndpointList = DescribeAIDBClusterAttributeResponseBodyEndpointList;
class DescribeAIDBClusterAttributeResponseBodyItemsChildVolumes extends $dara.Model {
    static names() {
        return {
            mountPath: 'MountPath',
            name: 'Name',
            sizeGB: 'SizeGB',
            storageCategory: 'StorageCategory',
            storageType: 'StorageType',
        };
    }
    static types() {
        return {
            mountPath: 'string',
            name: 'string',
            sizeGB: 'string',
            storageCategory: 'string',
            storageType: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.DescribeAIDBClusterAttributeResponseBodyItemsChildVolumes = DescribeAIDBClusterAttributeResponseBodyItemsChildVolumes;
class DescribeAIDBClusterAttributeResponseBodyItemsSupportedApis extends $dara.Model {
    static names() {
        return {
            apiName: 'ApiName',
            generationMode: 'GenerationMode',
            path: 'Path',
            protocol: 'Protocol',
        };
    }
    static types() {
        return {
            apiName: 'string',
            generationMode: 'string',
            path: 'string',
            protocol: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.DescribeAIDBClusterAttributeResponseBodyItemsSupportedApis = DescribeAIDBClusterAttributeResponseBodyItemsSupportedApis;
class DescribeAIDBClusterAttributeResponseBodyItems extends $dara.Model {
    static names() {
        return {
            childVolumes: 'ChildVolumes',
            command: 'Command',
            containerEnv: 'ContainerEnv',
            cpuCores: 'CpuCores',
            creationTime: 'CreationTime',
            currentCapacity: 'CurrentCapacity',
            customModelName: 'CustomModelName',
            DBInstanceClass: 'DBInstanceClass',
            DBInstanceStatus: 'DBInstanceStatus',
            DBInstanceStatusDesc: 'DBInstanceStatusDesc',
            DBNodeClass: 'DBNodeClass',
            DBNodeDescription: 'DBNodeDescription',
            DBNodeId: 'DBNodeId',
            DBNodeStatus: 'DBNodeStatus',
            dedicatedHostModel: 'DedicatedHostModel',
            deployForm: 'DeployForm',
            directCommand: 'DirectCommand',
            displayModelName: 'DisplayModelName',
            GPU: 'GPU',
            imageName: 'ImageName',
            linkIP: 'LinkIP',
            logIndex: 'LogIndex',
            memorySize: 'MemorySize',
            modelId: 'ModelId',
            modelName: 'ModelName',
            modelParams: 'ModelParams',
            modelSpaceName: 'ModelSpaceName',
            modelType: 'ModelType',
            publicIp: 'PublicIp',
            supportedApis: 'SupportedApis',
            VNodeId: 'VNodeId',
            VPCId: 'VPCId',
            vSwitchId: 'VSwitchId',
            zoneId: 'ZoneId',
        };
    }
    static types() {
        return {
            childVolumes: { 'type': 'array', 'itemType': DescribeAIDBClusterAttributeResponseBodyItemsChildVolumes },
            command: 'string',
            containerEnv: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
            cpuCores: 'string',
            creationTime: 'string',
            currentCapacity: 'number',
            customModelName: 'string',
            DBInstanceClass: 'string',
            DBInstanceStatus: 'string',
            DBInstanceStatusDesc: 'string',
            DBNodeClass: 'string',
            DBNodeDescription: 'string',
            DBNodeId: 'string',
            DBNodeStatus: 'string',
            dedicatedHostModel: 'boolean',
            deployForm: 'string',
            directCommand: 'string',
            displayModelName: 'string',
            GPU: 'string',
            imageName: 'string',
            linkIP: 'string',
            logIndex: 'string',
            memorySize: 'string',
            modelId: 'any',
            modelName: 'string',
            modelParams: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
            modelSpaceName: 'string',
            modelType: 'string',
            publicIp: 'string',
            supportedApis: { 'type': 'array', 'itemType': DescribeAIDBClusterAttributeResponseBodyItemsSupportedApis },
            VNodeId: 'string',
            VPCId: 'string',
            vSwitchId: 'string',
            zoneId: 'string',
        };
    }
    validate() {
        if (Array.isArray(this.childVolumes)) {
            $dara.Model.validateArray(this.childVolumes);
        }
        if (this.containerEnv) {
            $dara.Model.validateMap(this.containerEnv);
        }
        if (this.modelParams) {
            $dara.Model.validateMap(this.modelParams);
        }
        if (Array.isArray(this.supportedApis)) {
            $dara.Model.validateArray(this.supportedApis);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.DescribeAIDBClusterAttributeResponseBodyItems = DescribeAIDBClusterAttributeResponseBodyItems;
class DescribeAIDBClusterAttributeResponseBodySecurityIPGroups extends $dara.Model {
    static names() {
        return {
            DBInstanceIPArrayAttribute: 'DBInstanceIPArrayAttribute',
            DBInstanceIPArrayName: 'DBInstanceIPArrayName',
            securityIps: 'SecurityIps',
        };
    }
    static types() {
        return {
            DBInstanceIPArrayAttribute: 'string',
            DBInstanceIPArrayName: 'string',
            securityIps: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.DescribeAIDBClusterAttributeResponseBodySecurityIPGroups = DescribeAIDBClusterAttributeResponseBodySecurityIPGroups;
class DescribeAIDBClusterAttributeResponseBodySupportedApis extends $dara.Model {
    static names() {
        return {
            apiName: 'ApiName',
            generationMode: 'GenerationMode',
            path: 'Path',
            protocol: 'Protocol',
        };
    }
    static types() {
        return {
            apiName: 'string',
            generationMode: 'string',
            path: 'string',
            protocol: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.DescribeAIDBClusterAttributeResponseBodySupportedApis = DescribeAIDBClusterAttributeResponseBodySupportedApis;
class DescribeAIDBClusterAttributeResponseBodyTimeSlicesInfoTimeSlices extends $dara.Model {
    static names() {
        return {
            beginTime: 'BeginTime',
            endTime: 'EndTime',
        };
    }
    static types() {
        return {
            beginTime: 'string',
            endTime: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.DescribeAIDBClusterAttributeResponseBodyTimeSlicesInfoTimeSlices = DescribeAIDBClusterAttributeResponseBodyTimeSlicesInfoTimeSlices;
class DescribeAIDBClusterAttributeResponseBodyTimeSlicesInfo extends $dara.Model {
    static names() {
        return {
            timeSlices: 'TimeSlices',
        };
    }
    static types() {
        return {
            timeSlices: { 'type': 'array', 'itemType': DescribeAIDBClusterAttributeResponseBodyTimeSlicesInfoTimeSlices },
        };
    }
    validate() {
        if (Array.isArray(this.timeSlices)) {
            $dara.Model.validateArray(this.timeSlices);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.DescribeAIDBClusterAttributeResponseBodyTimeSlicesInfo = DescribeAIDBClusterAttributeResponseBodyTimeSlicesInfo;
class DescribeAIDBClusterAttributeResponseBodyVnodeKubernetesConfigLabels extends $dara.Model {
    static names() {
        return {
            key: 'Key',
            value: 'Value',
        };
    }
    static types() {
        return {
            key: 'string',
            value: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.DescribeAIDBClusterAttributeResponseBodyVnodeKubernetesConfigLabels = DescribeAIDBClusterAttributeResponseBodyVnodeKubernetesConfigLabels;
class DescribeAIDBClusterAttributeResponseBodyVnodeKubernetesConfigTaints extends $dara.Model {
    static names() {
        return {
            effect: 'Effect',
            key: 'Key',
            value: 'Value',
        };
    }
    static types() {
        return {
            effect: 'string',
            key: 'string',
            value: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.DescribeAIDBClusterAttributeResponseBodyVnodeKubernetesConfigTaints = DescribeAIDBClusterAttributeResponseBodyVnodeKubernetesConfigTaints;
class DescribeAIDBClusterAttributeResponseBodyVnodeKubernetesConfig extends $dara.Model {
    static names() {
        return {
            labels: 'Labels',
            taints: 'Taints',
        };
    }
    static types() {
        return {
            labels: { 'type': 'array', 'itemType': DescribeAIDBClusterAttributeResponseBodyVnodeKubernetesConfigLabels },
            taints: { 'type': 'array', 'itemType': DescribeAIDBClusterAttributeResponseBodyVnodeKubernetesConfigTaints },
        };
    }
    validate() {
        if (Array.isArray(this.labels)) {
            $dara.Model.validateArray(this.labels);
        }
        if (Array.isArray(this.taints)) {
            $dara.Model.validateArray(this.taints);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.DescribeAIDBClusterAttributeResponseBodyVnodeKubernetesConfig = DescribeAIDBClusterAttributeResponseBodyVnodeKubernetesConfig;
class DescribeAIDBClusterAttributeResponseBodyVolumes extends $dara.Model {
    static names() {
        return {
            mountPath: 'MountPath',
            name: 'Name',
            sizeGB: 'SizeGB',
            storageCategory: 'StorageCategory',
            storageType: 'StorageType',
        };
    }
    static types() {
        return {
            mountPath: 'string',
            name: 'string',
            sizeGB: 'string',
            storageCategory: 'string',
            storageType: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.DescribeAIDBClusterAttributeResponseBodyVolumes = DescribeAIDBClusterAttributeResponseBodyVolumes;
class DescribeAIDBClusterAttributeResponseBody extends $dara.Model {
    static names() {
        return {
            aiNodeType: 'AiNodeType',
            apiKey: 'ApiKey',
            baseModelName: 'BaseModelName',
            command: 'Command',
            containerEnv: 'ContainerEnv',
            creationTime: 'CreationTime',
            currentCapacity: 'CurrentCapacity',
            customModelName: 'CustomModelName',
            customOssBucketName: 'CustomOssBucketName',
            customOssBucketPath: 'CustomOssBucketPath',
            customOssPath: 'CustomOssPath',
            DBClusterDescription: 'DBClusterDescription',
            DBClusterId: 'DBClusterId',
            DBClusterStatus: 'DBClusterStatus',
            DBInstanceStatusDesc: 'DBInstanceStatusDesc',
            DBNodes: 'DBNodes',
            DBVersion: 'DBVersion',
            dedicatedHostModel: 'DedicatedHostModel',
            deployForm: 'DeployForm',
            directCommand: 'DirectCommand',
            displayModelName: 'DisplayModelName',
            ecsSecurityGroupId: 'EcsSecurityGroupId',
            endpointList: 'EndpointList',
            engineMetricCollectEnabled: 'EngineMetricCollectEnabled',
            expireTime: 'ExpireTime',
            expired: 'Expired',
            gatewayId: 'GatewayId',
            gpuMetricCollectEnabled: 'GpuMetricCollectEnabled',
            imageName: 'ImageName',
            inferenceEngine: 'InferenceEngine',
            internalIp: 'InternalIp',
            items: 'Items',
            KVCacheInstanceId: 'KVCacheInstanceId',
            kubeClusterId: 'KubeClusterId',
            lockMode: 'LockMode',
            maxQPM: 'MaxQPM',
            maxTPM: 'MaxTPM',
            modelId: 'ModelId',
            modelName: 'ModelName',
            modelParams: 'ModelParams',
            modelSpaceName: 'ModelSpaceName',
            modelType: 'ModelType',
            ossPath: 'OssPath',
            payType: 'PayType',
            pfsInstanceId: 'PfsInstanceId',
            pfsPath: 'PfsPath',
            previousCustomOssPath: 'PreviousCustomOssPath',
            publicIp: 'PublicIp',
            publicWeightId: 'PublicWeightId',
            regionId: 'RegionId',
            requestId: 'RequestId',
            runType: 'RunType',
            securityIPGroups: 'SecurityIPGroups',
            source: 'Source',
            storageType: 'StorageType',
            supportedApis: 'SupportedApis',
            timeSlicesInfo: 'TimeSlicesInfo',
            timeSlicesType: 'TimeSlicesType',
            VPCId: 'VPCId',
            vSwitchId: 'VSwitchId',
            vnodeKubernetesConfig: 'VnodeKubernetesConfig',
            volumes: 'Volumes',
            zoneId: 'ZoneId',
            zoneIds: 'ZoneIds',
        };
    }
    static types() {
        return {
            aiNodeType: 'string',
            apiKey: 'string',
            baseModelName: 'string',
            command: 'string',
            containerEnv: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
            creationTime: 'string',
            currentCapacity: 'number',
            customModelName: 'string',
            customOssBucketName: 'string',
            customOssBucketPath: 'string',
            customOssPath: 'string',
            DBClusterDescription: 'string',
            DBClusterId: 'string',
            DBClusterStatus: 'string',
            DBInstanceStatusDesc: 'string',
            DBNodes: { 'type': 'array', 'itemType': DescribeAIDBClusterAttributeResponseBodyDBNodes },
            DBVersion: 'string',
            dedicatedHostModel: 'boolean',
            deployForm: 'string',
            directCommand: 'string',
            displayModelName: 'string',
            ecsSecurityGroupId: 'string',
            endpointList: { 'type': 'array', 'itemType': DescribeAIDBClusterAttributeResponseBodyEndpointList },
            engineMetricCollectEnabled: 'boolean',
            expireTime: 'string',
            expired: 'boolean',
            gatewayId: 'string',
            gpuMetricCollectEnabled: 'boolean',
            imageName: 'string',
            inferenceEngine: 'string',
            internalIp: 'string',
            items: { 'type': 'array', 'itemType': DescribeAIDBClusterAttributeResponseBodyItems },
            KVCacheInstanceId: 'string',
            kubeClusterId: 'string',
            lockMode: 'string',
            maxQPM: 'string',
            maxTPM: 'string',
            modelId: 'any',
            modelName: 'string',
            modelParams: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
            modelSpaceName: 'string',
            modelType: 'string',
            ossPath: 'string',
            payType: 'string',
            pfsInstanceId: 'string',
            pfsPath: 'string',
            previousCustomOssPath: 'string',
            publicIp: 'string',
            publicWeightId: 'string',
            regionId: 'string',
            requestId: 'string',
            runType: 'string',
            securityIPGroups: { 'type': 'array', 'itemType': DescribeAIDBClusterAttributeResponseBodySecurityIPGroups },
            source: 'string',
            storageType: 'string',
            supportedApis: { 'type': 'array', 'itemType': DescribeAIDBClusterAttributeResponseBodySupportedApis },
            timeSlicesInfo: DescribeAIDBClusterAttributeResponseBodyTimeSlicesInfo,
            timeSlicesType: 'string',
            VPCId: 'string',
            vSwitchId: 'string',
            vnodeKubernetesConfig: DescribeAIDBClusterAttributeResponseBodyVnodeKubernetesConfig,
            volumes: { 'type': 'array', 'itemType': DescribeAIDBClusterAttributeResponseBodyVolumes },
            zoneId: 'string',
            zoneIds: 'string',
        };
    }
    validate() {
        if (this.containerEnv) {
            $dara.Model.validateMap(this.containerEnv);
        }
        if (Array.isArray(this.DBNodes)) {
            $dara.Model.validateArray(this.DBNodes);
        }
        if (Array.isArray(this.endpointList)) {
            $dara.Model.validateArray(this.endpointList);
        }
        if (Array.isArray(this.items)) {
            $dara.Model.validateArray(this.items);
        }
        if (this.modelParams) {
            $dara.Model.validateMap(this.modelParams);
        }
        if (Array.isArray(this.securityIPGroups)) {
            $dara.Model.validateArray(this.securityIPGroups);
        }
        if (Array.isArray(this.supportedApis)) {
            $dara.Model.validateArray(this.supportedApis);
        }
        if (this.timeSlicesInfo && typeof this.timeSlicesInfo.validate === 'function') {
            this.timeSlicesInfo.validate();
        }
        if (this.vnodeKubernetesConfig && typeof this.vnodeKubernetesConfig.validate === 'function') {
            this.vnodeKubernetesConfig.validate();
        }
        if (Array.isArray(this.volumes)) {
            $dara.Model.validateArray(this.volumes);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.DescribeAIDBClusterAttributeResponseBody = DescribeAIDBClusterAttributeResponseBody;
//# sourceMappingURL=DescribeAidbclusterAttributeResponseBody.js.map