// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { MissionConnectorTarget } from "./MissionConnectorTarget";


export class GetMissionResponseBodyBlueprintCalendar extends $dara.Model {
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
   * (Reserved field. Not currently supported.) The description of the blueprint. The length cannot exceed 512 characters.
   * 
   * @example
   * Periodically checks the health status of core services daily and outputs an inspection report
   */
  description?: string;
  /**
   * @remarks
   * (Reserved field. Not currently supported.) The display name of the blueprint. The length cannot exceed 255 characters.
   * 
   * @example
   * Daily health inspection
   */
  displayName?: string;
  /**
   * @remarks
   * (Reserved field. Not currently supported.) Specifies whether the blueprint is enabled.
   */
  enabled?: boolean;
  /**
   * @remarks
   * (Reserved field. Not currently supported.) The unique identifier of the blueprint. It must be unique within the current mission and be 1 to 64 characters in length.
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
   * (Reserved field. Not currently supported.) The execution instruction (prompt) passed to the digital employee when the task is triggered. The length cannot exceed 65,536 characters.
   * 
   * @example
   * Check the error logs and latency metrics of core services over the past 24 hours, and output an inspection summary
   */
  prompt?: string;
  /**
   * @remarks
   * (Reserved field. Not currently supported.) The iCalendar RRULE recurrence rule expression that complies with RFC 5545. The length cannot exceed 1,024 characters.
   * 
   * @example
   * FREQ=WEEKLY;BYDAY=MO,WE,FR;BYHOUR=9;BYMINUTE=0
   */
  rrule?: string;
  /**
   * @remarks
   * (Reserved field. Not currently supported.) Specifies whether to trigger execution immediately after creation or enabling. Do not use this field.
   */
  runImmediately?: boolean;
  /**
   * @remarks
   * (Reserved field. Not currently supported.) The scheduling time zone in the ±HHMM format. Default value: +0800.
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
   * (Reserved field. Not currently supported.) The custom variable key-value pairs passed to the blueprint task. The value is a JSON object where values are strings.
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
      enabled: 'enabled',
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
      enabled: 'boolean',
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

export class GetMissionResponseBodyBlueprintCron extends $dara.Model {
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
   * The standard cron expression. The minimum trigger interval is 5 minutes, and the length cannot exceed 256 characters.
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
   * The description of the blueprint. The length cannot exceed 512 characters.
   * 
   * @example
   * Periodically checks the health status of core services daily and outputs an inspection report
   */
  description?: string;
  /**
   * @remarks
   * The display name of the blueprint. The length cannot exceed 255 characters.
   * 
   * @example
   * Daily health inspection
   */
  displayName?: string;
  /**
   * @remarks
   * Specifies whether the blueprint is enabled.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The unique identifier of the blueprint. It must be unique within the current mission and be 1 to 64 characters in length.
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
   * The execution instruction (prompt) passed to the digital employee when the task is triggered. The length cannot exceed 65,536 characters.
   * 
   * @example
   * Check the error logs and latency metrics of core services over the past 24 hours, and output an inspection summary
   */
  prompt?: string;
  /**
   * @remarks
   * Reserved field. Not currently supported. Specifies whether to trigger execution immediately after creation or enabling. Do not use this field.
   */
  runImmediately?: boolean;
  /**
   * @remarks
   * The scheduling time zone in the ±HHMM format. Default value: +0800.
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
   * The custom variable key-value pairs passed to the blueprint task. The value is a JSON object where values are strings.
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
      enabled: 'enabled',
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
      enabled: 'boolean',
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

export class GetMissionResponseBodyBlueprintEvent extends $dara.Model {
  /**
   * @remarks
   * The concurrent execution control policy for event triggers. Settings:
   * - skip: skips the current trigger if the number of nodes in concurrent execution reaches maxConcurrency.
   * - queue: does not queue the node currently and will execute as a direct trigger.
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
   * The description of the blueprint. The length cannot exceed 512 characters.
   * 
   * @example
   * Periodically checks the health status of core services daily and outputs an inspection report
   */
  description?: string;
  /**
   * @remarks
   * The display name of the blueprint. The length cannot exceed 255 characters.
   * 
   * @example
   * Daily health inspection
   */
  displayName?: string;
  /**
   * @remarks
   * Specifies whether the blueprint is enabled.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The unique identifier of the blueprint. It must be unique within the current mission and be 1 to 64 characters in length.
   * 
   * @example
   * event-daily-check
   */
  id?: string;
  /**
   * @remarks
   * The name of the Simple Log Service (SLS) Logstore to which the event source belongs. This parameter must be specified together with project.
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
   * The name of the Simple Log Service (SLS) project to which the event source belongs. This parameter must be specified together with logstore.
   * 
   * @example
   * ops-log-project
   */
  project?: string;
  /**
   * @remarks
   * The execution instruction (prompt) passed to the digital employee when the task is triggered. The length cannot exceed 65,536 characters.
   * 
   * @example
   * Check the error logs and latency metrics of core services over the past 24 hours, and output an inspection summary
   */
  prompt?: string;
  /**
   * @remarks
   * The SPL statement for event filtering. It must start with an asterisk (*) and use pipe filtering (for example, * | where level = \"ERROR\"). If this parameter is left empty, all events are forwarded.
   * 
   * @example
   * * | where level = \"ERROR\"
   */
  spl?: string;
  /**
   * @remarks
   * The task timeout period in seconds. Valid values: 60 to 7200. Default value: 3600. Automatic event triggers do not currently enforce timeout cancellation based on this value. It is only used to check the time window for incomplete tasks when manually triggered through RunMissionTask.
   * 
   * @example
   * 3600
   */
  timeoutSeconds?: number;
  /**
   * @remarks
   * The custom variable key-value pairs passed to the blueprint task. The value is a JSON object where values are strings.
   * 
   * @example
   * {"workspace":"default-workspace","env":"prod"}
   */
  variables?: { [key: string]: any };
  /**
   * @remarks
   * The name of the observable workspace to which the listened events belong. You can specify this parameter alone or in combination with project or logstore.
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
      enabled: 'enabled',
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
      enabled: 'boolean',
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

export class GetMissionResponseBodyBlueprint extends $dara.Model {
  /**
   * @remarks
   * Reserved field. Not currently supported. The list of calendar-based scheduled blueprints. Do not use this field.
   */
  calendar?: GetMissionResponseBodyBlueprintCalendar[];
  /**
   * @remarks
   * The list of cron timed scheduling blueprints.
   */
  cron?: GetMissionResponseBodyBlueprintCron[];
  /**
   * @remarks
   * The list of event-triggered blueprints based on log or workspace events.
   */
  event?: GetMissionResponseBodyBlueprintEvent[];
  static names(): { [key: string]: string } {
    return {
      calendar: 'calendar',
      cron: 'cron',
      event: 'event',
    };
  }

