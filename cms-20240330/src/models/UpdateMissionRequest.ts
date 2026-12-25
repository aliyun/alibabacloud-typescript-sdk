// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { MissionConnectorTarget } from "./MissionConnectorTarget";


export class UpdateMissionRequestBlueprintCalendar extends $dara.Model {
  concurrencyPolicy?: string;
  delay?: number;
  description?: string;
  displayName?: string;
  id?: string;
  priority?: number;
  prompt?: string;
  rrule?: string;
  runImmediately?: boolean;
  timeZone?: string;
  timeoutSeconds?: number;
  variables?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      concurrencyPolicy: 'concurrencyPolicy',
      delay: 'delay',
      description: 'description',
      displayName: 'displayName',
      id: 'id',
      priority: 'priority',
      prompt: 'prompt',
      rrule: 'rrule',
      runImmediately: 'runImmediately',
      timeZone: 'timeZone',
      timeoutSeconds: 'timeoutSeconds',
      variables: 'variables',
    };
  }

  static types(): { [key: string]: any } {
    return {
      concurrencyPolicy: 'string',
      delay: 'number',
      description: 'string',
      displayName: 'string',
      id: 'string',
      priority: 'number',
      prompt: 'string',
      rrule: 'string',
      runImmediately: 'boolean',
      timeZone: 'string',
      timeoutSeconds: 'number',
      variables: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(this.variables) {
      $dara.Model.validateMap(this.variables);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateMissionRequestBlueprintCron extends $dara.Model {
  /**
   * @example
   * queue
   */
  concurrencyPolicy?: string;
  /**
   * @example
   * 0 * * * *
   */
  cronExpression?: string;
  /**
   * @example
   * 1
   */
  delay?: number;
  /**
   * @example
   * 每小时汇总核心服务的错误日志。
   */
  description?: string;
  /**
   * @example
   * 每小时服务巡检
   */
  displayName?: string;
  /**
   * @example
   * cron-hourly-check
   */
  id?: string;
  /**
   * @example
   * 2
   */
  priority?: number;
  /**
   * @example
   * 汇总最近一小时的服务错误日志，输出异常摘要。
   */
  prompt?: string;
  runImmediately?: boolean;
  /**
   * @example
   * +0800
   */
  timeZone?: string;
  /**
   * @example
   * 60
   */
  timeoutSeconds?: number;
  /**
   * @example
   * {"region":"cn-hangzhou"}
   */
  variables?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      concurrencyPolicy: 'concurrencyPolicy',
      cronExpression: 'cronExpression',
      delay: 'delay',
      description: 'description',
      displayName: 'displayName',
      id: 'id',
      priority: 'priority',
      prompt: 'prompt',
      runImmediately: 'runImmediately',
      timeZone: 'timeZone',
      timeoutSeconds: 'timeoutSeconds',
      variables: 'variables',
    };
  }

  static types(): { [key: string]: any } {
    return {
      concurrencyPolicy: 'string',
      cronExpression: 'string',
      delay: 'number',
      description: 'string',
      displayName: 'string',
      id: 'string',
      priority: 'number',
      prompt: 'string',
      runImmediately: 'boolean',
      timeZone: 'string',
      timeoutSeconds: 'number',
      variables: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(this.variables) {
      $dara.Model.validateMap(this.variables);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateMissionRequestBlueprintEvent extends $dara.Model {
  /**
   * @example
   * skip
   */
  concurrencyPolicy?: string;
  /**
   * @example
   * 60
   */
  debounceSeconds?: number;
  /**
   * @example
   * 核心服务出现错误事件时生成分析摘要。
   */
  description?: string;
  /**
   * @example
   * 服务错误事件分析
   */
  displayName?: string;
  /**
   * @example
   * event-error-check
   */
  id?: string;
  /**
   * @example
   * test-logstore
   */
  logstore?: string;
  /**
   * @example
   * 10
   */
  maxConcurrency?: number;
  /**
   * @example
   * 3
   */
  priority?: number;
  /**
   * @example
   * test-project
   */
  project?: string;
  /**
   * @example
   * 分析匹配到的错误事件，汇总影响范围和建议处理步骤。
   */
  prompt?: string;
  /**
   * @example
   * * | where stage = \"ResponseStarted\"
   */
  spl?: string;
  /**
   * @example
   * 600
   */
  timeoutSeconds?: number;
  /**
   * @example
   * {"region":"cn-hangzhou"}
   */
  variables?: { [key: string]: any };
  /**
   * @example
   * test-workspace
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      concurrencyPolicy: 'concurrencyPolicy',
      debounceSeconds: 'debounceSeconds',
      description: 'description',
      displayName: 'displayName',
      id: 'id',
      logstore: 'logstore',
      maxConcurrency: 'maxConcurrency',
      priority: 'priority',
      project: 'project',
      prompt: 'prompt',
      spl: 'spl',
      timeoutSeconds: 'timeoutSeconds',
      variables: 'variables',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      concurrencyPolicy: 'string',
      debounceSeconds: 'number',
      description: 'string',
      displayName: 'string',
      id: 'string',
      logstore: 'string',
      maxConcurrency: 'number',
      priority: 'number',
      project: 'string',
      prompt: 'string',
      spl: 'string',
      timeoutSeconds: 'number',
      variables: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      workspace: 'string',
    };
  }

  validate() {
    if(this.variables) {
      $dara.Model.validateMap(this.variables);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateMissionRequestBlueprint extends $dara.Model {
  calendar?: UpdateMissionRequestBlueprintCalendar[];
  cron?: UpdateMissionRequestBlueprintCron[];
  event?: UpdateMissionRequestBlueprintEvent[];
  static names(): { [key: string]: string } {
    return {
      calendar: 'calendar',
      cron: 'cron',
      event: 'event',
    };
  }

  static types(): { [key: string]: any } {
    return {
      calendar: { 'type': 'array', 'itemType': UpdateMissionRequestBlueprintCalendar },
      cron: { 'type': 'array', 'itemType': UpdateMissionRequestBlueprintCron },
      event: { 'type': 'array', 'itemType': UpdateMissionRequestBlueprintEvent },
    };
  }

  validate() {
    if(Array.isArray(this.calendar)) {
      $dara.Model.validateArray(this.calendar);
    }
    if(Array.isArray(this.cron)) {
      $dara.Model.validateArray(this.cron);
    }
    if(Array.isArray(this.event)) {
      $dara.Model.validateArray(this.event);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateMissionRequestConfiguration extends $dara.Model {
  /**
   * @example
   * 99
   */
  credits?: number;
  /**
   * @example
   * {"reportLanguage":"zh-CN"}
   */
  customConfig?: { [key: string]: any };
  enableShareToken?: boolean;
  /**
   * @example
   * {"temperature":0.3}
   */
  modelConfig?: string;
  /**
   * @example
   * # 每小时服务巡检
   * 1. 每小时检查当前工作空间内核心服务的错误率、请求量和响应耗时。将结果与上一小时对比，并记录明显变化的服务名称和发生时间。
   * 2. 查看异常时段的错误日志，按服务汇总错误类型和数量。对照同一时段的告警，说明哪些告警与日志中的异常对应，并标出需要进一步核对的现象。
   * 3. 输出本次巡检报告，写明观测时间范围、主要发现和待跟进事项。将报告发送给任务绑定的通知对象。若核心指标保持稳定，报告中记录巡检范围和检查时间。
   * 4. 在报告中注明数据来源和观测时间窗口，附上便于复查的日志检索条件。按影响范围排序，优先列出需要当班人员确认的异常。
   */
  plan?: string;
  static names(): { [key: string]: string } {
    return {
      credits: 'credits',
      customConfig: 'customConfig',
      enableShareToken: 'enableShareToken',
      modelConfig: 'modelConfig',
      plan: 'plan',
    };
  }

  static types(): { [key: string]: any } {
    return {
      credits: 'number',
      customConfig: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      enableShareToken: 'boolean',
      modelConfig: 'string',
      plan: 'string',
    };
  }

  validate() {
    if(this.customConfig) {
      $dara.Model.validateMap(this.customConfig);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateMissionRequestNotification extends $dara.Model {
  call?: string[];
  /**
   * @remarks
   * 按小写 provider 分组的 IM 接收目标；键为 provider（如 dingtalk、slack、wecom、msteams），不是 Connector 名称。配置目标本身不触发任务结束自动群发。
   */
  connector?: { [key: string]: MissionConnectorTarget[] };
  contactGroup?: string[];
  dingtalk?: string[];
  email?: string[];
  feishu?: string[];
  slack?: string[];
  sms?: string[];
  webhook?: string[];
  wechat?: string[];
  static names(): { [key: string]: string } {
    return {
      call: 'call',
      connector: 'connector',
      contactGroup: 'contactGroup',
      dingtalk: 'dingtalk',
      email: 'email',
      feishu: 'feishu',
      slack: 'slack',
      sms: 'sms',
      webhook: 'webhook',
      wechat: 'wechat',
    };
  }

  static types(): { [key: string]: any } {
    return {
      call: { 'type': 'array', 'itemType': 'string' },
      connector: { 'type': 'map', 'keyType': 'string', 'valueType': { 'type': 'array', 'itemType': MissionConnectorTarget } },
      contactGroup: { 'type': 'array', 'itemType': 'string' },
      dingtalk: { 'type': 'array', 'itemType': 'string' },
      email: { 'type': 'array', 'itemType': 'string' },
      feishu: { 'type': 'array', 'itemType': 'string' },
      slack: { 'type': 'array', 'itemType': 'string' },
      sms: { 'type': 'array', 'itemType': 'string' },
      webhook: { 'type': 'array', 'itemType': 'string' },
      wechat: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.call)) {
      $dara.Model.validateArray(this.call);
    }
    if(this.connector) {
      $dara.Model.validateMap(this.connector);
    }
    if(Array.isArray(this.contactGroup)) {
      $dara.Model.validateArray(this.contactGroup);
    }
    if(Array.isArray(this.dingtalk)) {
      $dara.Model.validateArray(this.dingtalk);
    }
    if(Array.isArray(this.email)) {
      $dara.Model.validateArray(this.email);
    }
    if(Array.isArray(this.feishu)) {
      $dara.Model.validateArray(this.feishu);
    }
    if(Array.isArray(this.slack)) {
      $dara.Model.validateArray(this.slack);
    }
    if(Array.isArray(this.sms)) {
      $dara.Model.validateArray(this.sms);
    }
    if(Array.isArray(this.webhook)) {
      $dara.Model.validateArray(this.webhook);
    }
    if(Array.isArray(this.wechat)) {
      $dara.Model.validateArray(this.wechat);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateMissionRequestNotificationPolicy extends $dara.Model {
  /**
   * @remarks
   * 按小写 provider 分组的 HIL 卡片接收目标；键为 provider（如 dingtalk、slack、wecom、msteams），不是 Connector 名称。未配置时不转发 HIL 卡片。
   */
  hilChannels?: { [key: string]: MissionConnectorTarget[] };
  /**
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @example
   * test_workspace
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      hilChannels: 'hilChannels',
      region: 'region',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hilChannels: { 'type': 'map', 'keyType': 'string', 'valueType': { 'type': 'array', 'itemType': MissionConnectorTarget } },
      region: 'string',
      workspace: 'string',
    };
  }

  validate() {
    if(this.hilChannels) {
      $dara.Model.validateMap(this.hilChannels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateMissionRequest extends $dara.Model {
  blueprint?: UpdateMissionRequestBlueprint;
  configuration?: UpdateMissionRequestConfiguration;
  /**
   * @example
   * 每小时检查核心服务的错误率和响应延迟，并汇总异常。
   */
  description?: string;
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * test-employee
   */
  digitalEmployeeName?: string;
  /**
   * @example
   * 每小时服务巡检
   */
  displayName?: string;
  enabled?: boolean;
  notification?: UpdateMissionRequestNotification;
  notificationPolicy?: UpdateMissionRequestNotificationPolicy;
  /**
   * @example
   * {"workspace":"ws"}
   */
  variables?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      blueprint: 'blueprint',
      configuration: 'configuration',
      description: 'description',
      digitalEmployeeName: 'digitalEmployeeName',
      displayName: 'displayName',
      enabled: 'enabled',
      notification: 'notification',
      notificationPolicy: 'notificationPolicy',
      variables: 'variables',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blueprint: UpdateMissionRequestBlueprint,
      configuration: UpdateMissionRequestConfiguration,
      description: 'string',
      digitalEmployeeName: 'string',
      displayName: 'string',
      enabled: 'boolean',
      notification: UpdateMissionRequestNotification,
      notificationPolicy: UpdateMissionRequestNotificationPolicy,
      variables: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(this.blueprint && typeof (this.blueprint as any).validate === 'function') {
      (this.blueprint as any).validate();
    }
    if(this.configuration && typeof (this.configuration as any).validate === 'function') {
      (this.configuration as any).validate();
    }
    if(this.notification && typeof (this.notification as any).validate === 'function') {
      (this.notification as any).validate();
    }
    if(this.notificationPolicy && typeof (this.notificationPolicy as any).validate === 'function') {
      (this.notificationPolicy as any).validate();
    }
    if(this.variables) {
      $dara.Model.validateMap(this.variables);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

