// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RunNotifyComponentWithWebhookRequest extends $dara.Model {
  /**
   * @remarks
   * The action name of the playbook.
   * 
   * This parameter is required.
   * 
   * @example
   * notifyByCustom
   */
  actionName?: string;
  /**
   * @remarks
   * The resource instance ID. This parameter is deprecated and no longer used.
   * 
   * @example
   * 1
   */
  assetId?: string;
  /**
   * @remarks
   * The component name of the playbook.
   * 
   * This parameter is required.
   * 
   * @example
   * NotifyMessage
   */
  componentName?: string;
  /**
   * @remarks
   * The message body sent by the DingTalk group robot webhook.
   * 
   * This parameter is required.
   * 
   * @example
   * {
   *     "at": {
   *         "atMobiles":[
   *             "180xxxxxx"
   *         ],
   *         "atUserIds":[
   *             "user123"
   *         ],
   *         "isAtAll": false
   *     },
   *     "text": {
   *         "content":"1234"
   *     },
   *     "msgtype":"text"
   * }
   */
  content?: string;
  /**
   * @remarks
   * The language type for the request and response messages. Valid values:
   * - **zh** (default): Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The webhook message type. Valid values:
   * - text
   * - markdown
   * - actionCard
   * 
   * This parameter is required.
   * 
   * @example
   * text
   */
  msgType?: string;
  /**
   * @remarks
   * The node name of the playbook.
   * 
   * This parameter is required.
   * 
   * @example
   * notify_message_node
   */
  nodeName?: string;
  /**
   * @remarks
   * The UUID of the playbook.
   * >You can call the [DescribePlaybooks](https://help.aliyun.com/document_detail/3000306.html) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 94bc318c-****-4cba-****-801ccb0d739f
   */
  playbookUuid?: string;
  /**
   * @remarks
   * The user ID of the member whose perspective the administrator switches to.
   * 
   * @example
   * 126339xxxx805497
   */
  roleFor?: number;
  /**
   * @remarks
   * The view type. Valid values:
   * 
   * - 0 (default): the view of the current Alibaba Cloud account.
   * - 1: the view of all accounts within the enterprise.
   * 
   * @example
   * 0
   */
  roleType?: string;
  /**
   * @remarks
   * The DingTalk group robot webhook message secret. This parameter is deprecated and no longer used.
   * 
   * @example
   * SECc1*****e157b32b380f********bb8c70e1a67a22072
   */
  secret?: string;
  /**
   * @remarks
   * The collection of robot IDs configured on the Message Center - Robot Receiving Management page. Currently, only DingTalk robot type is supported.
   * 
   * This parameter is required.
   * 
   * @example
   * [\"10651\"]
   */
  webhook?: string;
  static names(): { [key: string]: string } {
    return {
      actionName: 'ActionName',
      assetId: 'AssetId',
      componentName: 'ComponentName',
      content: 'Content',
      lang: 'Lang',
      msgType: 'MsgType',
      nodeName: 'NodeName',
      playbookUuid: 'PlaybookUuid',
      roleFor: 'RoleFor',
      roleType: 'RoleType',
      secret: 'Secret',
      webhook: 'Webhook',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionName: 'string',
      assetId: 'string',
      componentName: 'string',
      content: 'string',
      lang: 'string',
      msgType: 'string',
      nodeName: 'string',
      playbookUuid: 'string',
      roleFor: 'number',
      roleType: 'string',
      secret: 'string',
      webhook: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

