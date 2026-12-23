// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateVideoModerationTaskShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The chained authorization configuration. This parameter is optional. For more information, see [Use chained authorization to access resources of other entities](https://help.aliyun.com/document_detail/465340.html).
   */
  credentialConfigShrink?: string;
  /**
   * @remarks
   * The interval at which video frames are captured, in seconds. Valid values: 1 to 600. Default value: 1.
   * 
   * @example
   * 1
   */
  interval?: number;
  /**
   * @remarks
   * The maximum number of frames that the system captures for the video in the current detection task. Valid values: 5 to 3600. Default value: 200.
   * 
   * @example
   * 200
   */
  maxFrames?: number;
  /**
   * @remarks
   * The message notification configuration. For more information, see the Notification parameter. For the format of asynchronous notification messages, see the Metadata index section in [Asynchronous notification message format](https://help.aliyun.com/document_detail/2743997.html).
   */
  notificationShrink?: string;
  /**
   * @remarks
   * The name of the project. For more information about how to obtain the project name, see [Create a project](https://help.aliyun.com/document_detail/478153.html).
   * 
   * This parameter is required.
   * 
   * @example
   * immtest
   */
  projectName?: string;
  /**
   * @remarks
   * The video detection scenarios.
   */
  scenesShrink?: string;
  /**
   * @remarks
   * The OSS URL of the video.
   * 
   * The OSS URL format is oss://${Bucket}/${Object}. ${Bucket} is the name of the OSS bucket that resides in the same region as the current project. ${Object} is the full path of the file, including the file name extension.
   * 
   * This parameter is required.
   * 
   * @example
   * oss://test-bucket/test-object
   */
  sourceURI?: string;
  /**
   * @remarks
   * The custom tag information, which is used to search for tasks.
   * 
   * @example
   * {"test": "val1"}
   */
  tagsShrink?: string;
  /**
   * @remarks
   * The custom user information. This information is returned in the asynchronous message notification to help you associate and process the message notification in your system. The maximum length is 2,048 bytes.
   * 
   * @example
   * {"ID": "user1","Name": "test-user1","Avatar": "http://example.com?id=user1"}
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      credentialConfigShrink: 'CredentialConfig',
      interval: 'Interval',
      maxFrames: 'MaxFrames',
      notificationShrink: 'Notification',
      projectName: 'ProjectName',
      scenesShrink: 'Scenes',
      sourceURI: 'SourceURI',
      tagsShrink: 'Tags',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      credentialConfigShrink: 'string',
      interval: 'number',
      maxFrames: 'number',
      notificationShrink: 'string',
      projectName: 'string',
      scenesShrink: 'string',
      sourceURI: 'string',
      tagsShrink: 'string',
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

