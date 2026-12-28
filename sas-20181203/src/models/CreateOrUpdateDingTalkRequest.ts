// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateOrUpdateDingTalkRequest extends $dara.Model {
  /**
   * @remarks
   * The notification scope. The value is a JSON array that contains the following keys:
   * - **type**: the type of the notification scope. Valid values:
   * - **configItemList**: the list of check item notification configurations. The value is a JSON array that contains the following keys:
   *     - **key**: the key of the check item notification configuration.
   *     - **valueList**: the values of the check item notification configuration. The value is a JSON array.
   * 
   * > For more information about the valid values, refer to the supplementary parameter descriptions.
   * 
   * @example
   * [{"type":"sas_analysis_online-sas-operation-log-sas-event-suspicious","configItemList":[{"key":"item_level","valueList":["all"]},{"key":"event_type","valueList":["all"]}]}]
   */
  configList?: string;
  /**
   * @remarks
   * The language of the notification.
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  dingTalkLang?: string;
  /**
   * @remarks
   * The IDs of the asset groups for threat detection notifications. The value is a JSON array.
   * 
   * > The value is a JSON array. You can call the [DescribeGroupStruct](~~DescribeGroupStruct~~) operation to query the IDs of the asset groups.
   * 
   * @example
   * ["10417151"]
   */
  groupIdList?: string;
  /**
   * @remarks
   * Specifies the ID of the notification chatbot to modify.
   * > You can call the [DescribeDingTalk](~~DescribeDingTalk~~) operation to query the value of this parameter.
   * 
   * @example
   * 1589
   */
  id?: number;
  /**
   * @remarks
   * The notification frequency, in seconds.
   * > A value of **0** indicates that the notification frequency is not limited.
   * 
   * @example
   * 0
   */
  intervalTime?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to query the value of this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The name of the chatbot.
   * 
   * > The DingTalk notification name must be 2 to 64 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * testNotify
   */
  ruleActionName?: string;
  /**
   * @remarks
   * The webhook URL.
   * 
   * This parameter is required.
   * 
   * @example
   * https://oapi.dingtalk.com/robot/send?access_token=XXX
   */
  sendUrl?: string;
  static names(): { [key: string]: string } {
    return {
      configList: 'ConfigList',
      dingTalkLang: 'DingTalkLang',
      groupIdList: 'GroupIdList',
      id: 'Id',
      intervalTime: 'IntervalTime',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      ruleActionName: 'RuleActionName',
      sendUrl: 'SendUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configList: 'string',
      dingTalkLang: 'string',
      groupIdList: 'string',
      id: 'number',
      intervalTime: 'number',
      resourceDirectoryAccountId: 'number',
      ruleActionName: 'string',
      sendUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

