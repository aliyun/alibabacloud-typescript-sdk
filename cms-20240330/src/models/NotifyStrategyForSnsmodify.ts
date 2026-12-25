// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class NotifyStrategyForSNSModifyCustomTemplateEntries extends $dara.Model {
  targetType?: string;
  templateUuid?: string;
  static names(): { [key: string]: string } {
    return {
      targetType: 'targetType',
      templateUuid: 'templateUuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      targetType: 'string',
      templateUuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class NotifyStrategyForSNSModifyGroupingSetting extends $dara.Model {
  groupingKeys?: string[];
  periodMin?: number;
  silenceSec?: number;
  times?: number;
  static names(): { [key: string]: string } {
    return {
      groupingKeys: 'groupingKeys',
      periodMin: 'periodMin',
      silenceSec: 'silenceSec',
      times: 'times',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupingKeys: { 'type': 'array', 'itemType': 'string' },
      periodMin: 'number',
      silenceSec: 'number',
      times: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.groupingKeys)) {
      $dara.Model.validateArray(this.groupingKeys);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class NotifyStrategyForSNSModifyRoutesChannels extends $dara.Model {
  /**
   * @remarks
   * 通知渠道类型，必须为以下大写枚举值之一：DING（钉钉机器人）、WEIXIN（企业微信机器人）、FEISHU（飞书机器人）、SLACK、TEAMS、WEBHOOK（自定义 Webhook）、CONTACT（联系人，需配合 enabledSubChannels 指定子渠道）、GROUP（联系人组）、DUTY（值班表）、DING_COOL_APP（钉钉酷应用）。注意：不支持 EMAIL/SMS 等小写值，邮件/短信/电话通知请使用 channelType=CONTACT 并在 enabledSubChannels 中指定 EMAIL/SMS/VOICE。
   * 
   * This parameter is required.
   * 
   * @example
   * WEBHOOK
   */
  channelType?: string;
  /**
   * @remarks
   * 仅当 channelType 为 CONTACT/GROUP/DUTY 时必填。可选值：EMAIL（邮件）、SMS（短信）、VOICE（电话）、DING（钉钉工作通知）、WEIXIN（企微消息）、FEISHU（飞书消息）、WEBHOOK。例如要邮件+短信通知联系人，设 channelType=CONTACT, enabledSubChannels=["EMAIL","SMS"]。其他 channelType（如 WEBHOOK/DING）无需设置此字段。
   * 
   * @example
   * ["EMAIL","SMS"]
   */
  enabledSubChannels?: string[];
  /**
   * @remarks
   * 接收方标识列表。WEBHOOK 类型填 webhook uuid；DING/WEIXIN/FEISHU 填机器人 uuid；CONTACT 填联系人 ID；GROUP 填联系人组 ID；DUTY 填排班 uuid。至少一个元素。
   * 
   * This parameter is required.
   * 
   * @example
   * ["my-webhook-uuid"]
   */
  receivers?: string[];
  static names(): { [key: string]: string } {
    return {
      channelType: 'channelType',
      enabledSubChannels: 'enabledSubChannels',
      receivers: 'receivers',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channelType: 'string',
      enabledSubChannels: { 'type': 'array', 'itemType': 'string' },
      receivers: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.enabledSubChannels)) {
      $dara.Model.validateArray(this.enabledSubChannels);
    }
    if(Array.isArray(this.receivers)) {
      $dara.Model.validateArray(this.receivers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class NotifyStrategyForSNSModifyRoutesEffectTimeRange extends $dara.Model {
  /**
   * @remarks
   * 一周中哪几天生效，数组元素取值范围 0-6（0=周日，1=周一，2=周二...6=周六）。注意：不支持 7，最大值为 6。全周生效示例：[0,1,2,3,4,5,6]；仅工作日：[1,2,3,4,5]
   * 
   * @example
   * [0,1,2,3,4,5,6]
   */
  dayInWeek?: number[];
  /**
   * @remarks
   * 当天结束时间，从00:00起的分钟数，范围 0-1439（23*60+59=1439 表示 23:59）
   * 
   * @example
   * 1439
   */
  endTimeInMinute?: number;
  /**
   * @remarks
   * 当天开始时间，从00:00起的分钟数，范围 0-1439（0 表示 00:00）
   * 
   * @example
   * 0
   */
  startTimeInMinute?: number;
  /**
   * @remarks
   * IANA 时区标识，如 Asia/Shanghai、America/Los_Angeles
   * 
   * @example
   * Asia/Shanghai
   */
  timeZone?: string;
  static names(): { [key: string]: string } {
    return {
      dayInWeek: 'dayInWeek',
      endTimeInMinute: 'endTimeInMinute',
      startTimeInMinute: 'startTimeInMinute',
      timeZone: 'timeZone',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dayInWeek: { 'type': 'array', 'itemType': 'number' },
      endTimeInMinute: 'number',
      startTimeInMinute: 'number',
      timeZone: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.dayInWeek)) {
      $dara.Model.validateArray(this.dayInWeek);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class NotifyStrategyForSNSModifyRoutesFilterSettingConditions extends $dara.Model {
  field?: string;
  op?: string;
  value?: string;
  static names(): { [key: string]: string } {
    return {
      field: 'field',
      op: 'op',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      field: 'string',
      op: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class NotifyStrategyForSNSModifyRoutesFilterSetting extends $dara.Model {
  conditions?: NotifyStrategyForSNSModifyRoutesFilterSettingConditions[];
  expression?: string;
  relation?: string;
  static names(): { [key: string]: string } {
    return {
      conditions: 'conditions',
      expression: 'expression',
      relation: 'relation',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conditions: { 'type': 'array', 'itemType': NotifyStrategyForSNSModifyRoutesFilterSettingConditions },
      expression: 'string',
      relation: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.conditions)) {
      $dara.Model.validateArray(this.conditions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class NotifyStrategyForSNSModifyRoutes extends $dara.Model {
  channels?: NotifyStrategyForSNSModifyRoutesChannels[];
  digitalEmployeeName?: string;
  /**
   * @remarks
   * 通知生效时间段设置，定义在哪些天的哪个时间范围内发送通知
   */
  effectTimeRange?: NotifyStrategyForSNSModifyRoutesEffectTimeRange;
  enableRca?: boolean;
  filterSetting?: NotifyStrategyForSNSModifyRoutesFilterSetting;
  severities?: string[];
  static names(): { [key: string]: string } {
    return {
      channels: 'channels',
      digitalEmployeeName: 'digitalEmployeeName',
      effectTimeRange: 'effectTimeRange',
      enableRca: 'enableRca',
      filterSetting: 'filterSetting',
      severities: 'severities',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channels: { 'type': 'array', 'itemType': NotifyStrategyForSNSModifyRoutesChannels },
      digitalEmployeeName: 'string',
      effectTimeRange: NotifyStrategyForSNSModifyRoutesEffectTimeRange,
      enableRca: 'boolean',
      filterSetting: NotifyStrategyForSNSModifyRoutesFilterSetting,
      severities: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.channels)) {
      $dara.Model.validateArray(this.channels);
    }
    if(this.effectTimeRange && typeof (this.effectTimeRange as any).validate === 'function') {
      (this.effectTimeRange as any).validate();
    }
    if(this.filterSetting && typeof (this.filterSetting as any).validate === 'function') {
      (this.filterSetting as any).validate();
    }
    if(Array.isArray(this.severities)) {
      $dara.Model.validateArray(this.severities);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class NotifyStrategyForSNSModify extends $dara.Model {
  customTemplateEntries?: NotifyStrategyForSNSModifyCustomTemplateEntries[];
  description?: string;
  enableIncidentManagement?: boolean;
  /**
   * @remarks
   * This parameter is required.
   */
  groupingSetting?: NotifyStrategyForSNSModifyGroupingSetting;
  ignoreRestoredNotification?: boolean;
  /**
   * @remarks
   * This parameter is required.
   */
  routes?: NotifyStrategyForSNSModifyRoutes[];
  static names(): { [key: string]: string } {
    return {
      customTemplateEntries: 'customTemplateEntries',
      description: 'description',
      enableIncidentManagement: 'enableIncidentManagement',
      groupingSetting: 'groupingSetting',
      ignoreRestoredNotification: 'ignoreRestoredNotification',
      routes: 'routes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customTemplateEntries: { 'type': 'array', 'itemType': NotifyStrategyForSNSModifyCustomTemplateEntries },
      description: 'string',
      enableIncidentManagement: 'boolean',
      groupingSetting: NotifyStrategyForSNSModifyGroupingSetting,
      ignoreRestoredNotification: 'boolean',
      routes: { 'type': 'array', 'itemType': NotifyStrategyForSNSModifyRoutes },
    };
  }

  validate() {
    if(Array.isArray(this.customTemplateEntries)) {
      $dara.Model.validateArray(this.customTemplateEntries);
    }
    if(this.groupingSetting && typeof (this.groupingSetting as any).validate === 'function') {
      (this.groupingSetting as any).validate();
    }
    if(Array.isArray(this.routes)) {
      $dara.Model.validateArray(this.routes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

