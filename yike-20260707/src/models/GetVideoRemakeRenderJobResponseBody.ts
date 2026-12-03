// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetVideoRemakeRenderJobResponseBodyJobJobResultOutput extends $dara.Model {
  /**
   * @remarks
   * The ID of the online editing project. You can use this ID to perform secondary editing on the rendered video. This field may be empty.
   * 
   * @example
   * 8239345231244512***
   */
  editingProjectId?: string;
  /**
   * @remarks
   * The voiceover language of the rendered video.
   * 
   * @example
   * zh
   */
  language?: string;
  /**
   * @remarks
   * The download URL of the rendered video.
   * 
   * @example
   * https://xxxx.mp4
   */
  mediaUrl?: string;
  static names(): { [key: string]: string } {
    return {
      editingProjectId: 'EditingProjectId',
      language: 'Language',
      mediaUrl: 'MediaUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      editingProjectId: 'string',
      language: 'string',
      mediaUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetVideoRemakeRenderJobResponseBodyJobJobResult extends $dara.Model {
  /**
   * @remarks
   * The download URL of the JSON file for the content comprehension result.
   * 
   * @example
   * https://example-bucket.oss-cn-shanghai.aliyuncs.com/comprehension-result.json
   */
  comprehensionResult?: string;
  /**
   * @remarks
   * The rendered video result. This field is empty if no valid video is generated.
   */
  output?: GetVideoRemakeRenderJobResponseBodyJobJobResultOutput;
  /**
   * @remarks
   * The download URL of the JSON file for the creative script.
   * 
   * @example
   * https://example.com/creative-script.json
   */
  scriptResult?: string;
  static names(): { [key: string]: string } {
    return {
      comprehensionResult: 'ComprehensionResult',
      output: 'Output',
      scriptResult: 'ScriptResult',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comprehensionResult: 'string',
      output: GetVideoRemakeRenderJobResponseBodyJobJobResultOutput,
      scriptResult: 'string',
    };
  }

  validate() {
    if(this.output && typeof (this.output as any).validate === 'function') {
      (this.output as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetVideoRemakeRenderJobResponseBodyJob extends $dara.Model {
  /**
   * @remarks
   * The error code. This field is empty if the job is successful.
   * 
   * @example
   * InvalidMediaDuration
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message. This field is empty if the job is successful.
   * 
   * @example
   * Video remake preparing failed
   */
  errorMessage?: string;
  /**
   * @remarks
   * The ID of the viral video remake job.
   * 
   * @example
   * 0123456789abcdef0123456789abcdef
   */
  jobId?: string;
  /**
   * @remarks
   * The task result of the node, which includes partially or fully generated artifacts. Artifacts that are not yet generated are empty.
   */
  jobResult?: GetVideoRemakeRenderJobResponseBodyJobJobResult;
  /**
   * @remarks
   * The remake type specified when the job was submitted. Valid values: structure-remake (structure remake) and element-remake (element remake).
   * 
   * @example
   * element-remake
   */
  remakeType?: string;
  /**
   * @remarks
   * The current generation stage. Valid values: Preparing (preparation), Analyzing (content comprehension), Generating (creative script generation), and Rendering (rendering).
   * 
   * @example
   * Rendering
   */
  stage?: string;
  /**
   * @remarks
   * The job status.
   * 
   * @example
   * Executing
   */
  status?: string;
  /**
   * @remarks
   * The user-defined data. The user data specified when the job was submitted is returned as is.
   * 
   * @example
   * {
   *   "NotifyAddress": "https://example.com/callback"
   * }
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      jobId: 'JobId',
      jobResult: 'JobResult',
      remakeType: 'RemakeType',
      stage: 'Stage',
      status: 'Status',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorMessage: 'string',
      jobId: 'string',
      jobResult: GetVideoRemakeRenderJobResponseBodyJobJobResult,
      remakeType: 'string',
      stage: 'string',
      status: 'string',
      userData: 'string',
    };
  }

  validate() {
    if(this.jobResult && typeof (this.jobResult as any).validate === 'function') {
      (this.jobResult as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetVideoRemakeRenderJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * The job details. The results are returned incrementally as the job progresses through stages. Artifacts that are not yet generated may be empty.
   */
  job?: GetVideoRemakeRenderJobResponseBodyJob;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 12345678-1234-4321-ABCD-123456789012
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      job: 'Job',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      job: GetVideoRemakeRenderJobResponseBodyJob,
      requestId: 'string',
    };
  }

  validate() {
    if(this.job && typeof (this.job as any).validate === 'function') {
      (this.job as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

