// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChannelProperties extends $dara.Model {
  channelActivity?: string;
  channelFcm?: string;
  harmonyChannelCategory?: string;
  huaweiChannelCategory?: string;
  huaweiChannelImportance?: string;
  /**
   * @example
   * 取值为"NORMAL"和"HIGH",默认为”NORMAL”
   */
  huaweiMessageUrgency?: string;
  mainActivity?: string;
  oppoCategory?: string;
  oppoChannelId?: string;
  /**
   * @example
   * {"private_msg_template_id":"oppo_template_id","private_title_parameters":{"city":"北京"},"private_content_parameters":{"cityCode":123,"userName":"Tome"}}
   */
  oppoMsgTemplate?: { [key: string]: any };
  oppoNotifyLevel?: string;
  /**
   * @example
   * "true" ,默认为"false"，可不填
   */
  useHuaweiMessage?: string;
  /**
   * @example
   * true
   */
  useHuaweiPlainMessage?: string;
  /**
   * @example
   * "true",默认"false"
   */
  vivoAddBadge?: string;
  vivoCategory?: string;
  vivoPushMode?: string;
  /**
   * @example
   * 发送模版消息时必填，此时vivoCategory不用填
   */
  vivoTemplateId?: string;
  /**
   * @example
   * 格式为{"key1":"v1","key2":"v2"}
   */
  vivoTemplateParams?: { [key: string]: any };
  xiaomiChannelId?: string;
  /**
   * @example
   * {"template_id":"abc","template_param":{"name":"lily"}}
   */
  xiaomiExtraProperties?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      channelActivity: 'channelActivity',
      channelFcm: 'channelFcm',
      harmonyChannelCategory: 'harmonyChannelCategory',
      huaweiChannelCategory: 'huaweiChannelCategory',
      huaweiChannelImportance: 'huaweiChannelImportance',
      huaweiMessageUrgency: 'huaweiMessageUrgency',
      mainActivity: 'mainActivity',
      oppoCategory: 'oppoCategory',
      oppoChannelId: 'oppoChannelId',
      oppoMsgTemplate: 'oppoMsgTemplate',
      oppoNotifyLevel: 'oppoNotifyLevel',
      useHuaweiMessage: 'useHuaweiMessage',
      useHuaweiPlainMessage: 'useHuaweiPlainMessage',
      vivoAddBadge: 'vivoAddBadge',
      vivoCategory: 'vivoCategory',
      vivoPushMode: 'vivoPushMode',
      vivoTemplateId: 'vivoTemplateId',
      vivoTemplateParams: 'vivoTemplateParams',
      xiaomiChannelId: 'xiaomiChannelId',
      xiaomiExtraProperties: 'xiaomiExtraProperties',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channelActivity: 'string',
      channelFcm: 'string',
      harmonyChannelCategory: 'string',
      huaweiChannelCategory: 'string',
      huaweiChannelImportance: 'string',
      huaweiMessageUrgency: 'string',
      mainActivity: 'string',
      oppoCategory: 'string',
      oppoChannelId: 'string',
      oppoMsgTemplate: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      oppoNotifyLevel: 'string',
      useHuaweiMessage: 'string',
      useHuaweiPlainMessage: 'string',
      vivoAddBadge: 'string',
      vivoCategory: 'string',
      vivoPushMode: 'string',
      vivoTemplateId: 'string',
      vivoTemplateParams: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      xiaomiChannelId: 'string',
      xiaomiExtraProperties: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(this.oppoMsgTemplate) {
      $dara.Model.validateMap(this.oppoMsgTemplate);
    }
    if(this.vivoTemplateParams) {
      $dara.Model.validateMap(this.vivoTemplateParams);
    }
    if(this.xiaomiExtraProperties) {
      $dara.Model.validateMap(this.xiaomiExtraProperties);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

