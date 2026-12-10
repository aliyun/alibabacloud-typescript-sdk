// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyAIDBClusterModelResponseBodyHeadDiffs extends $dara.Model {
  /**
   * @remarks
   * The name of the changed field.
   * 
   * @example
   * ModelParams
   */
  field?: string;
  /**
   * @remarks
   * The field value after the change.
   * 
   * @example
   * 32768
   */
  newValue?: string;
  /**
   * @remarks
   * The field value before the change.
   * 
   * @example
   * 16384
   */
  oldValue?: string;
  static names(): { [key: string]: string } {
    return {
      field: 'Field',
      newValue: 'NewValue',
      oldValue: 'OldValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      field: 'string',
      newValue: 'string',
      oldValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModifyAIDBClusterModelResponseBodyWorkerDiffs extends $dara.Model {
  /**
   * @remarks
   * The name of the changed field.
   * 
   * @example
   * ModelParams
   */
  field?: string;
  /**
   * @remarks
   * The field value after the change.
   * 
   * @example
   * 32768
   */
  newValue?: string;
  /**
   * @remarks
   * The field value before the change.
   * 
   * @example
   * 16384
   */
  oldValue?: string;
  static names(): { [key: string]: string } {
    return {
      field: 'Field',
      newValue: 'NewValue',
      oldValue: 'OldValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      field: 'string',
      newValue: 'string',
      oldValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModifyAIDBClusterModelResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the request is a dry run.
   * 
   * @example
   * true
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The list of container environment variable names removed in this change.
   */
  environmentVariableRemovals?: string[];
  /**
   * @remarks
   * The container environment variables added or updated in this change. The key is the variable name.
   */
  environmentVariableUpserts?: { [key: string]: string };
  /**
   * @remarks
   * The list of fields changed in the head component in this update.
   */
  headDiffs?: ModifyAIDBClusterModelResponseBodyHeadDiffs[];
  /**
   * @remarks
   * The model type of the instance.
   * 
   * @example
   * custom
   */
  modelType?: string;
  /**
   * @remarks
   * Indicates whether the existing head pod is preserved in this update.
   * 
   * @example
   * true
   */
  preserveHeadPod?: boolean;
  /**
   * @remarks
   * The preview summary segments. This parameter is returned only when DryRun is set to true. The segments are displayed in the order they are returned.
   */
  previewSummary?: string[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 3AA6E0E4-1234-5678-90AB-1234567890AB
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the client-facing invocation name is modified in this change.
   * 
   * @example
   * false
   */
  servedModelNameChanged?: boolean;
  /**
   * @remarks
   * The resolved name of the target model.
   * 
   * @example
   * Qwen3-32B
   */
  targetModelName?: string;
  /**
   * @remarks
   * The resolved target OSS path.
   * 
   * @example
   * /my-model-bucket/models/qwen3
   */
  targetOssPath?: string;
  /**
   * @remarks
   * The ID of the asynchronous task. This value is empty when DryRun is set to true.
   * 
   * @example
   * 123456
   */
  taskId?: number;
  /**
   * @remarks
   * The number of change batches.
   * 
   * @example
   * 1
   */
  totalBatches?: number;
  /**
   * @remarks
   * The number of affected model service instances.
   * 
   * @example
   * 2
   */
  totalMsds?: number;
  /**
   * @remarks
   * The strategy used for this model update.
   * 
   * @example
   * gatewayOnly
   */
  updateStrategy?: string;
  /**
   * @remarks
   * The change warnings returned by the upstream service. The caller must display these warnings.
   */
  warnings?: string[];
  /**
   * @remarks
   * The list of fields changed in the worker component in this update.
   */
  workerDiffs?: ModifyAIDBClusterModelResponseBodyWorkerDiffs[];
  static names(): { [key: string]: string } {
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

  static types(): { [key: string]: any } {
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
    if(Array.isArray(this.environmentVariableRemovals)) {
      $dara.Model.validateArray(this.environmentVariableRemovals);
    }
    if(this.environmentVariableUpserts) {
      $dara.Model.validateMap(this.environmentVariableUpserts);
    }
    if(Array.isArray(this.headDiffs)) {
      $dara.Model.validateArray(this.headDiffs);
    }
    if(Array.isArray(this.previewSummary)) {
      $dara.Model.validateArray(this.previewSummary);
    }
    if(Array.isArray(this.warnings)) {
      $dara.Model.validateArray(this.warnings);
    }
    if(Array.isArray(this.workerDiffs)) {
      $dara.Model.validateArray(this.workerDiffs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