  static types(): { [key: string]: any } {
    return {
      calendar: { 'type': 'array', 'itemType': GetMissionResponseBodyBlueprintCalendar },
      cron: { 'type': 'array', 'itemType': GetMissionResponseBodyBlueprintCron },
      event: { 'type': 'array', 'itemType': GetMissionResponseBodyBlueprintEvent },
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

export class GetMissionResponseBodyConfiguration extends $dara.Model {
  /**
   * @remarks
   * Reserved field. Not currently supported. The maximum credit quota for the mission. Currently, this value is only saved and echoed back, and does not trigger quota interception. Do not rely on this field.
   * 
   * @example
   * 100
   */
  credits?: number;
  /**
   * @remarks
   * The user-defined extended configuration key-value pairs. The value is a JSON object where values only support strings. The platform only persistently saves and echoes back the configuration without parsing the specific content.
   * 
   * @example
   * {"reportLanguage":"zh-CN"}
   */
  customConfig?: { [key: string]: any };
  /**
   * @remarks
   * Specifies whether to enable login-free share links for task report artifacts.
   */
  enableShareToken?: boolean;
  /**
   * @remarks
   * The JSON string for model configuration. It supports specifying provider and modelId (which must be provided in pairs), as well as inference parameters such as temperature, maxTokens, contextWindow, enableThinking, thinkingBudget, preserveThinking, and reasoningEffort.
   * 
   * @example
   * {"provider":"qwen","modelId":"qwen3-max","temperature":0.3}
   */
  modelConfig?: string;
  /**
   * @remarks
   * The execution plan description of the mission in Markdown text. This parameter is optional and is used to guide task execution after configuration. If it is not empty, the length must be 256 to 40,960 bytes.
   * 
   * @example
   * # Daily inspection plan
   * 
   * 1. Check the error rate and latency changes of core services in the target workspace over the past 24 hours.
   * 2. Summarize anomaly alerts, locate the root cause, generate an inspection report, and send it to the notification channel.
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

export class GetMissionResponseBodyNotification extends $dara.Model {
  /**
   * @remarks
   * Reserved field. This field is not currently supported. The voice call notification channel is disabled. Do not use this field.
   */
  call?: string[];
  /**
   * @remarks
   * The notification receiving target mapping grouped by IM platform identifier. The identifier is in lowercase and supports dingtalk, feishu, lark, wecom, slack, and msteams.
   */
  connector?: { [key: string]: MissionConnectorTarget[] };
  /**
   * @remarks
   * Reserved field. This field is not currently supported. The contact group notification channel is not active. Do not use this field.
   */
  contactGroup?: string[];
  /**
   * @remarks
   * The list of CloudMonitor DingTalk chatbot IDs.
   */
  dingtalk?: string[];
  /**
   * @remarks
   * The list of CloudMonitor contact IDs. Each contact must have an email address configured.
   */
  email?: string[];
  /**
   * @remarks
   * The list of CloudMonitor Lark chatbot IDs.
   */
  feishu?: string[];
  /**
   * @remarks
   * The list of CloudMonitor Slack chatbot IDs.
   */
  slack?: string[];
  /**
   * @remarks
   * The list of CloudMonitor contact IDs. Each contact must have a phone number configured.
   */
  sms?: string[];
  /**
   * @remarks
   * The list of CloudMonitor custom alert webhook IDs.
   */
  webhook?: string[];
  /**
   * @remarks
   * The list of CloudMonitor WeCom chatbot IDs.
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

export class GetMissionResponseBodyNotificationPolicy extends $dara.Model {
  /**
   * @remarks
   * The mapping of human-in-the-loop (HIL) interactive card recipients grouped by IM platform identifier. The identifiers are in lowercase and support dingtalk, feishu, lark, wecom, slack, and msteams.
   */
  hilChannels?: { [key: string]: MissionConnectorTarget[] };
  /**
   * @remarks
   * The ID of the region associated with the notification policy. You must specify this parameter together with workspace.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The name of the observability workspace associated with the notification policy. You must specify this parameter together with region.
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

export class GetMissionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The blueprint scheduling configuration of the mission. Currently, cron (scheduled) and event (event-triggered) types are supported. The calendar type is not supported. The total number of blueprints under a single mission cannot exceed 10.
   */
  blueprint?: GetMissionResponseBodyBlueprint;
  /**
   * @remarks
   * The runtime configuration of the mission.
   */
  configuration?: GetMissionResponseBodyConfiguration;
  /**
   * @remarks
   * The creation time of the mission in ISO 8601 UTC format (YYYY-MM-DDTHH:mm:ssZ).
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2026-06-01T08:00:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The description of the mission.
   * 
   * @example
   * Automatically checks the health status of core services daily and summarizes alerts
   */
  description?: string;
  /**
   * @remarks
   * The name of the associated digital employee.
   * 
   * @example
   * ops-bot
   */
  digitalEmployeeName?: string;
  /**
   * @remarks
   * The display name of the mission.
   * 
   * @example
   * Daily inspection task
   */
  displayName?: string;
  /**
   * @remarks
   * Indicates whether the mission is enabled.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The name of the mission. The name can contain lowercase letters, digits, hyphens (-), and underscores (_). It must start with a lowercase letter or a digit and cannot exceed 64 characters in length.
   * 
   * @example
   * daily-ops-mission
   */
  name?: string;
  /**
   * @remarks
   * The task notification configuration of the mission, including the list of CloudMonitor notification recipient IDs (the total number of recipients excluding connectors cannot exceed 10) and the IM connector receiving targets.
   */
  notification?: GetMissionResponseBodyNotification;
  /**
   * @remarks
   * The notification policy configuration for the mission, including the event routing region, workspace, and human-in-the-loop (HIL) notification channels.
   */
  notificationPolicy?: GetMissionResponseBodyNotificationPolicy;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0E5B3C2A-1D4F-4A6B-8C9D-7E1F2A3B4C5D
   */
  requestId?: string;
  /**
   * @remarks
   * The last update time of the mission in ISO 8601 UTC format (YYYY-MM-DDTHH:mm:ssZ).
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2026-06-01T08:00:00Z
   */
  updateTime?: string;
  /**
   * @remarks
   * The custom variable key-value pairs at the mission level. This is a JSON object where the values are strings.
   * 
   * @example
   * {"workspace":"default-workspace","region":"cn-hangzhou"}
   */
  variables?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      blueprint: 'blueprint',
      configuration: 'configuration',
      createTime: 'createTime',
      description: 'description',
      digitalEmployeeName: 'digitalEmployeeName',
      displayName: 'displayName',
      enabled: 'enabled',
      name: 'name',
      notification: 'notification',
      notificationPolicy: 'notificationPolicy',
      requestId: 'requestId',
      updateTime: 'updateTime',
      variables: 'variables',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blueprint: GetMissionResponseBodyBlueprint,
      configuration: GetMissionResponseBodyConfiguration,
      createTime: 'string',
      description: 'string',
      digitalEmployeeName: 'string',
      displayName: 'string',
      enabled: 'boolean',
      name: 'string',
      notification: GetMissionResponseBodyNotification,
      notificationPolicy: GetMissionResponseBodyNotificationPolicy,
      requestId: 'string',
      updateTime: 'string',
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

