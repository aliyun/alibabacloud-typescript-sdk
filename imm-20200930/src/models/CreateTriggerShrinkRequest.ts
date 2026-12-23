// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateTriggerShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The list of processing templates.
   * 
   * This parameter is required.
   */
  actionsShrink?: string;
  /**
   * @remarks
   * The input datasource config.
   * 
   * This parameter is required.
   */
  inputShrink?: string;
  /**
   * @remarks
   * The Notification Recipient. Multiple message middleware services are supported. For details about the message format, see Asynchronous notification message format. Select one of the following methods to accept messages:
   * 
   * Activate and integrate the EventBridge event bus service in the same region as Intelligent Media Management (IMM) to promptly obtain node information notifications. For more information, see IMM events. Activate Message Service (MNS) in the same region as IMM and subscribe.
   */
  notificationShrink?: string;
  /**
   * @remarks
   * The name of the project. For more information about how to obtain the project name, see [Create a project](https://help.aliyun.com/document_detail/478153.html).
   * 
   * This parameter is required.
   * 
   * @example
   * test-project
   */
  projectName?: string;
  /**
   * @remarks
   * The service role that grants IMM the permissions to access other cloud resources such as OSS. Default value: AliyunIMMBatchTriggerRole.
   * 
   * To use a custom service role, you can create a standard service role in the Resource Access Management (RAM) console and grant permissions to the role. For more information, see [Create a standard service role](https://help.aliyun.com/document_detail/116800.html) and [Grant permissions to a RAM role](https://help.aliyun.com/document_detail/116147.html).
   * 
   * This parameter is required.
   * 
   * @example
   * AliyunIMMBatchTriggerRole
   */
  serviceRole?: string;
  /**
   * @remarks
   * The custom tags used to search and filter asynchronous tasks.
   * 
   * @example
   * {"key":"val"}
   */
  tagsShrink?: string;
  static names(): { [key: string]: string } {
    return {
      actionsShrink: 'Actions',
      inputShrink: 'Input',
      notificationShrink: 'Notification',
      projectName: 'ProjectName',
      serviceRole: 'ServiceRole',
      tagsShrink: 'Tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionsShrink: 'string',
      inputShrink: 'string',
      notificationShrink: 'string',
      projectName: 'string',
      serviceRole: 'string',
      tagsShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

