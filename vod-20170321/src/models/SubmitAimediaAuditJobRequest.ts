// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitAIMediaAuditJobRequest extends $dara.Model {
  /**
   * @remarks
   * The review engine. If this parameter is not specified, MTS review is used. If you set this parameter to `GreenEnhanced`, Alibaba Cloud Content Moderation Enhanced Edition is used.
   * 
   * @example
   * GreenEnhanced
   */
  censorProvider?: string;
  /**
   * @remarks
   * The configuration information of the review job.
   * - For other configuration items of the review job, only the ResourceType field is currently supported. This field is used to control the media file type, and you can adjust the review standards and rules for this type.
   * - To adjust the review standards and rules for ResourceType, submit a ticket for technical support. For more information about how to submit a ticket, refer to [Contact us](https://help.aliyun.com/document_detail/464625.html).
   * - ResourceType usage instructions: Only letters, digits, and underscores (_) are allowed.
   * 
   * @example
   * {"ResourceType":"****_movie"}
   */
  mediaAuditConfiguration?: string;
  /**
   * @remarks
   * The audio or video ID. You can log on to the [ApsaraVideo VOD console](https://vod.console.aliyun.com) and choose **Review Management** > **Video Review** to view the audio or video ID.
   * 
   * This parameter is required.
   * 
   * @example
   * fe028d09441afffb138cd7ee****
   */
  mediaId?: string;
  /**
   * @remarks
   * The media type. Currently, only **video** is supported.
   * 
   * @example
   * video
   */
  mediaType?: string;
  /**
   * @remarks
   * The custom review parameters passed to Alibaba Cloud Content Moderation Enhanced Edition. The value is a JSON string. You can use `dataId` to mark the business data to be reviewed. The system automatically populates file addresses such as `url` and `imageUrl`, and overwrites the passed values with the same names. If JSON parsing fails, the system ignores this parameter. For available fields, refer to the documentation of the selected review service.
   * 
   * @example
   * {"dataId":"media-audit-001"}
   */
  serviceParameters?: string;
  /**
   * @remarks
   * The ID of the AI template. You can obtain the ID by using one of the following methods:
   * - When you call the [Add an AI template](https://help.aliyun.com/document_detail/102930.html) operation to add an AI template, the AI template ID is the value of the TemplateId response parameter.
   * - After the AI template is added, you can call the [Query AI templates](https://help.aliyun.com/document_detail/102936.html) operation to query the AI template ID, which is the value of the TemplateId response parameter.
   * 
   * > If you do not specify an AI template ID, the default AI template ID for automated review is used.
   * 
   * @example
   * a07a7f7d7d10eb9fd999e56ecc****
   */
  templateId?: string;
  /**
   * @remarks
   * The custom settings. The value is a JSON string that supports settings such as message callbacks. For more information, refer to [UserData](https://help.aliyun.com/document_detail/86952.html).
   * 
   * > To use message callbacks in this parameter, you must configure an HTTP callback URL and select the corresponding callback event types in the console. Otherwise, the callback settings do not take effect. For more information about how to configure HTTP callbacks in the console, refer to [Callback settings](https://help.aliyun.com/document_detail/86071.html).
   * 
   * @example
   * {"MessageCallback":{"CallbackURL":"http://test.test.com"},"Extend":{"localId":"xxx","test":"www"}}
   */
  userData?: string;
  /**
   * @remarks
   * The name of the video review service when you use Alibaba Cloud Content Moderation Enhanced Edition for review. Default value: `videoDetection`. You can specify other supported service names.
   * 
   * @example
   * videoDetection
   */
  videoService?: string;
  /**
   * @remarks
   * The name of the audio review service when you use Alibaba Cloud Content Moderation Enhanced Edition for review. Default value: `audio_media_detection`. You can specify other supported service names.
   * 
   * @example
   * audio_media_detection
   */
  voiceService?: string;
  static names(): { [key: string]: string } {
    return {
      censorProvider: 'CensorProvider',
      mediaAuditConfiguration: 'MediaAuditConfiguration',
      mediaId: 'MediaId',
      mediaType: 'MediaType',
      serviceParameters: 'ServiceParameters',
      templateId: 'TemplateId',
      userData: 'UserData',
      videoService: 'VideoService',
      voiceService: 'VoiceService',
    };
  }

  static types(): { [key: string]: any } {
    return {
      censorProvider: 'string',
      mediaAuditConfiguration: 'string',
      mediaId: 'string',
      mediaType: 'string',
      serviceParameters: 'string',
      templateId: 'string',
      userData: 'string',
      videoService: 'string',
      voiceService: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

