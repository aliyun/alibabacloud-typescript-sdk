// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitMediaCensorJobRequest extends $dara.Model {
  /**
   * @remarks
   * The string.
   * 
   * @example
   * hello world
   */
  barrages?: string;
  /**
   * @remarks
   * The OSS files of cover images. You can obtain the files from **ApsaraVideo Media Processing console** > **Media Management** > **Media Library**. A maximum of five cover images are supported. This is a JSON array.
   * 
   * - Bucket: The name of the OSS bucket for the input file.
   * - Location: The OSS region, which must be the same as the region of the ApsaraVideo Media Processing service.
   * - Object: The OSS object to be moderated.
   * 
   *     > The Object value cannot start with a forward slash (/). Otherwise, the API call fails.
   * 
   * @example
   * [{"Bucket":"example-bucket-****","Location":"oss-cn-shanghai","Object":"example-****.jpeg"}]
   */
  coverImages?: string;
  /**
   * @remarks
   * The video description. The maximum length is 128 bytes.
   * 
   * @example
   * example description
   */
  description?: string;
  /**
   * @remarks
   * The URL of the video.
   */
  externalUrl?: string;
  /**
   * @remarks
   * The OSS address of the media file to be moderated. Video files and audio files are supported. You can obtain the address from **ApsaraVideo Media Processing console** > **Media Management** > **Media Library**. To moderate image files, use the `CoverImage` parameter. This is a JSON object. For more information, see [Input](https://help.aliyun.com/document_detail/29253.html).
   * 
   * - Bucket: The name of the OSS bucket for the input file.
   * - Location: The OSS region, which must be the same as the region of the ApsaraVideo Media Processing service.
   * - Object: The OSS object to be moderated.
   * 
   *     > The Object value cannot start with a forward slash (/). Otherwise, the API call fails.
   * 
   * @example
   * {"Bucket":"example-bucket-****","Location":"oss-cn-shanghai","Object":"example-****.flv"}
   */
  input?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The MPS queue ID, which is used to bindmessage notifications. You can obtain the ID from **ApsaraVideo Media Processing console** > **Global Settings** > **MPS Queue**. If you leave this parameter empty, the default MPS queue is used to run the task. The default MPS queue supports a concurrency of 10. To increase the concurrency, <props="china">[submit a ticket](https://selfservice.console.aliyun.com/ticket/category/mts/recommend/1186)<props="intl">[submit a ticket](https://workorder-intl.console.aliyun.com/?spm=5176.12246746.top-nav.ditem-sub.35da7bbcitpQnr#/ticket/createIndex).
   * > MPS queues can be created only in the backend. For related query and update operations, see [UpdatePipeline](https://help.aliyun.com/document_detail/188374.html).
   * 
   * @example
   * b22c173cced04565b1f38f1ecc39****
   */
  pipelineId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The video title. The maximum length is 64 bytes.
   * 
   * @example
   * Hello World
   */
  title?: string;
  /**
   * @remarks
   * The custom user data. The maximum length is 128 bytes.
   * 
   * @example
   * UserDatatestid-001-****
   */
  userData?: string;
  /**
   * @remarks
   * The video moderation configuration and the OSS address for output snapshots. You can obtain the address from **ApsaraVideo Media Processing console** > **Media Management** > **Media Library**.
   * 
   * JSON object.
   * 
   * - OutputFile:
   *     - Bucket: The name of the OSS bucket for the output file.
   *     - Location: The OSS region, which must be the same as the region of the ApsaraVideo Media Processing service.
   *     - Object: The OSS object to be moderated. {Count} is the placeholder for the sequence number of captured frames.
   * 
   *    The detailed moderation results are saved in the same folder as OutputFile, named {jobId}.output. For the specific field format of the output file, see [Content moderation result file fields](https://help.aliyun.com/document_detail/609186.html).
   * - StoreVideoTimeline: Specifies whether to output a `{jobId}.video_timeline` file and store it in OSS. Set the value to true to output the file or false to skip the output. If you leave this parameter empty, the file is not output by default. For the file format, see [QueryMediaCensorJobDetail (videoTimeline example)](https://help.aliyun.com/document_detail/91779.html).
   * - SaveType: The output mode. Set the value to abnormal to output only problematic frames, or all to output all frames.
   * - Biztype: The moderation template. The default template is common. If you leave this parameter empty, common is used by default. To customize a moderation template, submit a ticket and then enter the user UID in this field.
   * - Scene: The detection scenario. You can select detection scenarios. If you leave this parameter empty, terrorism and pornography detection are used by default. Available scenarios:
   * 
   *     - porn: Pornography detection
   *     - terrorism: Terrorism detection
   *     - ad: Image and text violation detection
   *     - live: Undesirable scene detection
   *     - logo: Logo detection
   * 
   *     - audio: Audio anti-spam detection
   * 
   *  > For input files with audio tracks, the audio scenario performs audio moderation. Do not specify audio for input files without audio tracks.
   * 
   * This parameter is required.
   * 
   * @example
   * {"Scenes" : ["porn"], "OutputFile":{"Bucket": "example-001","Location": "oss-cn-hangzhou","Object": "test/example-{Count}.jpg"},"SaveType" : "abnormal","BizType":"common"}
   */
  videoCensorConfig?: string;
  static names(): { [key: string]: string } {
    return {
      barrages: 'Barrages',
      coverImages: 'CoverImages',
      description: 'Description',
      externalUrl: 'ExternalUrl',
      input: 'Input',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      pipelineId: 'PipelineId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      title: 'Title',
      userData: 'UserData',
      videoCensorConfig: 'VideoCensorConfig',
    };
  }

  static types(): { [key: string]: any } {
    return {
      barrages: 'string',
      coverImages: 'string',
      description: 'string',
      externalUrl: 'string',
      input: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      pipelineId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      title: 'string',
      userData: 'string',
      videoCensorConfig: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

