// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAIDBClusterAttributeResponseBodyDBNodesChildVolumes extends $dara.Model {
  /**
   * @remarks
   * The actual mount path.
   * 
   * @example
   * /tmp/CrowdStrike
   */
  mountPath?: string;
  /**
   * @remarks
   * The name of the cloud disk.
   * 
   * @example
   * jueming
   */
  name?: string;
  /**
   * @remarks
   * The size of the cloud disk.
   * 
   * @example
   * 8192
   */
  sizeGB?: string;
  /**
   * @remarks
   * The storage type.
   * 
   * @example
   * PolarFs
   */
  storageCategory?: string;
  /**
   * @remarks
   * The storage class.
   * 
   * @example
   * PL1
   */
  storageType?: string;
  static names(): { [key: string]: string } {
    return {
      mountPath: 'MountPath',
      name: 'Name',
      sizeGB: 'SizeGB',
      storageCategory: 'StorageCategory',
      storageType: 'StorageType',
    };
  }

  static types(): { [key: string]: any } {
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

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAIDBClusterAttributeResponseBodyDBNodesSupportedApis extends $dara.Model {
  /**
   * @remarks
   * The name of the API supported by the database node.
   * 
   * @example
   * Completions
   */
  apiName?: string;
  /**
   * @remarks
   * The generation mode of the API.
   * 
   * @example
   * stream
   */
  generationMode?: string;
  /**
   * @remarks
   * The path of the supported API.
   * 
   * @example
   * /v1/chat/completions
   */
  path?: string;
  /**
   * @remarks
   * The protocol type of the supported API.
   * 
   * @example
   * HTTP
   */
  protocol?: string;
  static names(): { [key: string]: string } {
    return {
      apiName: 'ApiName',
      generationMode: 'GenerationMode',
      path: 'Path',
      protocol: 'Protocol',
    };
  }

  static types(): { [key: string]: any } {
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

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAIDBClusterAttributeResponseBodyDBNodes extends $dara.Model {
  /**
   * @remarks
   * The list of data cloud disks.
   */
  childVolumes?: DescribeAIDBClusterAttributeResponseBodyDBNodesChildVolumes[];
  /**
   * @remarks
   * The startup command currently used by the model. This field is an empty string if no record exists.
   * 
   * @example
   * python -m vllm.entrypoints.openai.api_server
   */
  command?: string;
  /**
   * @remarks
   * The container environment variable dictionary. The case of business keys and the nested JSON value types are preserved.
   */
  containerEnv?: { [key: string]: string };
  /**
   * @remarks
   * The number of CPU cores of the node.
   * 
   * @example
   * 2
   */
  cpuCores?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * The time follows the ISO 8601 standard in the yyyy-MM-ddTHH:mm:ssZ format. The time is displayed in UTC.
   * 
   * @example
   * 2020-08-14T05:58:42Z
   */
  creationTime?: string;
  /**
   * @remarks
   * The capacity of the model instance. This field is not returned if the read operation fails.
   * 
   * @example
   * 8000
   */
  currentCapacity?: number;
  /**
   * @remarks
   * The registered asset name of the custom model.
   * 
   * @example
   * Qwen3-32B
   */
  customModelName?: string;
  /**
   * @remarks
   * The specification code of the model instance. This parameter is empty when the code cannot be determined.
   * 
   * @example
   * polar.ai.g8.2xlarge
   */
  DBInstanceClass?: string;
  /**
   * @remarks
   * The model instance status. This uses the same criteria as the single-instance view.
   * 
   * @example
   * Running
   */
  DBInstanceStatus?: string;
  /**
   * @remarks
   * The description of the model instance status.
   * 
   * @example
   * Running
   */
  DBInstanceStatusDesc?: string;
  /**
   * @remarks
   * The cluster specifications.
   * 
   * @example
   * polar.pg.g8.8xlarge.gu30
   */
  DBNodeClass?: string;
  /**
   * @remarks
   * The node description.
   * 
   * @example
   * test
   */
  DBNodeDescription?: string;
  /**
   * @remarks
   * The node ID.
   * 
   * @example
   * pi-****************
   */
  DBNodeId?: string;
  /**
   * @remarks
   * The node status. Valid values:
   * * **Creating**: The node is being created. 
   * * **Running**: The node is running. 
   * * **Deleting**: The node is being deleted.  
   * * **Rebooting**: The node is being restarted.  
   * * **DBNodeCreating**: Nodes are being added.  
   * * **DBNodeDeleting**: Nodes are being deleted. 
   * * **ClassChanging**: The node specifications are being modified.  
   * * **MinorVersionUpgrading**: The minor version is being upgraded.
   * * **Maintaining**: The instance is being maintained.  
   * * **Switching**: The node is being switched.
   * 
   * @example
   * Running
   */
  DBNodeStatus?: string;
  /**
   * @remarks
   * The collection gating identifier of the dedicated model. For the deployment form, see DeployForm. This parameter is not returned when the identifier is unknown.
   * 
   * @example
   * true
   */
  dedicatedHostModel?: boolean;
  /**
   * @remarks
   * The deployment form. Valid values: shared and dedicated. This value is not inferred from DedicatedHostModel.
   * 
   * @example
   * dedicated
   */
  deployForm?: string;
  /**
   * @remarks
   * The direct startup command registered for the dedicated model.
   * 
   * @example
   * python -m vllm.entrypoints.openai.api_server
   */
  directCommand?: string;
  /**
   * @remarks
   * The current client-facing invocation name of the model instance.
   * 
   * @example
   * PFC
   */
  displayModelName?: string;
  /**
   * @remarks
   * The number of GPUs.
   * 
   * @example
   * 2
   */
  GPU?: string;
  /**
   * @remarks
   * The current running image of the single model. This parameter is empty when the image is unknown, and no fallback image is registered.
   * 
   * @example
   * registry.example.com/customer/model:v1
   */
  imageName?: string;
  /**
   * @remarks
   * The private IP address.
   * 
   * @example
   * 10.*.*12
   */
  linkIP?: string;
  /**
   * @remarks
   * The log indexing of the worker node.
   * 
   * @example
   * worker-0
   */
  logIndex?: string;
  /**
   * @remarks
   * The memory size of the node. Unit: MB.
   * 
   * @example
   * 8192
   */
  memorySize?: string;
  /**
   * @remarks
   * The valid registration ID of the custom model. This parameter is empty for public models or when the ID is unknown.
   * 
   * @example
   * 35
   */
  modelId?: any;
  /**
   * @remarks
   * The model name.
   * 
   * @example
   * Qwen3-Embedding-8B
   */
  modelName?: string;
  /**
   * @remarks
   * The model parameter dictionary. The case of business keys and the nested JSON value types are preserved.
   * 
   * @example
   * {"--context-length":"32768"}
   */
  modelParams?: { [key: string]: any };
  /**
   * @remarks
   * The name of the space to which the model belongs.
   * 
   * @example
   * my-model-space
   */
  modelSpaceName?: string;
  /**
   * @remarks
   * The model type.
   * 
   * @example
   * custom
   */
  modelType?: string;
  /**
   * @remarks
   * The public IP address.
   * 
   * @example
   * 101.101.101.101
   */
  publicIp?: string;
  /**
   * @remarks
   * The supported APIs.
   */
  supportedApis?: DescribeAIDBClusterAttributeResponseBodyDBNodesSupportedApis[];
  /**
   * @remarks
   * The ID of the Kubernetes virtual node.
   * 
   * @example
   * vn-***************
   */
  VNodeId?: string;
  /**
   * @remarks
   * The VPC ID.
   * 
   * @example
   * vpc-*******************
   */
  VPCId?: string;
  /**
   * @remarks
   * The vSwitch ID.
   * 
   * @example
   * vsw-*********************
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The zone.
   * 
   * @example
   * cn-hangzhou-d
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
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

  static types(): { [key: string]: any } {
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
    if(Array.isArray(this.childVolumes)) {
      $dara.Model.validateArray(this.childVolumes);
    }
    if(this.containerEnv) {
      $dara.Model.validateMap(this.containerEnv);
    }
    if(this.modelParams) {
      $dara.Model.validateMap(this.modelParams);
    }
    if(Array.isArray(this.supportedApis)) {
      $dara.Model.validateArray(this.supportedApis);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAIDBClusterAttributeResponseBodyEndpointListNetInfoItems extends $dara.Model {
  /**
   * @remarks
   * The database endpoint.
   * 
   * @example
   * pc-**********.rwlb.rds.aliyuncs.com
   */
  connectionString?: string;
  /**
   * @remarks
   * The network type of the connection string. Valid values:
   * 
   * - **Public**: public endpoint.
   * - **Private**: private endpoint.
   * - **Inner**: private endpoint (classic network).
   * 
   * @example
   * Public
   */
  netType?: string;
  /**
   * @remarks
   * The port number.
   * 
   * @example
   * 3306
   */
  port?: string;
  static names(): { [key: string]: string } {
    return {
      connectionString: 'ConnectionString',
      netType: 'NetType',
      port: 'Port',
    };
  }

  static types(): { [key: string]: any } {
    return {
      connectionString: 'string',
      netType: 'string',
      port: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAIDBClusterAttributeResponseBodyEndpointList extends $dara.Model {
  /**
   * @remarks
   * The list of network information of the instance.
   */
  netInfoItems?: DescribeAIDBClusterAttributeResponseBodyEndpointListNetInfoItems[];
  static names(): { [key: string]: string } {
    return {
      netInfoItems: 'NetInfoItems',
    };
  }

  static types(): { [key: string]: any } {
    return {
      netInfoItems: { 'type': 'array', 'itemType': DescribeAIDBClusterAttributeResponseBodyEndpointListNetInfoItems },
    };
  }

  validate() {
    if(Array.isArray(this.netInfoItems)) {
      $dara.Model.validateArray(this.netInfoItems);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAIDBClusterAttributeResponseBodyItemsChildVolumes extends $dara.Model {
  /**
   * @remarks
   * The actual mount path.
   * 
   * @example
   * /tmp/CrowdStrike
   */
  mountPath?: string;
  /**
   * @remarks
   * The name of the cloud disk.
   * 
   * @example
   * jueming
   */
  name?: string;
  /**
   * @remarks
   * The size of the cloud disk.
   * 
   * @example
   * 8192
   */
  sizeGB?: string;
  /**
   * @remarks
   * The storage type.
   * 
   * @example
   * PolarFs
   */
  storageCategory?: string;
  /**
   * @remarks
   * The storage class.
   * 
   * @example
   * PL1
   */
  storageType?: string;
  static names(): { [key: string]: string } {
    return {
      mountPath: 'MountPath',
      name: 'Name',
      sizeGB: 'SizeGB',
      storageCategory: 'StorageCategory',
      storageType: 'StorageType',
    };
  }

  static types(): { [key: string]: any } {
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

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAIDBClusterAttributeResponseBodyItemsSupportedApis extends $dara.Model {
  /**
   * @remarks
   * The name of the API supported by the database node.
   * 
   * @example
   * Completions
   */
  apiName?: string;
  /**
   * @remarks
   * The generation mode of the API.
   * 
   * @example
   * stream
   */
  generationMode?: string;
  /**
   * @remarks
   * The path of the supported API.
   * 
   * @example
   * /v1/chat/completions
   */
  path?: string;
  /**
   * @remarks
   * The protocol type of the supported API.
   * 
   * @example
   * HTTP
   */
  protocol?: string;
  static names(): { [key: string]: string } {
    return {
      apiName: 'ApiName',
      generationMode: 'GenerationMode',
      path: 'Path',
      protocol: 'Protocol',
    };
  }

  static types(): { [key: string]: any } {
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

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAIDBClusterAttributeResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The list of data cloud disks.
   */
  childVolumes?: DescribeAIDBClusterAttributeResponseBodyItemsChildVolumes[];
  /**
   * @remarks
   * The startup command currently used by the model. This field is an empty string if no record exists.
   * 
   * @example
   * python -m vllm.entrypoints.openai.api_server
   */
  command?: string;
  /**
   * @remarks
   * The container environment variable dictionary. The case of business keys and the nested JSON value types are preserved.
   */
  containerEnv?: { [key: string]: string };
  /**
   * @remarks
   * The number of CPU cores of the node.
   * 
   * @example
   * 2
   */
  cpuCores?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2020-08-14T05:58:42Z
   */
  creationTime?: string;
  /**
   * @remarks
   * The capacity of the model instance. This field is not returned if the read operation fails.
   * 
   * @example
   * 8000
   */
  currentCapacity?: number;
  /**
   * @remarks
   * The registered asset name of the custom model.
   * 
   * @example
   * Qwen3-32B
   */
  customModelName?: string;
  /**
   * @remarks
   * The specification code of the model instance. This parameter is empty when the code cannot be determined.
   * 
   * @example
   * polar.ai.g8.2xlarge
   */
  DBInstanceClass?: string;
  /**
   * @remarks
   * The instance status of the model. This field uses the same criteria as the single instance view.
   * 
   * @example
   * Running
   */
  DBInstanceStatus?: string;
  /**
   * @remarks
   * The description of the model instance status.
   * 
   * @example
   * Running
   */
  DBInstanceStatusDesc?: string;
  /**
   * @remarks
   * The cluster specifications.
   * 
   * @example
   * polar.pg.g8.8xlarge.gu30
   */
  DBNodeClass?: string;
  /**
   * @remarks
   * The node description.
   * 
   * @example
   * test
   */
  DBNodeDescription?: string;
  /**
   * @remarks
   * The node ID.
   * 
   * @example
   * pi-****************
   */
  DBNodeId?: string;
  /**
   * @remarks
   * The node status. Valid values:
   * * **Creating**: The node is being created. 
   * * **Running**: The node is running. 
   * * **Deleting**: The node is being deleted.  
   * * **Rebooting**: The node is being restarted.  
   * * **DBNodeCreating**: Nodes are being added.  
   * * **DBNodeDeleting**: Nodes are being deleted. 
   * * **ClassChanging**: The node specifications are being modified.  
   * * **MinorVersionUpgrading**: The minor version is being upgraded.
   * * **Maintaining**: The instance is being maintained.  
   * * **Switching**: The node is being switched.
   * 
   * @example
   * Running
   */
  DBNodeStatus?: string;
  /**
   * @remarks
   * The collection gating identifier of the dedicated model. For the deployment form, see DeployForm. This parameter is not returned when the identifier is unknown.
   * 
   * @example
   * true
   */
  dedicatedHostModel?: boolean;
  /**
   * @remarks
   * The deployment form. Valid values: shared and dedicated. This value is not inferred from DedicatedHostModel.
   * 
   * @example
   * dedicated
   */
  deployForm?: string;
  /**
   * @remarks
   * The direct startup command registered for the dedicated model.
   * 
   * @example
   * python -m vllm.entrypoints.openai.api_server
   */
  directCommand?: string;
  /**
   * @remarks
   * The current client-facing invocation name of the model instance.
   * 
   * @example
   * PFC
   */
  displayModelName?: string;
  /**
   * @remarks
   * The number of GPUs.
   * 
   * @example
   * 2
   */
  GPU?: string;
  /**
   * @remarks
   * The current running image of the single model. This parameter is empty when the image is unknown, and no fallback image is registered.
   * 
   * @example
   * registry.example.com/customer/model:v1
   */
  imageName?: string;
  /**
   * @remarks
   * The private IP address.
   * 
   * @example
   * 10.*.*12
   */
  linkIP?: string;
  /**
   * @remarks
   * The worker node log indexing.
   * 
   * @example
   * worker-0
   */
  logIndex?: string;
  /**
   * @remarks
   * The memory size of the node. Unit: MB.
   * 
   * @example
   * 8192
   */
  memorySize?: string;
  /**
   * @remarks
   * The valid registration ID of the custom model. This parameter is empty for public models or when the ID is unknown.
   * 
   * @example
   * 35
   */
  modelId?: any;
  /**
   * @remarks
   * The original name of the model asset. For the invocation name, refer to DisplayModelName.
   * 
   * @example
   * Qwen3-Embedding-8B
   */
  modelName?: string;
  /**
   * @remarks
   * The model parameter dictionary. The case of business keys and the nested JSON value types are preserved.
   * 
   * @example
   * {"--context-length":"32768"}
   */
  modelParams?: { [key: string]: any };
  /**
   * @remarks
   * The name of the space to which the model belongs.
   * 
   * @example
   * my-model-space
   */
  modelSpaceName?: string;
  /**
   * @remarks
   * The model type.
   * 
   * @example
   * custom
   */
  modelType?: string;
  /**
   * @remarks
   * The public IP address.
   * 
   * @example
   * 101.101.101.101
   */
  publicIp?: string;
  /**
   * @remarks
   * The supported APIs.
   */
  supportedApis?: DescribeAIDBClusterAttributeResponseBodyItemsSupportedApis[];
  /**
   * @remarks
   * The ID of the Kubernetes virtual node.
   * 
   * @example
   * vn-***************
   */
  VNodeId?: string;
  /**
   * @remarks
   * The VPC ID.
   * 
   * @example
   * vpc-*******************
   */
  VPCId?: string;
  /**
   * @remarks
   * The vSwitch ID.
   * 
   * @example
   * vsw-*********************
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The zone.
   * 
   * @example
   * cn-hangzhou-d
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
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

  static types(): { [key: string]: any } {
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
    if(Array.isArray(this.childVolumes)) {
      $dara.Model.validateArray(this.childVolumes);
    }
    if(this.containerEnv) {
      $dara.Model.validateMap(this.containerEnv);
    }
    if(this.modelParams) {
      $dara.Model.validateMap(this.modelParams);
    }
    if(Array.isArray(this.supportedApis)) {
      $dara.Model.validateArray(this.supportedApis);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAIDBClusterAttributeResponseBodySecurityIPGroups extends $dara.Model {
  /**
   * @remarks
   * The attribute of the whitelist group.
   * 
   * @example
   * default
   */
  DBInstanceIPArrayAttribute?: string;
  /**
   * @remarks
   * The name of the whitelist group.
   * 
   * @example
   * default
   */
  DBInstanceIPArrayName?: string;
  /**
   * @remarks
   * The list of IP addresses in the whitelist.
   * 
   * @example
   * 127.0.0.1
   */
  securityIps?: string;
  static names(): { [key: string]: string } {
    return {
      DBInstanceIPArrayAttribute: 'DBInstanceIPArrayAttribute',
      DBInstanceIPArrayName: 'DBInstanceIPArrayName',
      securityIps: 'SecurityIps',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBInstanceIPArrayAttribute: 'string',
      DBInstanceIPArrayName: 'string',
      securityIps: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAIDBClusterAttributeResponseBodySupportedApis extends $dara.Model {
  /**
   * @remarks
   * The name of the API supported by the database node.
   * 
   * @example
   * Completions
   */
  apiName?: string;
  /**
   * @remarks
   * The generation mode of the API.
   * 
   * @example
   * stream
   */
  generationMode?: string;
  /**
   * @remarks
   * The path of the supported API.
   * 
   * @example
   * /v1/chat/completions
   */
  path?: string;
  /**
   * @remarks
   * The protocol type of the supported API.
   * 
   * @example
   * HTTP
   */
  protocol?: string;
  static names(): { [key: string]: string } {
    return {
      apiName: 'ApiName',
      generationMode: 'GenerationMode',
      path: 'Path',
      protocol: 'Protocol',
    };
  }

  static types(): { [key: string]: any } {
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

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAIDBClusterAttributeResponseBodyTimeSlicesInfoTimeSlices extends $dara.Model {
  /**
   * @remarks
   * The start time of the time slice, in HH:mm format.
   * 
   * @example
   * 08:00
   */
  beginTime?: string;
  /**
   * @remarks
   * The end time of the time slice, in HH:mm format.
   * 
   * @example
   * 18:00
   */
  endTime?: string;
  static names(): { [key: string]: string } {
    return {
      beginTime: 'BeginTime',
      endTime: 'EndTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      beginTime: 'string',
      endTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAIDBClusterAttributeResponseBodyTimeSlicesInfo extends $dara.Model {
  /**
   * @remarks
   * The list of time slices for pay-as-you-go billing.
   */
  timeSlices?: DescribeAIDBClusterAttributeResponseBodyTimeSlicesInfoTimeSlices[];
  static names(): { [key: string]: string } {
    return {
      timeSlices: 'TimeSlices',
    };
  }

  static types(): { [key: string]: any } {
    return {
      timeSlices: { 'type': 'array', 'itemType': DescribeAIDBClusterAttributeResponseBodyTimeSlicesInfoTimeSlices },
    };
  }

  validate() {
    if(Array.isArray(this.timeSlices)) {
      $dara.Model.validateArray(this.timeSlices);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAIDBClusterAttributeResponseBodyVnodeKubernetesConfigLabels extends $dara.Model {
  /**
   * @remarks
   * The key of the node label.
   * 
   * @example
   * environment
   */
  key?: string;
  /**
   * @remarks
   * The value of the node label.
   * 
   * @example
   * production
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAIDBClusterAttributeResponseBodyVnodeKubernetesConfigTaints extends $dara.Model {
  /**
   * @remarks
   * The scheduling effect of the node taint.
   * 
   * @example
   * NoSchedule
   */
  effect?: string;
  /**
   * @remarks
   * The key of the node taint.
   * 
   * @example
   * dedicated
   */
  key?: string;
  /**
   * @remarks
   * The value of the node taint.
   * 
   * @example
   * groupName
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      effect: 'Effect',
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      effect: 'string',
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAIDBClusterAttributeResponseBodyVnodeKubernetesConfig extends $dara.Model {
  /**
   * @remarks
   * The list of Kubernetes node labels.
   */
  labels?: DescribeAIDBClusterAttributeResponseBodyVnodeKubernetesConfigLabels[];
  /**
   * @remarks
   * The list of Kubernetes node taints.
   */
  taints?: DescribeAIDBClusterAttributeResponseBodyVnodeKubernetesConfigTaints[];
  static names(): { [key: string]: string } {
    return {
      labels: 'Labels',
      taints: 'Taints',
    };
  }

  static types(): { [key: string]: any } {
    return {
      labels: { 'type': 'array', 'itemType': DescribeAIDBClusterAttributeResponseBodyVnodeKubernetesConfigLabels },
      taints: { 'type': 'array', 'itemType': DescribeAIDBClusterAttributeResponseBodyVnodeKubernetesConfigTaints },
    };
  }

  validate() {
    if(Array.isArray(this.labels)) {
      $dara.Model.validateArray(this.labels);
    }
    if(Array.isArray(this.taints)) {
      $dara.Model.validateArray(this.taints);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAIDBClusterAttributeResponseBodyVolumes extends $dara.Model {
  /**
   * @remarks
   * The mount path in the container.
   * 
   * @example
   * /var/run/secrets/kubernetes.io/serviceaccount
   */
  mountPath?: string;
  /**
   * @remarks
   * The name of the cloud disk.
   * 
   * @example
   * jueming
   */
  name?: string;
  /**
   * @remarks
   * The storage size.
   * 
   * @example
   * 8192
   */
  sizeGB?: string;
  /**
   * @remarks
   * The storage type.
   * 
   * @example
   * PL1
   */
  storageCategory?: string;
  /**
   * @remarks
   * The storage class.
   * 
   * @example
   * PolarFs
   */
  storageType?: string;
  static names(): { [key: string]: string } {
    return {
      mountPath: 'MountPath',
      name: 'Name',
      sizeGB: 'SizeGB',
      storageCategory: 'StorageCategory',
      storageType: 'StorageType',
    };
  }

  static types(): { [key: string]: any } {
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

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAIDBClusterAttributeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The node type. Valid values:
   * 
   * - **vnode**: ACK-managed.
   * - **container**: logon-enabled container.
   * - **maas**: model service.
   * 
   * @example
   * vnode
   */
  aiNodeType?: string;
  /**
   * @remarks
   * The API key.
   * 
   * @example
   * example-api-key-123456
   */
  apiKey?: string;
  /**
   * @remarks
   * The name of the registered foundation model.
   * 
   * @example
   * qwen3-32b
   */
  baseModelName?: string;
  /**
   * @remarks
   * The startup command currently used by the model service.
   * 
   * @example
   * python -m vllm.entrypoints.openai.api_server
   */
  command?: string;
  /**
   * @remarks
   * The container environment variable dictionary. The case of business keys and the nested JSON value types are preserved.
   */
  containerEnv?: { [key: string]: string };
  /**
   * @remarks
   * The time when the cluster was created. The time is displayed in ISO 8601 format in UTC (YYYY-MM-DDTHH:mm:ssZ).
   * 
   * @example
   * 2020-08-14T05:58:42Z
   */
  creationTime?: string;
  /**
   * @remarks
   * The current measured model capacity of the instance. The abstract capacity unit is 1000, which is equivalent to one L20N card.
   * 
   * @example
   * 8000
   */
  currentCapacity?: number;
  /**
   * @remarks
   * The registered asset name of the custom model.
   * 
   * @example
   * Qwen3-32B
   */
  customModelName?: string;
  /**
   * @remarks
   * The name of the OSS bucket for weights.
   * 
   * @example
   * model-bucket
   */
  customOssBucketName?: string;
  /**
   * @remarks
   * The path within the OSS bucket for weights.
   * 
   * @example
   * /models/qwen3
   */
  customOssBucketPath?: string;
  /**
   * @remarks
   * The custom model OSS path currently used by the instance.
   * 
   * @example
   * /my-model-bucket/models/qwen3
   */
  customOssPath?: string;
  /**
   * @remarks
   * The cluster description. Fuzzy match is supported.
   * 
   * @example
   * test
   */
  DBClusterDescription?: string;
  /**
   * @remarks
   * The cluster ID.
   * 
   * @example
   * pc-**************
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The cluster status. Valid values:
   * 
   * - **Creating**: The cluster is being created.
   * - **Running**: The cluster is running.
   * - **Deleting**: The cluster is being released.
   * - **DBNodeCreating**: Nodes are being added.
   * - **DBNodeDeleting**: Nodes are being deleted.
   * - **ClassChanging**: The node specifications are being changed. 
   * - **Deleted**: The cluster is released.
   * 
   * @example
   * Running
   */
  DBClusterStatus?: string;
  /**
   * @remarks
   * The database instance status description. ACTIVATION indicates that the instance is running.
   * 
   * @example
   * ACTIVATION
   */
  DBInstanceStatusDesc?: string;
  /**
   * @remarks
   * The details of the node information.
   */
  DBNodes?: DescribeAIDBClusterAttributeResponseBodyDBNodes[];
  /**
   * @remarks
   * The cluster version. Valid values:
   * 
   * - **1.0**
   * - **2.0**
   * - **3.0**
   * 
   * @example
   * 1.0
   */
  DBVersion?: string;
  /**
   * @remarks
   * Indicates whether the dedicated host mode is used.
   * 
   * @example
   * true
   */
  dedicatedHostModel?: boolean;
  /**
   * @remarks
   * The deployment mode. Valid values: shared or dedicated. This field is independent of the ModelType asset type.
   * 
   * @example
   * dedicated
   */
  deployForm?: string;
  /**
   * @remarks
   * The direct startup command registered for the dedicated model.
   * 
   * @example
   * python -m vllm.entrypoints.openai.api_server
   */
  directCommand?: string;
  /**
   * @remarks
   * The current client-facing invocation name of the model instance.
   * 
   * @example
   * PFC
   */
  displayModelName?: string;
  /**
   * @remarks
   * The ID of the security group.
   * 
   * @example
   * sg-xxxxxx
   */
  ecsSecurityGroupId?: string;
  /**
   * @remarks
   * The list of network endpoint addresses of the instance.
   */
  endpointList?: DescribeAIDBClusterAttributeResponseBodyEndpointList[];
  /**
   * @remarks
   * Indicates whether engine metric collection is enabled. This field is not returned if the status is unknown.
   * 
   * @example
   * true
   */
  engineMetricCollectEnabled?: boolean;
  /**
   * @remarks
   * The expiration time of the cluster.
   * 
   * > A specific value is returned only for clusters whose billing method is **Prepaid** (subscription). For **Postpaid** (pay-as-you-go) clusters, an empty value is returned.
   * 
   * The time is displayed in ISO 8601 format in UTC (YYYY-MM-DDTHH:mm:ssZ).
   * 
   * @example
   * 2020-11-14T16:00:00Z
   */
  expireTime?: string;
  /**
   * @remarks
   * Indicates whether the cluster has expired. Valid values:
   * 
   * - **true**
   * 
   * - **false**
   * 
   * @example
   * false
   */
  expired?: boolean;
  /**
   * @remarks
   * The AI gateway instance ID.
   * 
   * @example
   * pg-2ze24rr575j5b18cg
   */
  gatewayId?: string;
  /**
   * @remarks
   * Indicates whether GPU metric collection is enabled. This field is not returned if the status is unknown.
   * 
   * @example
   * true
   */
  gpuMetricCollectEnabled?: boolean;
  /**
   * @remarks
   * The current running image of the single model. This field is empty if the image cannot be determined.
   * 
   * @example
   * registry.example.com/customer/model:v1
   */
  imageName?: string;
  /**
   * @remarks
   * The model inference engine.
   * 
   * @example
   * sglang
   */
  inferenceEngine?: string;
  /**
   * @remarks
   * The internal IP address.
   * 
   * @example
   * 10.*.*.72
   */
  internalIp?: string;
  /**
   * @remarks
   * The list of models returned in the space view, or the list of worker nodes returned in the single model view.
   */
  items?: DescribeAIDBClusterAttributeResponseBodyItems[];
  /**
   * @remarks
   * The ID of the KVCache instance.
   * 
   * @example
   * pkv-xxxxx
   */
  KVCacheInstanceId?: string;
  /**
   * @remarks
   * The ACK cluster ID.
   * 
   * @example
   * ack-example-cluster-id
   */
  kubeClusterId?: string;
  /**
   * @remarks
   * The lock mode of the instance. Valid value: **lock**, which indicates that the instance has automatically expired or has an overdue payment.
   * 
   * @example
   * Unlock
   */
  lockMode?: string;
  /**
   * @remarks
   * The maximum number of requests per minute.
   * 
   * @example
   * 20
   */
  maxQPM?: string;
  /**
   * @remarks
   * The maximum number of tokens allowed per minute.
   * 
   * @example
   * 10000
   */
  maxTPM?: string;
  /**
   * @remarks
   * The valid registration ID of the custom model. This parameter is empty for public models or when the ID is unknown.
   * 
   * @example
   * 35
   */
  modelId?: any;
  /**
   * @remarks
   * The model name.
   * 
   * @example
   * Qwen3-Embedding-8B
   */
  modelName?: string;
  /**
   * @remarks
   * The model parameter dictionary. The case of business keys and the nested JSON value types are preserved.
   * 
   * @example
   * {"--context-length":"32768"}
   */
  modelParams?: { [key: string]: any };
  /**
   * @remarks
   * The name of the space to which the model belongs.
   * 
   * @example
   * my-model-space
   */
  modelSpaceName?: string;
  /**
   * @remarks
   * The model type.
   * 
   * @example
   * custom
   */
  modelType?: string;
  /**
   * @remarks
   * The OSS weight path of the model.
   * 
   * @example
   * /model-bucket/models/qwen3
   */
  ossPath?: string;
  /**
   * @remarks
   * The billing method. Valid values:
   * 
   * - **Postpaid**: pay-as-you-go.
   * - **Prepaid**: subscription.
   * 
   * @example
   * Postpaid
   */
  payType?: string;
  /**
   * @remarks
   * The ID of the PFS instance for the weight source.
   * 
   * @example
   * pfs-example
   */
  pfsInstanceId?: string;
  /**
   * @remarks
   * The absolute path of the weights in PFS.
   * 
   * @example
   * /weights/qwen3
   */
  pfsPath?: string;
  /**
   * @remarks
   * The custom model OSS path used before the last change.
   * 
   * @example
   * /my-model-bucket/models/qwen2
   */
  previousCustomOssPath?: string;
  /**
   * @remarks
   * The public IP address.
   * 
   * @example
   * 8.xxx.xxx.xxx
   */
  publicIp?: string;
  /**
   * @remarks
   * The identifier of the public weight model.
   * 
   * @example
   * qwen3-32b
   */
  publicWeightId?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * EBEAA83D-1734-42E3-85E3-E25F6E******
   */
  requestId?: string;
  /**
   * @remarks
   * The architecture type. Valid values:
   * 
   * - **container**: AI container.
   * - **ainode**: AI node.
   * 
   * @example
   * container
   */
  runType?: string;
  /**
   * @remarks
   * The IP address whitelist groups of the model instance.
   */
  securityIPGroups?: DescribeAIDBClusterAttributeResponseBodySecurityIPGroups[];
  /**
   * @remarks
   * The weight source. Valid values: oss, pfs, or public.
   * 
   * @example
   * pfs
   */
  source?: string;
  /**
   * @remarks
   * The storage type. Valid values for Enterprise Edition:
   * - **PSL5**
   * - **PSL4**
   * 
   * Valid values for Standard Edition:
   * - **ESSDPL0**
   * - **ESSDPL1**
   * - **ESSDPL2**
   * - **ESSDPL3**
   * - **ESSDAUTOPL**
   * 
   * @example
   * essdpl1
   */
  storageType?: string;
  /**
   * @remarks
   * The list of APIs supported by the model.
   */
  supportedApis?: DescribeAIDBClusterAttributeResponseBodySupportedApis[];
  /**
   * @remarks
   * The time slice configuration for pay-as-you-go billing.
   */
  timeSlicesInfo?: DescribeAIDBClusterAttributeResponseBodyTimeSlicesInfo;
  /**
   * @remarks
   * The cycle type of the time slice configuration, such as daily. This field represents the name of the cycle type, not a date or timestamp, and is not subject to time zones or time formats.
   * 
   * @example
   * daily
   */
  timeSlicesType?: string;
  /**
   * @remarks
   * The ID of the virtual private cloud (VPC) specified for zone switching.
   * 
   * @example
   * vpc-*******************
   */
  VPCId?: string;
  /**
   * @remarks
   * The vSwitch ID.
   * 
   * > If VPCId is specified, VSwitchId is required.
   * 
   * @example
   * vsw-*********************
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The Kubernetes configuration of the virtual node.
   */
  vnodeKubernetesConfig?: DescribeAIDBClusterAttributeResponseBodyVnodeKubernetesConfig;
  /**
   * @remarks
   * The list of data cloud disks.
   */
  volumes?: DescribeAIDBClusterAttributeResponseBodyVolumes[];
  /**
   * @remarks
   * The zone ID of the PolarDB cluster node.
   * 
   * @example
   * cn-hangzhou-d
   */
  zoneId?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-hangzhou-i,cn-hangzhou-g
   */
  zoneIds?: string;
  static names(): { [key: string]: string } {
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

  static types(): { [key: string]: any } {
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
    if(this.containerEnv) {
      $dara.Model.validateMap(this.containerEnv);
    }
    if(Array.isArray(this.DBNodes)) {
      $dara.Model.validateArray(this.DBNodes);
    }
    if(Array.isArray(this.endpointList)) {
      $dara.Model.validateArray(this.endpointList);
    }
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    if(this.modelParams) {
      $dara.Model.validateMap(this.modelParams);
    }
    if(Array.isArray(this.securityIPGroups)) {
      $dara.Model.validateArray(this.securityIPGroups);
    }
    if(Array.isArray(this.supportedApis)) {
      $dara.Model.validateArray(this.supportedApis);
    }
    if(this.timeSlicesInfo && typeof (this.timeSlicesInfo as any).validate === 'function') {
      (this.timeSlicesInfo as any).validate();
    }
    if(this.vnodeKubernetesConfig && typeof (this.vnodeKubernetesConfig as any).validate === 'function') {
      (this.vnodeKubernetesConfig as any).validate();
    }
    if(Array.isArray(this.volumes)) {
      $dara.Model.validateArray(this.volumes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

