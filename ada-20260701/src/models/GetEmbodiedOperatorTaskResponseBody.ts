// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetEmbodiedOperatorTaskResponseBodyInput extends $dara.Model {
  /**
   * @remarks
   * Required for `DATASET_VERSION`. Specify the ID of the published embodied dataset.
   * 
   * @example
   * eds_0123456789abcdef
   */
  datasetId?: string;
  /**
   * @remarks
   * Required for `OSS_PATH`. Specify non-overlapping OSS directory URIs within the same authorized data source. `embodied_precheck_mc` accepts only a single complete collection directory and automatically identifies its format.
   * 
   * @example
   * ["oss://example-bucket/datasets/capture-001/"]
   */
  datasetUris?: string[];
  /**
   * @remarks
   * Required for `OSS_PATH` and for `OSS_VIDEO` that uses the `oss://` protocol. Do not pass this parameter for `OSS_VIDEO` that uses native OSS HTTPS signed links or for `DATASET_VERSION`.
   * 
   * @example
   * esrc_0123456789abcdef
   */
  sourceId?: string;
  /**
   * @remarks
   * The input type, which corresponds to the input types supported by the operator version. Valid values: `OSS_VIDEO`, `OSS_PATH`, and `DATASET_VERSION`.
   * 
   * This parameter is required.
   * 
   * @example
   * OSS_VIDEO
   */
  type?: string;
  /**
   * @remarks
   * Optional for `DATASET_VERSION`. Specify an explicit immutable version ID. If this parameter is omitted or an empty string is passed, the acceptance phase automatically resolves and freezes the latest published version. GetEmbodiedOperatorTask echoes the actual frozen version ID.
   * 
   * @example
   * edv_0123456789abcdef
   */
  versionId?: string;
  /**
   * @remarks
   * Required for `OSS_VIDEO`. Supports an authorized `oss://` MP4 path with SourceId (up to 2,048 characters) or a native OSS HTTPS MP4 signed download link without SourceId (up to 1 GiB per file and up to 16,384 characters). You can use TargetSourceId to write the results to the customer\"s own OSS.
   * 
   * @example
   * oss://example-bucket/videos/demo.mp4
   */
  videoUri?: string;
  static names(): { [key: string]: string } {
    return {
      datasetId: 'DatasetId',
      datasetUris: 'DatasetUris',
      sourceId: 'SourceId',
      type: 'Type',
      versionId: 'VersionId',
      videoUri: 'VideoUri',
    };
  }

  static types(): { [key: string]: any } {
    return {
      datasetId: 'string',
      datasetUris: { 'type': 'array', 'itemType': 'string' },
      sourceId: 'string',
      type: 'string',
      versionId: 'string',
      videoUri: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.datasetUris)) {
      $dara.Model.validateArray(this.datasetUris);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEmbodiedOperatorTaskResponseBodyParameters extends $dara.Model {
  /**
   * @remarks
   * The dictionary of operator extension parameters, which retains inner key names and original JSON types. Optional for `embodied_precheck_mc`. You can use `DecisionThresholds` to adjust the judgment thresholds for `R01` to `R12`. For specific fields, refer to the supplementary request parameter descriptions.
   * 
   * @example
   * {"DecisionThresholds":{"R01":{"Warning":0.05,"Fail":0.1}}}
   */
  options?: { [key: string]: any };
  /**
   * @remarks
   * The maximum allowed runtime duration in seconds for a single task, calculated from the acceptance time (`CreatedAt`). This includes queuing, input preparation, and remote computing. Valid values: 60 to 259200 (72 hours). The actual maximum upper limit is subject to the region configuration. If omitted, the default value of the current region is used. The default value for `embodied_precheck_mc` is 259200 seconds. After a timeout, the platform automatically triggers cancellation and sets `ErrorCode` to `TaskTimeout`. There may be a short delay in cancellation convergence.
   * 
   * @example
   * 3600
   */
  timeoutSeconds?: number;
  static names(): { [key: string]: string } {
    return {
      options: 'Options',
      timeoutSeconds: 'TimeoutSeconds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      options: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      timeoutSeconds: 'number',
    };
  }

  validate() {
    if(this.options) {
      $dara.Model.validateMap(this.options);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEmbodiedOperatorTaskResponseBodyProgress extends $dara.Model {
  /**
   * @remarks
   * The number of logical details that failed to be processed.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  failed?: number;
  /**
   * @remarks
   * The number of logical details that have not started or remain incomplete after task termination.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  remaining?: number;
  /**
   * @remarks
   * The number of logical details currently being processed.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  running?: number;
  /**
   * @remarks
   * The number of logical details for which valid evaluation results have been generated, including details identified with quality issues.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  succeeded?: number;
  /**
   * @remarks
   * The total number of frozen logical details, which is equal to the sum of Remaining, Running, Succeeded, and Failed.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      failed: 'Failed',
      remaining: 'Remaining',
      running: 'Running',
      succeeded: 'Succeeded',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      failed: 'number',
      remaining: 'number',
      running: 'number',
      succeeded: 'number',
      total: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEmbodiedOperatorTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether a cancellation request has been accepted. A value of `true` does not mean that remote execution has stopped.
   * 
   * This parameter is required.
   * 
   * @example
   * false
   */
  cancelRequested?: boolean;
  /**
   * @remarks
   * The time when the task was accepted. The value is a UNIX timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1797590000000
   */
  createdAt?: number;
  /**
   * @remarks
   * The public error code for the task failure cause. `null` is returned if no task error occurs.
   * 
   * @example
   * TaskTimeout
   * 
   * **if can be null:**
   * true
   */
  errorCode?: string;
  /**
   * @remarks
   * The task error description and recovery suggestions. `null` is returned if no known description is available, which does not indicate a data quality conclusion.
   * 
   * @example
   * The task reached the 3,600-second time limit from acceptance (including input preparation and computing). Remote execution has been confirmed to stop
   * 
   * **if can be null:**
   * true
   */
  errorMessage?: string;
  /**
   * @remarks
   * The normalized frozen input object. For specific fields, refer to the additional response parameter descriptions.
   * 
   * This parameter is required.
   * 
   * @example
   * {"Type":"OSS_VIDEO","SourceId":"esrc_0123456789abcdef","VideoUri":"oss://example-bucket/videos/demo.mp4"}
   */
  input?: GetEmbodiedOperatorTaskResponseBodyInput;
  /**
   * @remarks
   * The display name of the task. If Name is not specified during creation, TaskId is returned.
   * 
   * @example
   * qc-demo-task
   */
  name?: string;
  /**
   * @remarks
   * The unique identifier of the operator used by the task.
   * 
   * This parameter is required.
   * 
   * @example
   * embodied_precheck_mc
   */
  operatorId?: string;
  /**
   * @remarks
   * Optional. For single-video quality inspection tasks, if `OutputUri` is explicitly specified, the directory where the report is located is returned (the report file name is `<TaskId>.json`). If no directory is specified or batch input is used, the actual result directory is returned. This field is omitted for tasks that use platform-managed storage.
   * 
   * @example
   * oss://example-bucket/operator-outputs/
   */
  outputUri?: string;
  /**
   * @remarks
   * The normalized business parameters of the task. For specific fields, refer to the additional response parameter descriptions.
   * 
   * This parameter is required.
   * 
   * @example
   * {"TimeoutSeconds":3600,"Options":{"DecisionThresholds":{"R01":{"Warning":0.05,"Fail":0.1}}}}
   */
  parameters?: GetEmbodiedOperatorTaskResponseBodyParameters;
  /**
   * @remarks
   * Optional. The verified task progress after post-collection quality inspection. This field is omitted if the list is not frozen, the task is not `embodied_precheck_mc`, or the progress is unavailable. For specific fields, refer to the additional response parameter descriptions.
   * 
   * @example
   * {"Total":1,"Remaining":0,"Running":0,"Succeeded":1,"Failed":0}
   */
  progress?: GetEmbodiedOperatorTaskResponseBodyProgress;
  /**
   * @remarks
   * The request ID, which is used for Tracing Analysis and troubleshooting.
   * 
   * This parameter is required.
   * 
   * @example
   * 0A1B2C3D-4E5F-6789-ABCD-EF0123456789
   */
  requestId?: string;
  /**
   * @remarks
   * The operator version fixed at the time of acceptance.
   * 
   * This parameter is required.
   * 
   * @example
   * v1.0.0
   */
  resolvedVersion?: string;
  /**
   * @remarks
   * The independent error code for the artifact archiving or export failure cause. `null` is returned if no archiving error occurs.
   * 
   * @example
   * ResultExportFailed
   * 
   * **if can be null:**
   * true
   */
  resultErrorCode?: string;
  /**
   * @remarks
   * The readiness status of the artifact, which is independent of the execution status. Valid values: `pending` (waiting for results), `available` (readable), `unavailable` (no available artifacts), and `failed` (archiving failed).
   * 
   * This parameter is required.
   * 
   * @example
   * available
   */
  resultStatus?: string;
  /**
   * @remarks
   * The execution status of the task. Valid values: `accepted`, `submitting`, `queued`, `running`, `cancelling`, `succeeded`, `failed`, `cancelled`, and `unknown`.
   * 
   * This parameter is required.
   * 
   * @example
   * succeeded
   */
  state?: string;
  /**
   * @remarks
   * Indicates whether the operation is successful. `true` is returned for a successful response, and an error response is returned upon failure.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The unique identifier of the task. The format is `opt_` followed by 32 lowercase hexadecimal characters.
   * 
   * This parameter is required.
   * 
   * @example
   * opt_0123456789abcdef0123456789abcdef
   */
  taskId?: string;
  /**
   * @remarks
   * The time when the task status was last updated. The value is a UNIX timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1797590120000
   */
  updatedAt?: number;
  static names(): { [key: string]: string } {
    return {
      cancelRequested: 'CancelRequested',
      createdAt: 'CreatedAt',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      input: 'Input',
      name: 'Name',
      operatorId: 'OperatorId',
      outputUri: 'OutputUri',
      parameters: 'Parameters',
      progress: 'Progress',
      requestId: 'RequestId',
      resolvedVersion: 'ResolvedVersion',
      resultErrorCode: 'ResultErrorCode',
      resultStatus: 'ResultStatus',
      state: 'State',
      success: 'Success',
      taskId: 'TaskId',
      updatedAt: 'UpdatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cancelRequested: 'boolean',
      createdAt: 'number',
      errorCode: 'string',
      errorMessage: 'string',
      input: GetEmbodiedOperatorTaskResponseBodyInput,
      name: 'string',
      operatorId: 'string',
      outputUri: 'string',
      parameters: GetEmbodiedOperatorTaskResponseBodyParameters,
      progress: GetEmbodiedOperatorTaskResponseBodyProgress,
      requestId: 'string',
      resolvedVersion: 'string',
      resultErrorCode: 'string',
      resultStatus: 'string',
      state: 'string',
      success: 'boolean',
      taskId: 'string',
      updatedAt: 'number',
    };
  }

  validate() {
    if(this.input && typeof (this.input as any).validate === 'function') {
      (this.input as any).validate();
    }
    if(this.parameters && typeof (this.parameters as any).validate === 'function') {
      (this.parameters as any).validate();
    }
    if(this.progress && typeof (this.progress as any).validate === 'function') {
      (this.progress as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

