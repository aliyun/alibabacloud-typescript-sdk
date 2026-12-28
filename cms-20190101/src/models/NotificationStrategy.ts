// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class NotificationStrategyEscalationSettingCustomChannels extends $dara.Model {
  /**
   * @remarks
   * The channel type.
   * 
   * This parameter is required.
   * 
   * @example
   * MAIL
   */
  channelType?: string;
  /**
   * @remarks
   * The severity list.
   */
  severities?: string[];
  /**
   * @remarks
   * The UUID of the notification template.
   * 
   * @example
   * 811cd1300d02443daf6802fd11700002
   */
  templateUuid?: string;
  static names(): { [key: string]: string } {
    return {
      channelType: 'ChannelType',
      severities: 'Severities',
      templateUuid: 'TemplateUuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channelType: 'string',
      severities: { 'type': 'array', 'itemType': 'string' },
      templateUuid: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.severities)) {
      $dara.Model.validateArray(this.severities);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class NotificationStrategyEscalationSetting extends $dara.Model {
  /**
   * @remarks
   * The auto-resolve duration in minutes.
   * 
   * @example
   * 100
   */
  autoResolveMin?: number;
  /**
   * @remarks
   * The custom notification channels.
   */
  customChannels?: NotificationStrategyEscalationSettingCustomChannels[];
  /**
   * @remarks
   * The minimum escalation level.
   * 
   * @example
   * CRITICAL
   */
  escalationLevel?: string;
  /**
   * @remarks
   * The UUID of the escalation rule.
   * 
   * @example
   * 3b59e0423b444d729f8e2a1bc4400001
   */
  escalationUuid?: string;
  /**
   * @remarks
   * The data range.
   * 
   * @example
   * GROUPPED
   */
  range?: string;
  /**
   * @remarks
   * The retrigger interval in minutes.
   * 
   * @example
   * 10
   */
  retriggerMin?: number;
  static names(): { [key: string]: string } {
    return {
      autoResolveMin: 'AutoResolveMin',
      customChannels: 'CustomChannels',
      escalationLevel: 'EscalationLevel',
      escalationUuid: 'EscalationUuid',
      range: 'Range',
      retriggerMin: 'RetriggerMin',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoResolveMin: 'number',
      customChannels: { 'type': 'array', 'itemType': NotificationStrategyEscalationSettingCustomChannels },
      escalationLevel: 'string',
      escalationUuid: 'string',
      range: 'string',
      retriggerMin: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.customChannels)) {
      $dara.Model.validateArray(this.customChannels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class NotificationStrategyFilterSettingBlackList extends $dara.Model {
  /**
   * @remarks
   * The filter field.
   * 
   * This parameter is required.
   * 
   * @example
   * severity
   */
  field?: string;
  /**
   * @remarks
   * The filter type.
   * 
   * This parameter is required.
   * 
   * @example
   * EQ
   */
  op?: string;
  /**
   * @remarks
   * The filter data.
   * 
   * This parameter is required.
   * 
   * @example
   * INFO
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      field: 'Field',
      op: 'Op',
      value: 'Value',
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

export class NotificationStrategyFilterSettingWhiteList extends $dara.Model {
  /**
   * @remarks
   * The filter field.
   * 
   * This parameter is required.
   * 
   * @example
   * severity
   */
  field?: string;
  /**
   * @remarks
   * The filter type.
   * 
   * This parameter is required.
   * 
   * @example
   * EQ
   */
  op?: string;
  /**
   * @remarks
   * The filter data.
   * 
   * This parameter is required.
   * 
   * @example
   * CRITICAL
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      field: 'Field',
      op: 'Op',
      value: 'Value',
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

export class NotificationStrategyFilterSetting extends $dara.Model {
  /**
   * @remarks
   * The blacklist.
   */
  blackList?: NotificationStrategyFilterSettingBlackList[][];
  /**
   * @remarks
   * The whitelist.
   */
  whiteList?: NotificationStrategyFilterSettingWhiteList[][];
  static names(): { [key: string]: string } {
    return {
      blackList: 'BlackList',
      whiteList: 'WhiteList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blackList: { 'type': 'array', 'itemType': { 'type': 'array', 'itemType': NotificationStrategyFilterSettingBlackList } },
      whiteList: { 'type': 'array', 'itemType': { 'type': 'array', 'itemType': NotificationStrategyFilterSettingWhiteList } },
    };
  }

  validate() {
    if(Array.isArray(this.blackList)) {
      $dara.Model.validateArray(this.blackList);
    }
    if(Array.isArray(this.whiteList)) {
      $dara.Model.validateArray(this.whiteList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class NotificationStrategyGroupingSettingGroupingItems extends $dara.Model {
  /**
   * @remarks
   * The grouping keys.
   */
  keys?: string[];
  /**
   * @remarks
   * The grouping type.
   * 
   * @example
   * CONTENT
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      keys: 'Keys',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keys: { 'type': 'array', 'itemType': 'string' },
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.keys)) {
      $dara.Model.validateArray(this.keys);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class NotificationStrategyGroupingSetting extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable direct forwarding of raw alert data.
   */
  enableRawAlertDispatching?: boolean;
  /**
   * @remarks
   * The grouping items.
   */
  groupingItems?: NotificationStrategyGroupingSettingGroupingItems[];
  /**
   * @remarks
   * The check period in minutes.
   * 
   * @example
   * 5
   */
  periodMin?: number;
  /**
   * @remarks
   * The silence duration in seconds.
   * 
   * @example
   * 100
   */
  silenceSec?: number;
  /**
   * @remarks
   * The number of triggers.
   * 
   * @example
   * 1
   */
  times?: number;
  static names(): { [key: string]: string } {
    return {
      enableRawAlertDispatching: 'EnableRawAlertDispatching',
      groupingItems: 'GroupingItems',
      periodMin: 'PeriodMin',
      silenceSec: 'SilenceSec',
      times: 'Times',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enableRawAlertDispatching: 'boolean',
      groupingItems: { 'type': 'array', 'itemType': NotificationStrategyGroupingSettingGroupingItems },
      periodMin: 'number',
      silenceSec: 'number',
      times: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.groupingItems)) {
      $dara.Model.validateArray(this.groupingItems);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class NotificationStrategyPushingSetting extends $dara.Model {
  /**
   * @remarks
   * The push message format.
   * 
   * @example
   * LEGACY
   */
  pushingDataFormat?: string;
  /**
   * @remarks
   * The data range.
   * 
   * @example
   * RAW
   */
  range?: string;
  /**
   * @remarks
   * The list of push target UUIDs.
   */
  targetUuids?: string[];
  /**
   * @remarks
   * The UUID of the template.
   * 
   * @example
   * 315bf288b63c469a868401e50de00003
   */
  templateUuid?: string;
  static names(): { [key: string]: string } {
    return {
      pushingDataFormat: 'PushingDataFormat',
      range: 'Range',
      targetUuids: 'TargetUuids',
      templateUuid: 'TemplateUuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pushingDataFormat: 'string',
      range: 'string',
      targetUuids: { 'type': 'array', 'itemType': 'string' },
      templateUuid: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.targetUuids)) {
      $dara.Model.validateArray(this.targetUuids);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class NotificationStrategyRouteSettingRoutesConditions extends $dara.Model {
  /**
   * @remarks
   * The field.
   * 
   * @example
   * severity
   */
  field?: string;
  /**
   * @remarks
   * The comparison operator.
   * 
   * @example
   * EQ
   */
  op?: string;
  /**
   * @remarks
   * The comparison value.
   * 
   * @example
   * CRITICAL
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      field: 'Field',
      op: 'Op',
      value: 'Value',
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

export class NotificationStrategyRouteSettingRoutes extends $dara.Model {
  /**
   * @remarks
   * The routing conditions.
   */
  conditions?: NotificationStrategyRouteSettingRoutesConditions[];
  /**
   * @remarks
   * The route notification configuration.
   * 
   * @example
   * 40598c7555df49a38f89494911c00004
   */
  escalationUuid?: string;
  static names(): { [key: string]: string } {
    return {
      conditions: 'Conditions',
      escalationUuid: 'EscalationUuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conditions: { 'type': 'array', 'itemType': NotificationStrategyRouteSettingRoutesConditions },
      escalationUuid: 'string',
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

export class NotificationStrategyRouteSetting extends $dara.Model {
  /**
   * @remarks
   * The list of routing branches.
   */
  routes?: NotificationStrategyRouteSettingRoutes[];
  static names(): { [key: string]: string } {
    return {
      routes: 'Routes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      routes: { 'type': 'array', 'itemType': NotificationStrategyRouteSettingRoutes },
    };
  }

  validate() {
    if(Array.isArray(this.routes)) {
      $dara.Model.validateArray(this.routes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class NotificationStrategy extends $dara.Model {
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 1735689600000
   */
  createTime?: string;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * Sends critical alerts in the production environment to on-call personnel
   */
  description?: string;
  /**
   * @remarks
   * The escalation settings.
   */
  escalationSetting?: NotificationStrategyEscalationSetting;
  /**
   * @remarks
   * The filter settings.
   */
  filterSetting?: NotificationStrategyFilterSetting;
  /**
   * @remarks
   * The grouping settings.
   */
  groupingSetting?: NotificationStrategyGroupingSetting;
  /**
   * @remarks
   * The name.
   * 
   * This parameter is required.
   * 
   * @example
   * Production environment alert notification
   */
  name?: string;
  /**
   * @remarks
   * The associated product.
   * 
   * @example
   * Cms
   */
  product?: string;
  /**
   * @remarks
   * The push settings.
   */
  pushingSetting?: NotificationStrategyPushingSetting;
  /**
   * @remarks
   * The routing settings.
   */
  routeSetting?: NotificationStrategyRouteSetting;
  /**
   * @remarks
   * The update time.
   * 
   * @example
   * 1735776000000
   */
  updateTime?: string;
  /**
   * @remarks
   * The user ID.
   * 
   * @example
   * 123456789012****
   */
  userId?: string;
  /**
   * @remarks
   * The universally unique identifier (UUID) of the notification policy.
   * 
   * @example
   * a85cf0de7b5042cf91e368c97b026be4
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      description: 'Description',
      escalationSetting: 'EscalationSetting',
      filterSetting: 'FilterSetting',
      groupingSetting: 'GroupingSetting',
      name: 'Name',
      product: 'Product',
      pushingSetting: 'PushingSetting',
      routeSetting: 'RouteSetting',
      updateTime: 'UpdateTime',
      userId: 'UserId',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      description: 'string',
      escalationSetting: NotificationStrategyEscalationSetting,
      filterSetting: NotificationStrategyFilterSetting,
      groupingSetting: NotificationStrategyGroupingSetting,
      name: 'string',
      product: 'string',
      pushingSetting: NotificationStrategyPushingSetting,
      routeSetting: NotificationStrategyRouteSetting,
      updateTime: 'string',
      userId: 'string',
      uuid: 'string',
    };
  }

  validate() {
    if(this.escalationSetting && typeof (this.escalationSetting as any).validate === 'function') {
      (this.escalationSetting as any).validate();
    }
    if(this.filterSetting && typeof (this.filterSetting as any).validate === 'function') {
      (this.filterSetting as any).validate();
    }
    if(this.groupingSetting && typeof (this.groupingSetting as any).validate === 'function') {
      (this.groupingSetting as any).validate();
    }
    if(this.pushingSetting && typeof (this.pushingSetting as any).validate === 'function') {
      (this.pushingSetting as any).validate();
    }
    if(this.routeSetting && typeof (this.routeSetting as any).validate === 'function') {
      (this.routeSetting as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

