// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListNodeInstanceTypeResponseBodyNodeInstanceTypeModelsWuyingServerModelMetaInfo extends $dara.Model {
  /**
   * @remarks
   * The default inference engine of the model under the current specification. This parameter is empty when not configured.
   * 
   * @example
   * vLLM
   */
  defaultInferenceEngine?: string;
  /**
   * @remarks
   * The model description returned in the requested language. This parameter falls back to zh-CN when the corresponding text is missing.
   * 
   * @example
   * Supports text generation
   */
  description?: string;
  /**
   * @remarks
   * The model display properties for the current specification, such as the output resolution and the reference duration for video generation.
   * 
   * @example
   * {"outputResolution":"768P","evaluationTimes":"65–70"}
   */
  displayProperties?: { [key: string]: any };
  /**
   * @remarks
   * The reference first token latency, in seconds. This parameter is empty when not evaluated.
   * 
   * @example
   * 0.5
   */
  firstTokenLatencySeconds?: number;
  /**
   * @remarks
   * The ID of the central image used by the model under the current specification.
   * 
   * @example
   * m-example-image
   */
  imageId?: string;
  /**
   * @remarks
   * The list of input modalities.
   * 
   * @example
   * ["text"]
   */
  inputModalities?: string[];
  /**
   * @remarks
   * The reference input processing speed of the entire machine, in tokens/s. This parameter is empty when not configured.
   * 
   * @example
   * 500
   */
  machineInputTokensPerSecond?: number;
  /**
   * @remarks
   * The reference output processing speed of the entire machine, in tokens/s. This parameter is empty when not configured.
   * 
   * @example
   * 70
   */
  machineOutputTokensPerSecond?: number;
  /**
   * @remarks
   * The default maximum context length, in tokens.
   * 
   * @example
   * 32768
   */
  maxModelLen?: number;
  /**
   * @remarks
   * The upper limit of the configurable maximum contextual length, in tokens, including the border.
   * 
   * @example
   * 65536
   */
  maxModelLenMax?: number;
  /**
   * @remarks
   * The lower limit of the configurable maximum contextual length, in tokens, including the border.
   * 
   * @example
   * 1024
   */
  maxModelLenMin?: number;
  /**
   * @remarks
   * The upper limit of the configurable maximum concurrency, inclusive.
   * 
   * @example
   * 16
   */
  maxNumSeqsMax?: number;
  /**
   * @remarks
   * The lower limit of the configurable maximum concurrency, inclusive.
   * 
   * @example
   * 1
   */
  maxNumSeqsMin?: number;
  /**
   * @remarks
   * The model ID.
   * 
   * @example
   * demo-model
   */
  modelId?: string;
  /**
   * @remarks
   * The display name of the model.
   * 
   * @example
   * Sample model
   */
  modelName?: string;
  /**
   * @remarks
   * The list of output modalities.
   * 
   * @example
   * ["text"]
   */
  outputModalities?: string[];
  /**
   * @remarks
   * Specifies whether the model is recommended to use the current specification. The default value is false when not configured.
   * 
   * @example
   * true
   */
  recommended?: boolean;
  /**
   * @remarks
   * The recommended maximum concurrency.
   * 
   * @example
   * 8
   */
  recommendedMaxNumSeqs?: number;
  /**
   * @remarks
   * The model runtime parameters and their default values for the current specification.
   * 
   * @example
   * {"serviceType":"fl2va","steps":4}
   */
  runConfigDefaults?: { [key: string]: any };
  /**
   * @remarks
   * The list of available values for each runtime parameter. Only parameters configured with enumerations are returned, and the JSON value types of the options are preserved.
   * 
   * @example
   * {"serviceType":["fl2va","ref2va"],"steps":[4,20,50]}
   */
  runConfigOptions?: { [key: string]: any[] };
  static names(): { [key: string]: string } {
    return {
      defaultInferenceEngine: 'DefaultInferenceEngine',
      description: 'Description',
      displayProperties: 'DisplayProperties',
      firstTokenLatencySeconds: 'FirstTokenLatencySeconds',
      imageId: 'ImageId',
      inputModalities: 'InputModalities',
      machineInputTokensPerSecond: 'MachineInputTokensPerSecond',
      machineOutputTokensPerSecond: 'MachineOutputTokensPerSecond',
      maxModelLen: 'MaxModelLen',
      maxModelLenMax: 'MaxModelLenMax',
      maxModelLenMin: 'MaxModelLenMin',
      maxNumSeqsMax: 'MaxNumSeqsMax',
      maxNumSeqsMin: 'MaxNumSeqsMin',
      modelId: 'ModelId',
      modelName: 'ModelName',
      outputModalities: 'OutputModalities',
      recommended: 'Recommended',
      recommendedMaxNumSeqs: 'RecommendedMaxNumSeqs',
      runConfigDefaults: 'RunConfigDefaults',
      runConfigOptions: 'RunConfigOptions',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultInferenceEngine: 'string',
      description: 'string',
      displayProperties: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      firstTokenLatencySeconds: 'number',
      imageId: 'string',
      inputModalities: { 'type': 'array', 'itemType': 'string' },
      machineInputTokensPerSecond: 'number',
      machineOutputTokensPerSecond: 'number',
      maxModelLen: 'number',
      maxModelLenMax: 'number',
      maxModelLenMin: 'number',
      maxNumSeqsMax: 'number',
      maxNumSeqsMin: 'number',
      modelId: 'string',
      modelName: 'string',
      outputModalities: { 'type': 'array', 'itemType': 'string' },
      recommended: 'boolean',
      recommendedMaxNumSeqs: 'number',
      runConfigDefaults: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      runConfigOptions: { 'type': 'map', 'keyType': 'string', 'valueType': { 'type': 'array', 'itemType': 'any' } },
    };
  }

  validate() {
    if(this.displayProperties) {
      $dara.Model.validateMap(this.displayProperties);
    }
    if(Array.isArray(this.inputModalities)) {
      $dara.Model.validateArray(this.inputModalities);
    }
    if(Array.isArray(this.outputModalities)) {
      $dara.Model.validateArray(this.outputModalities);
    }
    if(this.runConfigDefaults) {
      $dara.Model.validateMap(this.runConfigDefaults);
    }
    if(this.runConfigOptions) {
      $dara.Model.validateMap(this.runConfigOptions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListNodeInstanceTypeResponseBodyNodeInstanceTypeModels extends $dara.Model {
  /**
   * @remarks
   * The number of vCPUs.
   * 
   * @example
   * 4
   */
  cpu?: string;
  /**
   * @remarks
   * The GPU memory capacity of a single full card, in MB. This parameter is empty when not configured.
   * 
   * @example
   * 49152
   */
  ecsGpuMemory?: number;
  /**
   * @remarks
   * The fixed system cloud disk size of the instance type, in GiB. This parameter is not returned if the size is not limited.
   * 
   * @example
   * 200
   */
  fixedSystemDiskSize?: number;
  /**
   * @remarks
   * The number of GPUs.
   * 
   * @example
   * 2
   */
  gpu?: string;
  /**
   * @remarks
   * The size of the GPU memory, in MB.
   * 
   * @example
   * 8192
   */
  gpuMemory?: number;
  /**
   * @remarks
   * The GPU model for the optional model specification.
   * 
   * @example
   * RTX 5880
   */
  gpuSpec?: string;
  /**
   * @remarks
   * The maximum number of concurrent sessions, which is the number of sessions that can be connected to a single resource at the same time. If too many sessions are connected at the same time, the user experience of the application may degrade. The valid values vary based on the resource specification. The valid values for each resource specification are as follows:
   * 
   * - appstreaming.general.2c4g: 1
   * - appstreaming.general.4c8g: 1 to 2
   * - appstreaming.general.8c16g: 1 to 4
   * - appstreaming.vgpu.8c16g.4g: 1 to 4
   * - appstreaming.vgpu.8c31g.16g: 1 to 4
   * - appstreaming.vgpu.14c93g.12g: 1 to 7
   * - appstreaming.vgpu.4c10g.2gt4: 1 to 2
   * - appstreaming.vgpu.4c16g.2ga10: 1 to 2
   * - appstreaming.vgpu.8c16g.4g: 1 to 4
   * - appstreaming.vgpu.8c31g.16g: 1 to 4
   * - appstreaming.vgpu.8c16g.4gt4: 1 to 4
   * - appstreaming.vgpu.8c32g.4ga10: 1 to 4
   * - appstreaming.vgpu.12c46g.11g28: 1 to 6
   * - appstreaming.vgpu.14c93g.12g: 1 to 7
   * - appstreaming.vgpu.16c32g.8g: 1 to 8
   * - appstreaming.vgpu.16c62g.8ga10: 1 to 8
   * 
   * @example
   * 4
   */
  maxCapacity?: number;
  /**
   * @remarks
   * The memory size. Unit: MB.
   * 
   * @example
   * 8192
   */
  memory?: number;
  /**
   * @remarks
   * The ID of the resource specification type.
   * 
   * @example
   * appstreaming.vgpu.4c8g.2g
   */
  nodeInstanceType?: string;
  /**
   * @remarks
   * The resource specification family.
   * 
   * @example
   * appstreaming.vgpu
   */
  nodeInstanceTypeFamily?: string;
  /**
   * @remarks
   * The name of the resource specification.
   * 
   * @example
   * Wuying-General-purpose_4vCPU8GB
   */
  nodeTypeName?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1CBAFFAB-B697-4049-A9B1-67E1FC5F****
   */
  requestId?: string;
  /**
   * @remarks
   * The deployment parameters of the selected model under the current specification. This parameter is returned when a model is selected.
   */
  wuyingServerModelMetaInfo?: ListNodeInstanceTypeResponseBodyNodeInstanceTypeModelsWuyingServerModelMetaInfo;
  static names(): { [key: string]: string } {
    return {
      cpu: 'Cpu',
      ecsGpuMemory: 'EcsGpuMemory',
      fixedSystemDiskSize: 'FixedSystemDiskSize',
      gpu: 'Gpu',
      gpuMemory: 'GpuMemory',
      gpuSpec: 'GpuSpec',
      maxCapacity: 'MaxCapacity',
      memory: 'Memory',
      nodeInstanceType: 'NodeInstanceType',
      nodeInstanceTypeFamily: 'NodeInstanceTypeFamily',
      nodeTypeName: 'NodeTypeName',
      requestId: 'RequestId',
      wuyingServerModelMetaInfo: 'WuyingServerModelMetaInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cpu: 'string',
      ecsGpuMemory: 'number',
      fixedSystemDiskSize: 'number',
      gpu: 'string',
      gpuMemory: 'number',
      gpuSpec: 'string',
      maxCapacity: 'number',
      memory: 'number',
      nodeInstanceType: 'string',
      nodeInstanceTypeFamily: 'string',
      nodeTypeName: 'string',
      requestId: 'string',
      wuyingServerModelMetaInfo: ListNodeInstanceTypeResponseBodyNodeInstanceTypeModelsWuyingServerModelMetaInfo,
    };
  }

  validate() {
    if(this.wuyingServerModelMetaInfo && typeof (this.wuyingServerModelMetaInfo as any).validate === 'function') {
      (this.wuyingServerModelMetaInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListNodeInstanceTypeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of resource specifications.
   */
  nodeInstanceTypeModels?: ListNodeInstanceTypeResponseBodyNodeInstanceTypeModels[];
  /**
   * @remarks
   * The page number of the current query results.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of query results per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1CBAFFAB-B697-4049-A9B1-67E1FC5F****
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of query results.
   * 
   * @example
   * 6
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      nodeInstanceTypeModels: 'NodeInstanceTypeModels',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nodeInstanceTypeModels: { 'type': 'array', 'itemType': ListNodeInstanceTypeResponseBodyNodeInstanceTypeModels },
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.nodeInstanceTypeModels)) {
      $dara.Model.validateArray(this.nodeInstanceTypeModels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

