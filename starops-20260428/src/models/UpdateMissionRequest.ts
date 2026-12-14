// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { MissionConnectorTarget } from "./MissionConnectorTarget";


export class UpdateMissionRequestBlueprintCalendar extends $dara.Model {
  /**
   * @remarks
   * (Reserved field. Not currently supported.) The concurrent execution policy. Valid values:
   * - skip: Skips the current trigger if the previous task is not completed.
   * - queue: Queues the task for execution.
   * Default value: skip.
   * 
   * @example
   * skip
   */
  concurrencyPolicy?: string;
  /**
   * @remarks
   * (Reserved field. Not currently supported.) The trigger delay time in seconds. Valid values: 0 to 86400. Default value: 0.
   * 
   * @example
   * 0
   */
  delay?: number;
  /**
   * @remarks
   * (Reserved field. Not currently supported.) The description of the blueprint. The description can be up to 512 characters in length.
   * 
   * @example
   * Periodically checks the health status of core services daily and outputs an inspection report
   */
  description?: string;
  /**
   * @remarks
   * (Reserved field. Not currently supported.) The display name of the blueprint. The name can be up to 255 characters in length.
   * 
   * @example
   * Daily health inspection
   */
  displayName?: string;
  /**
   * @remarks
   * (Reserved field. Not currently supported.) The unique identifier of the blueprint. The identifier must be unique within the current mission and can be 1 to 64 characters in length.
   * 
   * @example
   * calendar-daily-check
   */
  id?: string;
  /**
   * @remarks
   * (Reserved field. Not currently supported.) The task scheduling priority. Valid values: 1 to 10. A larger value indicates a higher priority. Default value: 1.
   * 
   * @example
   * 1
   */
  priority?: number;
  /**
   * @remarks
   * (Reserved field. Not currently supported.) The execution instruction (prompt) passed to the digital employee when the task is triggered. The prompt can be up to 65,536 characters in length.
   * 
   * @example
   * Check the error logs and latency metrics of core services over the past 24 hours and output an inspection summary
   */
  prompt?: string;
  /**
   * @remarks
   * (Reserved field. Not currently supported.) The iCalendar RRULE recurrence rule expression that complies with RFC 5545. The expression can be up to 1,024 characters in length.
   * 
   * @example
   * FREQ=WEEKLY;BYDAY=MO,WE,FR;BYHOUR=9;BYMINUTE=0
   */
  rrule?: string;
  /**
   * @remarks
   * (Reserved field. Not currently supported.) Specifies whether to trigger an execution immediately after creation or enablement. Do not use this field.
   */
  runImmediately?: boolean;
  /**
   * @remarks
   * (Reserved field. Not currently supported.) The scheduling time zone. The format is ±HHMM. Default value: +0800.
   * 
   * @example
   * +0800
   */
  timeZone?: string;
  /**
   * @remarks
   * (Reserved field. Not currently supported.) The timeout period for a single task execution in seconds. Valid values: 60 to 7200. Default value: 3600.
   * 
   * @example
   * 3600
   */
  timeoutSeconds?: number;
  /**
   * @remarks
   * (Reserved field. Not currently supported.) The custom variable key-value pairs passed to the blueprint task. The variables are specified as a JSON object where values are strings.
   * 
   * @example
   * {"workspace":"default-workspace","env":"prod"}
   */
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
   * @remarks
   * The concurrent execution policy. Valid values:
   * - skip: Skips the current trigger if the previous task is not completed.
   * - queue: Queues the task for execution.
   * Default value: skip.
   * 
   * @example
   * skip
   */
  concurrencyPolicy?: string;
  /**
   * @remarks
   * The standard cron expression. The minimum trigger interval is 5 minutes. The expression can be up to 256 characters in length.
   * 
   * @example
   * 0 9 * * *
   */
  cronExpression?: string;
  /**
   * @remarks
   * The trigger delay time in seconds. Valid values: 0 to 86400. Default value: 0.
   * 
   * @example
   * 0
   */
  delay?: number;
  /**
   * @remarks
   * The description of the blueprint. The description can be up to 512 characters in length.
   * 
   * @example
   * Periodically checks the health status of core services daily and outputs an inspection report
   */
  description?: string;
  /**
   * @remarks
   * The display name of the blueprint. The name can be up to 255 characters in length.
   * 
   * @example
   * Daily health inspection
   */
  displayName?: string;
  /**
   * @remarks
   * The unique identifier of the blueprint. The identifier must be unique within the current mission and can be 1 to 64 characters in length.
   * 
   * @example
   * cron-daily-check
   */
  id?: string;
  /**
   * @remarks
   * The task scheduling priority. Valid values: 1 to 10. A larger value indicates a higher priority. Default value: 1.
   * 
   * @example
   * 1
   */
  priority?: number;
  /**
   * @remarks
   * The execution instruction (prompt) passed to the digital employee when the task is triggered. The prompt can be up to 65,536 characters in length.
   * 
   * @example
   * Check the error logs and latency metrics of core services over the past 24 hours and output an inspection summary
   */
  prompt?: string;
  /**
   * @remarks
   * Reserved field. Not currently supported. Specifies whether to trigger an execution immediately after creation or enablement. Do not use this field.
   */
  runImmediately?: boolean;
  /**
   * @remarks
   * The scheduling time zone. The format is ±HHMM. Default value: +0800.
   * 
   * @example
   * +0800
   */
  timeZone?: string;
  /**
   * @remarks
   * The timeout period for a single task execution in seconds. Valid values: 60 to 7200. Default value: 3600.
   * 
   * @example
   * 3600
   */
  timeoutSeconds?: number;
  /**
   * @remarks
   * The custom variable key-value pairs passed to the blueprint task. The variables are specified as a JSON object where values are strings.
   * 
   * @example
   * {"workspace":"default-workspace","env":"prod"}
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
   * @remarks
   * The concurrent control policy for event triggers. Valid values:
   * - skip: If set to skip, the current trigger is skipped when the number of tasks that execute concurrently reaches maxConcurrency.
   * - queue: If set to queue, tasks are not currently queued and are processed as direct triggers.
   * Default value: skip.
   * 
   * @example
   * skip
   */
  concurrencyPolicy?: string;
  /**
   * @remarks
   * The event aggregation debounce time window in seconds. Valid values: 60 to 3600. Default value: 300.
   * 
   * @example
   * 300
   */
  debounceSeconds?: number;
  /**
   * @remarks
   * The description of the blueprint. The description can be up to 512 characters in length.
   * 
   * @example
   * Periodically checks the health status of core services daily and outputs an inspection report
   */
  description?: string;
  /**
   * @remarks
   * The display name of the blueprint. The name can be up to 255 characters in length.
   * 
   * @example
   * Daily health inspection
   */
  displayName?: string;
  /**
   * @remarks
   * The unique identifier of the blueprint. The identifier must be unique within the current mission and can be 1 to 64 characters in length.
   * 
   * @example
   * event-daily-check
   */
  id?: string;
  /**
   * @remarks
   * The name of the Simple Log Service (SLS) Logstore to which the event source belongs. This field must be specified together with project.
   * 
   * @example
   * service-error-logstore
   */
  logstore?: string;
  /**
   * @remarks
   * The maximum number of concurrent event-triggered tasks. Valid values: 1 to 100. Default value: 1.
   * 
   * @example
   * 1
   */
  maxConcurrency?: number;
  /**
   * @remarks
   * The task scheduling priority. Valid values: 1 to 10. A larger value indicates a higher priority. Default value: 1.
   * 
   * @example
   * 1
   */
  priority?: number;
  /**
   * @remarks
   * The name of the Simple Log Service (SLS) project to which the event source belongs. This field must be specified together with logstore.
   * 
   * @example
   * ops-log-project
   */
  project?: string;
  /**
   * @remarks
   * The execution instruction (prompt) passed to the digital employee when the task is triggered. The prompt can be up to 65,536 characters in length.
   * 
   * @example
   * Check the error logs and latency metrics of core services over the past 24 hours and output an inspection summary
   */
  prompt?: string;
  /**
   * @remarks
   * The Search Processing Language (SPL) statement for event filtering. The statement must start with an asterisk (*) and use pipe filtering (for example, * | where level = \"ERROR\"). If left empty, all events are forwarded.
   * 
   * @example
   * * | where level = \"ERROR\"
   */
  spl?: string;
  /**
   * @remarks
   * The task timeout period in seconds. Valid values: 60 to 7200. Default value: 3600. Automatic event triggers currently do not cancel tasks based on this timeout value. This value is only used to check the time window for incomplete tasks when manually triggered through RunMissionTask.
   * 
   * @example
   * 3600
   */
  timeoutSeconds?: number;
  /**
   * @remarks
   * The custom variable key-value pairs passed to the blueprint task. The variables are specified as a JSON object where values are strings.
   * 
   * @example
   * {"workspace":"default-workspace","env":"prod"}
   */
  variables?: { [key: string]: any };
  /**
   * @remarks
   * The name of the observability workspace to which the monitored events belong. Specify either this field or project/logstore, or use them in combination.
   * 
   * @example
   * default-workspace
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
  /**
   * @remarks
   * Reserved field. Not currently supported. The list of calendar-based scheduled blueprints. Do not use this field.
   */
  calendar?: UpdateMissionRequestBlueprintCalendar[];
  /**
   * @remarks
   * The list of cron timed scheduling blueprints.
   */
  cron?: UpdateMissionRequestBlueprintCron[];
  /**
   * @remarks
   * The list of event-triggered blueprints based on log or workspace events.
   */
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
   * @remarks
   * Reserved field. Not currently supported. The maximum credit quota for the mission. Currently, this value is only saved and displayed, and does not trigger quota interception. Do not rely on this field.
   * 
   * @example
   * 100
   */
  credits?: number;
  /**
   * @remarks
   * The user-defined extended configuration key-value pairs. The configuration is specified as a JSON object where values must be strings. The platform only persistently saves and displays the configuration without parsing the specific content.
   * 
   * @example
   * {"reportLanguage":"zh-CN"}
   */
  customConfig?: { [key: string]: any };
  /**
   * @remarks
   * Specifies whether to enable a login-free sharing link for task report artifacts.
   */
  enableShareToken?: boolean;
  /**
   * @remarks
   * The JSON string for model configuration. Supports specifying provider and modelId (which must be provided in pairs), as well as inference parameters such as temperature, maxTokens, contextWindow, enableThinking, thinkingBudget, preserveThinking, and reasoningEffort.
   * 
   * @example
   * {"provider":"qwen","modelId":"qwen3-max","temperature":0.3}
   */
  modelConfig?: string;
  /**
   * @remarks
   * The execution plan description of the mission in Markdown text. This field is optional. If configured, it is used to guide task execution. If not empty, the length must be 256 to 40,960 bytes.
   * 
   * @example
   * # Daily inspection plan
   * 
   * 1. Check the error rate and latency changes of core services in the target workspace over the past 24 hours.
   * 2. Summarize anomaly alerting and locate the root cause, generate an inspection report, and send it to the notification channel.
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
  /**
   * @remarks
   * Reserved field. This field is not currently supported. The voice notification channel is currently disabled. Do not use this field.
   */
  call?: string[];
  /**
   * @remarks
   * The notification recipient mapping grouped by IM platform identifier (lowercase; supported values: dingtalk, feishu, lark, wecom, slack, and msteams).
   */
  connector?: { [key: string]: MissionConnectorTarget[] };
  /**
   * @remarks
   * Reserved field. This field is not currently supported. The contact group notification channel is not currently active. Do not use this field.
   */
  contactGroup?: string[];
  /**
   * @remarks
   * The list of CloudMonitor DingTalk chatbot IDs.
   */
  dingtalk?: string[];
  /**
   * @remarks
   * The list of CloudMonitor contact IDs (the contacts must have email addresses configured).
   */
  email?: string[];
  /**
   * @remarks
   * The list of CloudMonitor Lark bot IDs.
   */
  feishu?: string[];
  /**
   * @remarks
   * The list of CloudMonitor Slack bot IDs.
   */
  slack?: string[];
  /**
   * @remarks
   * The list of CloudMonitor contact IDs (the contacts must have phone numbers configured).
   */
  sms?: string[];
  /**
   * @remarks
   * The list of CloudMonitor custom alert webhook IDs.
   */
  webhook?: string[];
  /**
   * @remarks
   * The list of CloudMonitor WeCom bot IDs.
   */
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
   * The human-in-the-loop (HIL) interactive card recipient mapping grouped by IM platform identifier (lowercase; supported values: dingtalk, feishu, lark, wecom, slack, and msteams).
   */
  hilChannels?: { [key: string]: MissionConnectorTarget[] };
  /**
   * @remarks
   * The ID of the region associated with the notification policy. This parameter must be specified together with the workspace parameter.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The name of the observability workspace associated with the notification policy. This parameter must be specified together with the region parameter.
   * 
   * @example
   * default-workspace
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
  /**
   * @remarks
   * The scheduling blueprint configuration of the mission. Currently, cron (scheduled) and event (event-triggered) types are supported. The calendar type is not supported. A single mission can have up to 10 blueprints. When updating, the type of an existing blueprint cannot be changed. For the event type, the workspace, project, and logstore fields cannot be modified.
   */
  blueprint?: UpdateMissionRequestBlueprint;
  /**
   * @remarks
   * The runtime configuration of the mission. Subfields that are not provided retain their original values.
   */
  configuration?: UpdateMissionRequestConfiguration;
  /**
   * @remarks
   * The description of the mission. The description can be up to 512 characters in length.
   * 
   * @example
   * Automatically checks the health status of core services daily and summarizes alerts
   */
  description?: string;
  /**
   * @remarks
   * The name of the associated digital employee. You must pass the original digital employee name when calling this operation. This field cannot be modified through the update operation.
   * 
   * This parameter is required.
   * 
   * @example
   * ops-bot
   */
  digitalEmployeeName?: string;
  /**
   * @remarks
   * The display name of the mission. The name can be up to 255 characters in length.
   * 
   * @example
   * Daily inspection task
   */
  displayName?: string;
  /**
   * @remarks
   * Specifies the overall enablement status of the mission. Setting this parameter to true or false synchronously starts or stops the subordinate blueprints. If this parameter is not specified, the original status is retained.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The mission notification configuration, including a list of CloudMonitor notification recipient IDs (the total number of recipients, excluding connectors, must not exceed 10) and IM connector receiving targets.
   */
  notification?: UpdateMissionRequestNotification;
  /**
   * @remarks
   * The mission notification policy configuration, which includes the event routing region, workspace, and human-in-the-loop (HIL) notification channels.
   */
  notificationPolicy?: UpdateMissionRequestNotificationPolicy;
  /**
   * @remarks
   * The mission-level custom variable key-value pairs (JSON object, where values are strings). These variables cannot be modified after creation. If this field is passed during an update, it is ignored and the original values are retained.
   * 
   * @example
   * {"workspace":"default-workspace","region":"cn-hangzhou"}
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

