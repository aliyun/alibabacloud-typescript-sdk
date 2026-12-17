// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitIProductionJobRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the algorithm. For the regions supported by each algorithm, see [Regions](https://help.aliyun.com/document_detail/43248.html). Valid values:
   * 
   * - **VideoH2V**: intelligent landscape-to-portrait for video
   * 
   * - **VideoDelogo**: video logo removal
   * 
   * - **Cover**: intelligent cover
   * 
   * - **VideoClip**: video synopsis
   * 
   * - **ImageH2V**: intelligent landscape-to-portrait for image
   * 
   * - **ImageDelogo**: image logo removal
   * 
   * - **CaptionExtraction**: caption extraction (the algorithm takes the URL of the video to be processed as input and outputs the extracted caption file)
   * 
   * - **VideoDetext**: video caption removal
   * 
   * - **VideoGreenScreenMatting**: image matting (the algorithm takes the URL of the video to be matted and the URL of the replacement background image as input, and outputs the composited video)
   * 
   * - **MusicSegmentDetect**: chorus detection (takes the URL of the audio or video to be processed as input, and outputs the start and end times of each detected chorus segment. If no chorus is detected, an empty result is returned)
   * 
   * - **AudioMixing**: audio mixing
   * 
   * - **AudioBeatDetection**: beat detection (takes the URL of the audio or video to be processed as input, and outputs the detected beat time list BeatList and downbeat time list DownBeatList)
   * 
   * - **ImageCartoonize**: 3D style and face stylization (to use the face stylization feature, contact the DingTalk account yuanzhigao1209)
   * 
   * - **AudioQualityAssessment**: audio quality assessment
   * - **FaceBeauty**: video face beautification
   * - **SpeechDenoise**: intelligent noise reduction
   *     
   *     > Audio quality assessment supports 16-bit quantized WAV audio files, mono or stereo channels, and sampling rates ranging from 8000 to 48000 Hz.
   * 
   * This parameter is required.
   * 
   * @example
   * ImageCartoonize
   */
  functionName?: string;
  /**
   * @remarks
   * The OSS Bucket of the input file. Currently, only OSS paths are supported, and the region of the OSS bucket must be the same as the region of the current MPS service. You can obtain the path from the **MPS console** > **Media Management** > **Media Library** or by selecting the corresponding bucket in the OSS console.
   * 
   * > Depending on the algorithm, Input may be required in certain scenarios. Specify this parameter based on your business requirements.
   * 
   * @example
   * oss://example-****.oss-cn-shanghai.aliyuncs.com/example.mp4
   */
  input?: string;
  /**
   * @remarks
   * The algorithm job parameters. This is a JSON object, and the content varies depending on the algorithm. For more information, see [Supplementary description of intelligent production operation parameters](https://help.aliyun.com/document_detail/352026.html).
   * 
   * @example
   * {"Model":"gif"}
   */
  jobParams?: string;
  /**
   * @remarks
   * The algorithm model ID. If this parameter is left empty, the default model for the corresponding algorithm is used. In most cases, leave this parameter empty to use the default model.
   * 
   * @example
   * null
   */
  modelId?: string;
  /**
   * @remarks
   * The callback URL. Currently, only MNS MSMQ are supported. You can view the MSMQ path in the **MNS console** > **Queue List** > **Details**.
   * 
   * @example
   * mns://125340688170****.mns.cn-beijing.aliyuncs.com/queues/example-pipeline
   */
  notifyUrl?: string;
  /**
   * @remarks
   * The OSS Bucket of the output file. Currently, only OSS paths are supported. You can obtain the path from the **MPS console** > **Media Management** > **Media Library** or by selecting the corresponding bucket in the OSS console. The region of the OSS bucket must be the same as the region of the current MPS service.
   * 
   * > The format is `oss://example-****.oss-cn-shanghai.aliyuncs.com/iproduction/{source}-{timestamp}-{sequenceId}.srt`, where `{source}`, `{timestamp}`, and `{sequenceId}` are placeholders that are populated with the input file name, UNIX timestamp, and sequence number, respectively. The placeholders are not mandatory. However, for algorithms that produce multiple outputs, such as intelligent cover, include the sequence number placeholder to ensure unique output file paths. The file extension is user-defined.
   * 
   * @example
   * oss://example-****.oss-cn-shanghai.aliyuncs.com/iproduction/{source}-{timestamp}-{sequenceId}.srt
   */
  output?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The ID of the MPS queue. You can obtain the ID from the **MPS console** > **Global Settings** > **MPS Queue**. This parameter is used to determine the job callback queue and provide tenant isolation. If this parameter is not specified, the default MPS queue is used, which supports a maximum of 10 concurrent jobs and is not bound to message notifications.
   * 
   * @example
   * 39f8e0bc005e4f309379701645f4****
   */
  pipelineId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The job scheduling parameters for configuring task scheduling. This parameter is optional. Leave it empty if not needed.
   * 
   * @example
   * null
   */
  scheduleParams?: string;
  /**
   * @remarks
   * The custom business data that is returned in the callback message to the callback URL. This parameter is optional. Leave it empty if not needed.
   * 
   * @example
   * {\"key\":\"value\"}
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      functionName: 'FunctionName',
      input: 'Input',
      jobParams: 'JobParams',
      modelId: 'ModelId',
      notifyUrl: 'NotifyUrl',
      output: 'Output',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      pipelineId: 'PipelineId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      scheduleParams: 'ScheduleParams',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      functionName: 'string',
      input: 'string',
      jobParams: 'string',
      modelId: 'string',
      notifyUrl: 'string',
      output: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      pipelineId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      scheduleParams: 'string',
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

