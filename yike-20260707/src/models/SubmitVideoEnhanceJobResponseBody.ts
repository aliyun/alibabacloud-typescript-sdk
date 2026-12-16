// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitVideoEnhanceJobResponseBodyArtifacts extends $dara.Model {
  /**
   * @remarks
   * The ID of the artifact, which is the media asset ID. This parameter is returned when the artifact status is completed.
   * 
   * @example
   * 1980
   */
  assetId?: string;
  /**
   * @remarks
   * The name of the artifact. The name remains consistent across calls.
   * 
   * @example
   * test_00x
   */
  name?: string;
  /**
   * @remarks
   * The status of the artifact. Valid values: generating, completed, and failed.
   * 
   * @example
   * generating
   */
  status?: string;
  /**
   * @remarks
   * The asset type. Valid value: video.
   * 
   * @example
   * image
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      assetId: 'AssetId',
      name: 'Name',
      status: 'Status',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetId: 'string',
      name: 'string',
      status: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitVideoEnhanceJobResponseBodyJob extends $dara.Model {
  /**
   * @remarks
   * The output codec. Valid values: `H264` and `H265`.
   * 
   * @example
   * H264
   */
  codec?: string;
  /**
   * @remarks
   * The ID of the task.
   * 
   * @example
   * 0123456789abcdef0123456789abcdef
   */
  jobId?: string;
  /**
   * @remarks
   * The media asset ID in Wanjing Yike.
   * 
   * @example
   * c77204b0b30671f1a21be7f6c5496302
   */
  mediaId?: string;
  /**
   * @remarks
   * The enhancement model type. Valid value: `WonderVSR-Pro`. This parameter is returned only if the Model parameter is specified when the task is submitted.
   * 
   * @example
   * WonderVSR-Pro
   */
  model?: string;
  /**
   * @remarks
   * The name of the task.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * The status of the task. Valid values:
   * - Init: The task is initialized.
   * - Processing: The task is running.
   * - Success: The task is successful.
   * - Fail: The task failed.
   * - Cancelled: The task is canceled.
   * 
   * @example
   * Processing
   */
  status?: string;
  /**
   * @remarks
   * The target short edge of the resolution.
   * 
   * @example
   * 720
   */
  targetShortEdge?: number;
  static names(): { [key: string]: string } {
    return {
      codec: 'Codec',
      jobId: 'JobId',
      mediaId: 'MediaId',
      model: 'Model',
      name: 'Name',
      status: 'Status',
      targetShortEdge: 'TargetShortEdge',
    };
  }

  static types(): { [key: string]: any } {
    return {
      codec: 'string',
      jobId: 'string',
      mediaId: 'string',
      model: 'string',
      name: 'string',
      status: 'string',
      targetShortEdge: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitVideoEnhanceJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated.
   * 
   * @example
   * [{}]
   */
  artifacts?: SubmitVideoEnhanceJobResponseBodyArtifacts[];
  /**
   * @remarks
   * The task details.
   * 
   * @example
   * {}
   */
  job?: SubmitVideoEnhanceJobResponseBodyJob;
  /**
   * @remarks
   * The ID of the task.
   * 
   * @example
   * ag_3e761e9d1140c42a1b7****
   */
  jobId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * ****63E8B7C7-4812-46AD-0FA56029AC86****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      artifacts: 'Artifacts',
      job: 'Job',
      jobId: 'JobId',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      artifacts: { 'type': 'array', 'itemType': SubmitVideoEnhanceJobResponseBodyArtifacts },
      job: SubmitVideoEnhanceJobResponseBodyJob,
      jobId: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.artifacts)) {
      $dara.Model.validateArray(this.artifacts);
    }
    if(this.job && typeof (this.job as any).validate === 'function') {
      (this.job as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

