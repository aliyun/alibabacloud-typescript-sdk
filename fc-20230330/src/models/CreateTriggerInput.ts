// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateTriggerInput extends $dara.Model {
  /**
   * @remarks
   * The description of the trigger.
   * 
   * @example
   * trigger for test
   */
  description?: string;
  /**
   * @remarks
   * The role required for an event source, such as OSS, to invoke the function.
   * 
   * @example
   * acs:ram::1234567890:role/fc-test
   */
  invocationRole?: string;
  /**
   * @remarks
   * The version or alias of the function.
   * 
   * @example
   * LATEST
   */
  qualifier?: string;
  /**
   * @remarks
   * The Alibaba Cloud Resource Name (ARN) of the event source for the trigger.
   * 
   * @example
   * acs:oss:cn-shanghai:12345:mybucket
   */
  sourceArn?: string;
  /**
   * @remarks
   * The trigger configuration. The configuration varies based on the trigger type. For specific formats, refer to the following data structures:
   *   - OSS trigger: Refer to [OSSTriggerConfig](https://help.aliyun.com/document_detail/2766465.html).
   *   - Log Service trigger: Refer to SLSTriggerConfig.
   *   - Time trigger: Refer to [TimerTriggerConfig](https://help.aliyun.com/document_detail/2754638.html).
   *   - HTTP trigger: Refer to [HTTPTriggerConfig](https://help.aliyun.com/document_detail/2766461.html).
   *   - Tablestore trigger: You only need to specify the complete **SourceArn** parameter. No additional configuration is required. Set this parameter to an empty JSON object {}.
   *   - CDN event trigger: Refer to [CDNTriggerConfig](https://help.aliyun.com/document_detail/2766462.html).
   *   - MNS topic trigger: Refer to [MNSTopicTriggerConfig](https://help.aliyun.com/document_detail/2766464.html).
   *   - EventBridge trigger: Refer to [EventBridgeTriggerConfig](https://help.aliyun.com/document_detail/2766447.html).
   * 
   * This parameter is required.
   * 
   * @example
   * {"events":["oss:ObjectCreated:*"],"filter":{"key":{"prefix":"/prefix","suffix":".zip"}}}
   */
  triggerConfig?: string;
  /**
   * @remarks
   * The name of the trigger. The name can contain only letters, digits, underscores (_), and hyphens (-). It cannot start with a digit or a hyphen (-) and must be 1 to 128 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * oss_create_object_demo
   */
  triggerName?: string;
  /**
   * @remarks
   * The type of the trigger. Valid values:
   *   - **oss**: OSS trigger. For more information, see [OSS trigger overview](https://help.aliyun.com/document_detail/2513613.html).
   *   - **log**: Log Service trigger. For more information, see [Log Service trigger overview](https://help.aliyun.com/document_detail/2513638.html).
   *   - **timer**: Time trigger. For more information, see [Time trigger overview](https://help.aliyun.com/document_detail/2513611.html).
   *   - **http**: HTTP trigger. For more information, see [HTTP trigger overview](https://help.aliyun.com/document_detail/2513634.html).
   *   - **tablestore**: Tablestore trigger. For more information, see [Tablestore trigger overview](https://help.aliyun.com/document_detail/2513640.html).
   *   - **cdn_events**: CDN event trigger. For more information, see [CDN event trigger overview](https://help.aliyun.com/document_detail/2513636.html).
   *   - **mns_topic**: MNS topic trigger. For more information, see [MNS topic trigger overview](https://help.aliyun.com/document_detail/2513641.html).
   *   - **eventbridge**: EventBridge trigger.
   * 
   * This parameter is required.
   * 
   * @example
   * oss
   */
  triggerType?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      invocationRole: 'invocationRole',
      qualifier: 'qualifier',
      sourceArn: 'sourceArn',
      triggerConfig: 'triggerConfig',
      triggerName: 'triggerName',
      triggerType: 'triggerType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      invocationRole: 'string',
      qualifier: 'string',
      sourceArn: 'string',
      triggerConfig: 'string',
      triggerName: 'string',
      triggerType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

