// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitEmbodiedOperatorTaskRequestInput extends $dara.Model {
  /**
   * @remarks
   * Required for `DATASET_VERSION`. The ID of the published embodied dataset.
   * 
   * @example
   * eds_0123456789abcdef
   */
  datasetId?: string;
  /**
   * @remarks
   * Required for `OSS_PATH`. The non-overlapping OSS directory URIs within the same authorized data source. `embodied_precheck_mc` accepts only a single complete collection directory and automatically identifies its format.
   * 
   * @example
   * ["oss://example-bucket/datasets/capture-001/"]
   */
  datasetUris?: string[];
  /**
   * @remarks
   * Required for `OSS_PATH` and `OSS_VIDEO` that uses the `oss://` protocol. Do not pass this parameter for `OSS_VIDEO` that uses native OSS HTTPS signed URLs or for `DATASET_VERSION`.
   * 
   * @example
   * esrc_0123456789abcdef
   */
  sourceId?: string;
  /**
   * @remarks
   * The input type supported by the operator version. Valid values: `OSS_VIDEO`, `OSS_PATH`, and `DATASET_VERSION`.
   * 
   * This parameter is required.
   * 
   * @example
   * OSS_VIDEO
   */
  type?: string;
  /**
   * @remarks
   * Optional for `DATASET_VERSION`. The explicit immutable version ID. If omitted or an empty string is passed, the acceptance phase automatically resolves and freezes the latest published version. `GetEmbodiedOperatorTask` echoes the actually frozen version ID.
   * 
   * @example
   * edv_0123456789abcdef
   */
  versionId?: string;
  /**
   * @remarks
   * Required for `OSS_VIDEO`. Supports an authorized `oss://` MP4 path with `SourceId` (up to 2,048 characters) or a native OSS HTTPS MP4 signed download URL without `SourceId` (up to 1 GiB per file, up to 16,384 characters. Can be used with `TargetSourceId` to write results to the customer\"s own OSS).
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

export class SubmitEmbodiedOperatorTaskRequestParameters extends $dara.Model {
  /**
   * @remarks
   * The dictionary of extended operator parameters, which retains inner key names and original JSON types. Optional for `embodied_precheck_mc`. Supports adjusting the decision thresholds for `R01` to `R12` through `DecisionThresholds`. For specific fields, refer to the supplementary request parameter descriptions.
   * 
   * @example
   * {"DecisionThresholds":{"R01":{"Warning":0.05,"Fail":0.1}}}
   */
  options?: { [key: string]: any };
  /**
   * @remarks
   * The maximum allowed runtime in seconds for a single task, calculated from the acceptance time (`CreatedAt`). This includes queuing, input preparation, and remote computing. Valid values: 60 to 259200 (72 hours). The actual maximum limit is subject to the region configuration. If omitted, the default value of the current region is used (259200 seconds for `embodied_precheck_mc`). Upon timeout, the platform automatically triggers a cancellation and sets `ErrorCode` to `TaskTimeout`. A short delay may occur during cancellation convergence.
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

export class SubmitEmbodiedOperatorTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The creator-scoped idempotency token. It must be 1 to 128 characters in length and can contain letters, digits, periods, underscores, colons, and hyphens. Identical requests return the original task, while different requests return 409 EmbodiedOperator.IdempotencyConflict.
   * 
   * This parameter is required.
   * 
   * @example
   * client-token-20261218-001
   */
  clientToken?: string;
  /**
   * @remarks
   * The task input object. Pass the corresponding fields based on `Input.Type`: `OSS_VIDEO` (an `oss://` MP4 path with `SourceId` or a native OSS HTTPS MP4 signed URL without `SourceId`), `OSS_PATH` (a single collection directory with `SourceId`), or `DATASET_VERSION` (a published dataset, where `VersionId` can be omitted). For specific fields, refer to the supplementary request parameter descriptions.
   * 
   * This parameter is required.
   * 
   * @example
   * {"Type":"OSS_VIDEO","SourceId":"esrc_0123456789abcdef","VideoUri":"oss://example-bucket/videos/demo.mp4"}
   */
  input?: SubmitEmbodiedOperatorTaskRequestInput;
  /**
   * @remarks
   * Optional. The name must be 1 to 128 characters in length, cannot be empty after leading and trailing spaces are removed, and cannot contain control characters.
   * 
   * @example
   * qc-demo-task
   */
  name?: string;
  /**
   * @remarks
   * The unique identifier of the operator. It must be 1 to 128 characters in length and can contain letters, digits, underscores, and hyphens. Currently, only `embodied_precheck_mc` is available.
   * 
   * This parameter is required.
   * 
   * @example
   * embodied_precheck_mc
   */
  operatorId?: string;
  /**
   * @remarks
   * Optional. The explicit semantic version (for example, `v1.0.0` for `embodied_precheck_mc`). If omitted, the current default version is automatically fixed during the acceptance phase. For idempotent retries, this parameter must be omitted or match the initially fixed version.
   * 
   * @example
   * v1.0.0
   */
  operatorVersion?: string;
  /**
   * @remarks
   * The optional OSS result output directory. It must be within the scope of a customer-authorized writable data source. For a single-video quality check task (`OSS_VIDEO`), if explicitly specified, the report is written to this directory with the file name `<TaskId>.json`. If not specified or for batch input, refer to the actual result directory returned by `GetEmbodiedOperatorTask`.
   * 
   * @example
   * oss://example-bucket/operator-outputs/
   */
  outputUri?: string;
  /**
   * @remarks
   * Optional. The unified task parameter object, which includes the timeout period `TimeoutSeconds` and the extended operator dictionary `Options`. If omitted, default values are used. For specific fields, refer to the supplementary request parameter descriptions.
   * 
   * @example
   * {"TimeoutSeconds":3600,"Options":{"DecisionThresholds":{"R01":{"Warning":0.05,"Fail":0.1}}}}
   */
  parameters?: SubmitEmbodiedOperatorTaskRequestParameters;
  /**
   * @remarks
   * The optional target write data source ID. It is used to write task results to a specified customer-owned OSS data source for read-only public datasets or native OSS HTTPS `VideoUri` without `SourceId`. If this parameter is not passed, the customer `OutputUri` cannot be specified; otherwise, `403 Forbidden` is returned. After this parameter is specified, the platform temporarily stores the input video in the target customer OSS.
   * 
   * @example
   * esrc_0123456789abcdef
   */
  targetSourceId?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      input: 'Input',
      name: 'Name',
      operatorId: 'OperatorId',
      operatorVersion: 'OperatorVersion',
      outputUri: 'OutputUri',
      parameters: 'Parameters',
      targetSourceId: 'TargetSourceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      input: SubmitEmbodiedOperatorTaskRequestInput,
      name: 'string',
      operatorId: 'string',
      operatorVersion: 'string',
      outputUri: 'string',
      parameters: SubmitEmbodiedOperatorTaskRequestParameters,
      targetSourceId: 'string',
    };
  }

  validate() {
    if(this.input && typeof (this.input as any).validate === 'function') {
      (this.input as any).validate();
    }
    if(this.parameters && typeof (this.parameters as any).validate === 'function') {
      (this.parameters as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

