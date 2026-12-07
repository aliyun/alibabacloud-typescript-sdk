// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsTopicCreateRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the instance where the topic resides.
   * 
   * @example
   * MQ_INST_188077086902****_BXSuW61e
   */
  instanceId?: string;
  /**
   * @remarks
   * The message type. Valid values:
   * 
   * - **0**: Normal message
   * 
   * - **1**: Partitionally ordered message
   * 
   * - **4**: Transactional message
   * 
   * - **5**: Scheduled and delayed message
   * 
   * For more information, see [Message types](https://help.aliyun.com/document_detail/155952.html).
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  messageType?: number;
  /**
   * @remarks
   * The description of the topic.
   * 
   * @example
   * 测试
   */
  remark?: string;
  /**
   * @remarks
   * The name of the topic to create. The name must meet the following requirements:
   * 
   * - The name must be 3 to 64 characters long. It can contain only letters, digits, hyphens (-), and underscores (_).
   * 
   * - The name cannot start with CID or GID. These prefixes are reserved for group IDs.
   * 
   * - If the instance has a namespace, the topic name must be unique within the instance. The name cannot match an existing topic name or group ID in the same instance. However, topic names can be reused across different instances. For example, a topic in instance A can have the same name as a topic in instance B.
   * 
   * - If the instance does not have a namespace, the topic name must be globally unique across all instances and regions. The name cannot match any existing topic name or group ID.
   * 
   * > To check if an instance has a namespace, go to the **Instance Details** page in the ApsaraMQ for RocketMQ console. The information is in the **Basic Information** section.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  topic?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      messageType: 'MessageType',
      remark: 'Remark',
      topic: 'Topic',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      messageType: 'number',
      remark: 'string',
      topic: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

