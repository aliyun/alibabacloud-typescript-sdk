// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsMessagePushRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the consumer instance. Call the [OnsConsumerGetConnection](https://help.aliyun.com/document_detail/29598.html) operation to obtain this ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 30.5.121.**@24813#-1999745829#-1737591554#453111174894656
   */
  clientId?: string;
  /**
   * @remarks
   * The group ID. For more information, see [Terms](https://help.aliyun.com/document_detail/29533.html).
   * 
   * This parameter is required.
   * 
   * @example
   * GID_test_group_id
   */
  groupId?: string;
  /**
   * @remarks
   * The ID of the instance that contains the message that you want to push.
   * 
   * @example
   * MQ_INST_111111111111_DOxxxxxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The message ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 0BC1669963053CF68F733BB70396****
   */
  msgId?: string;
  /**
   * @remarks
   * The topic to which the message is pushed.
   * 
   * This parameter is required.
   * 
   * @example
   * test-mq_topic
   */
  topic?: string;
  static names(): { [key: string]: string } {
    return {
      clientId: 'ClientId',
      groupId: 'GroupId',
      instanceId: 'InstanceId',
      msgId: 'MsgId',
      topic: 'Topic',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientId: 'string',
      groupId: 'string',
      instanceId: 'string',
      msgId: 'string',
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

