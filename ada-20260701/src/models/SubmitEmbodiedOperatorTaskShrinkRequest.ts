// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitEmbodiedOperatorTaskShrinkRequest extends $dara.Model {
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
  inputShrink?: string;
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
  parametersShrink?: string;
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
      inputShrink: 'Input',
      name: 'Name',
      operatorId: 'OperatorId',
      operatorVersion: 'OperatorVersion',
      outputUri: 'OutputUri',
      parametersShrink: 'Parameters',
      targetSourceId: 'TargetSourceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      inputShrink: 'string',
      name: 'string',
      operatorId: 'string',
      operatorVersion: 'string',
      outputUri: 'string',
      parametersShrink: 'string',
      targetSourceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

