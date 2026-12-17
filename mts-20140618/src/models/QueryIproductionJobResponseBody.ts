// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryIProductionJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * The algorithm name. Valid values:
   * 
   * - **VideoH2V**: intelligent landscape-to-portrait.
   * 
   * - **VideoDelogo**: video logo removal.
   * 
   * - **Cover**: intelligent cover.
   * 
   * - **VideoClip**: video synopsis.
   * 
   * - **ImageH2V**: landscape-to-portrait.
   * 
   * - **ImageDelogo**: image logo removal.
   * 
   * - **CaptionExtraction**: caption extraction.
   * 
   * - **VideoDetext**: video caption removal.
   * 
   * - **VideoGreenScreenMatting**: image matting.
   * 
   * - **MusicSegmentDetect**: chorus detection.
   * 
   * - **AudioMixing**: audio mixing.
   * 
   * - **AudioBeatDetection**: beat detection.
   * 
   * - **ImageCartoonize**: 3D style and face stylization. To use the face stylization feature, contact the DingTalk account yuanzhigao1209.
   * 
   * - **AudioQualityAssessment**: audio quality assessment.
   * 
   *     > Audio quality assessment supports 16-bit quantized WAV audio files with mono or stereo channels and a sampling rate range of 8000 to 48000 Hz.
   * 
   * @example
   * ImageCartoonize
   */
  functionName?: string;
  /**
   * @remarks
   * The OSS bucket of the input file.
   * 
   * @example
   * oss://example-****.oss-cn-hangzhou.aliyuncs.com/example.mp4
   */
  input?: string;
  /**
   * @remarks
   * The job ID.
   * 
   * @example
   * 88c6ca184c0e432bbf5b665e2a15****
   */
  jobId?: string;
  /**
   * @remarks
   * The algorithm job parameters.
   * 
   * @example
   * {mode:"gif"}
   */
  jobParams?: string;
  /**
   * @remarks
   * The OSS bucket of the output file.
   * 
   * @example
   * oss://example-****.oss-cn-hangzhou.aliyuncs.com/iproduction/{source}-{timestamp}-{sequenceId}.srt
   */
  output?: string;
  /**
   * @remarks
   * The MPS queue ID.
   * 
   * @example
   * 39f8e0bc005e4f309379701645f4****
   */
  pipelineId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * D127C68E-F1A1-4CE5-A874-8FF724881A12
   */
  requestId?: string;
  /**
   * @remarks
   * The detailed information about the job result. For more information, see [Supplementary description of intelligent production operation parameters](https://help.aliyun.com/document_detail/352026.html).
   * 
   * @example
   * {"Code":"Success","Data":"{\"result\":[{\"file\":\"iproduction/test-result.jpg\"},{\"file\":\"iproduction/test-origin.jpg\"}]}","Message":"Successful."}
   */
  result?: string;
  /**
   * @remarks
   * The job status. Valid values:
   * 
   * - Queuing: The job is queued.
   * 
   * - Analysing: The job is being analyzed.
   * 
   * - Fail: The job failed.
   * 
   * - Success: The job succeeded.
   * 
   * @example
   * Success
   */
  state?: string;
  /**
   * @remarks
   * The user business data.
   * 
   * @example
   * null
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      functionName: 'FunctionName',
      input: 'Input',
      jobId: 'JobId',
      jobParams: 'JobParams',
      output: 'Output',
      pipelineId: 'PipelineId',
      requestId: 'RequestId',
      result: 'Result',
      state: 'State',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      functionName: 'string',
      input: 'string',
      jobId: 'string',
      jobParams: 'string',
      output: 'string',
      pipelineId: 'string',
      requestId: 'string',
      result: 'string',
      state: 'string',
      userData: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

