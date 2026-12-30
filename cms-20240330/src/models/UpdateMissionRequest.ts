// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { MissionConnectorTarget } from "./MissionConnectorTarget";


export class UpdateMissionRequestBlueprintCalendar extends $dara.Model {
  /**
   * @remarks
   * Reserved. The concurrent execution policy of the calendar-triggered blueprint.
   * 
   * @example
   * skip
   */
  concurrencyPolicy?: string;
  /**
   * @remarks
   * Reserved. The trigger delay for the calendar schedule, in seconds.
   * 
   * @example
   * 60
   */
  delay?: number;
  /**
   * @remarks
   * Reserved. The description of the calendar-triggered blueprint.
   * 
   * @example
   * Summarize the error rate of core services every day
   */
  description?: string;
  /**
   * @remarks
   * Reserved. The display name of the calendar-triggered blueprint.
   * 
   * @example
   * Calendar inspection
   */
  displayName?: string;
  /**
   * @remarks
   * Reserved. The unique identifier of the calendar-triggered blueprint in the mission.
   * 
   * @example
   * calendar-daily-check
   */
  id?: string;
  /**
   * @remarks
   * Reserved. The scheduling priority of the calendar-triggered blueprint.
   * 
   * @example
   * 2
   */
  priority?: number;
  /**
   * @remarks
   * Reserved. The execution instruction passed to the digital employee when the calendar trigger fires.
   * 
   * @example
   * Check the error logs of core services and summarize exceptions
   */
  prompt?: string;
  /**
   * @remarks
   * Reserved. The iCalendar recurrence rule expression for the calendar trigger.
   * 
   * @example
   * FREQ=DAILY
   */
  rrule?: string;
  /**
   * @remarks
   * Reserved. The switch for immediate triggering of the calendar schedule.
   */
  runImmediately?: boolean;
  /**
   * @remarks
   * Reserved. The time zone offset for the calendar schedule, in the `±HHMM` format.
   * 
   * @example
   * +0800
   */
  timeZone?: string;
  /**
   * @remarks
   * Reserved. The execution timeout setting for a single calendar schedule, in seconds.
   * 
   * @example
   * 600
   */
  timeoutSeconds?: number;
  /**
   * @remarks
   * Reserved. The custom variables passed to the calendar blueprint. Use a JSON object to represent the variables, where the values are strings.
   * 
   * @example
   * {"reportFormat":"summary"}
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
   * The concurrent execution policy when cron triggers overlap. `skip` indicates skipping the current trigger, and `queue` indicates queuing.
   * 
   * @example
   * queue
   */
  concurrencyPolicy?: string;
  /**
   * @remarks
   * The cron expression used to specify the trigger time of the blueprint.
   * 
   * @example
   * 0 * * * *
   */
  cronExpression?: string;
  /**
   * @remarks
   * The trigger delay for the cron schedule, in seconds.
   * 
   * @example
   * 1
   */
  delay?: number;
  /**
   * @remarks
   * The description of the cron-based blueprint.
   * 
   * @example
   * Summarize the error logs of core services every hour
   */
  description?: string;
  /**
   * @remarks
   * The display name of the cron-based blueprint.
   * 
   * @example
   * Hourly service inspection
   */
  displayName?: string;
  /**
   * @remarks
   * The identifier of the cron-based blueprint. The blueprint identifier must be unique within the same mission.
   * 
   * @example
   * cron-hourly-check
   */
  id?: string;
  /**
   * @remarks
   * The scheduling priority of the cron-triggered task.
   * 
   * @example
   * 2
   */
  priority?: number;
  /**
   * @remarks
   * The execution instruction passed to the digital employee when the cron trigger fires.
   * 
   * @example
   * Summarize the service error logs from the last hour and output an exception summary
   */
  prompt?: string;
  /**
   * @remarks
   * The reserved switch for immediate triggering. Omit this field in the current call.
   */
  runImmediately?: boolean;
  /**
   * @remarks
   * The time zone offset used for the cron expression, in the `±HHMM` format.
   * 
   * @example
   * +0800
   */
  timeZone?: string;
  /**
   * @remarks
   * The execution timeout duration for a single cron task, in seconds. Valid values: 60 to 7200.
   * 
   * @example
   * 60
   */
  timeoutSeconds?: number;
  /**
   * @remarks
   * The custom variables passed to the cron task. Use a JSON object to represent the variables, where the values are strings.
   * 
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
   * @remarks
   * The concurrency policy for event triggers. `skip` skips the current trigger when the concurrency limit is reached. `queue` directly attempts to trigger in the current implementation.
   * 
   * @example
   * skip
   */
  concurrencyPolicy?: string;
  /**
   * @remarks
   * The aggregation debounce window for events, in seconds. Events within the window are aggregated before triggering a task.
   * 
   * @example
   * 60
   */
  debounceSeconds?: number;
  /**
   * @remarks
   * The description of the event-triggered blueprint.
   * 
   * @example
   * Generate an analysis summary when an error event occurs in core services
   */
  description?: string;
  /**
   * @remarks
   * The display name of the event-triggered blueprint.
   * 
   * @example
   * Service error event analysis
   */
  displayName?: string;
  /**
   * @remarks
   * The identifier of the event-triggered blueprint. The blueprint identifier must be unique within the same mission.
   * 
   * @example
   * event-error-check
   */
  id?: string;
  /**
   * @remarks
   * The name of the SLS Logstore for the custom event source, provided in pairs with `project`. The original Logstore is retained when updating an existing event blueprint.
   * 
   * @example
   * test-logstore
   */
  logstore?: string;
  /**
   * @remarks
   * The maximum number of concurrent tasks allowed for the event blueprint under the `skip` policy. New triggers are skipped when this concurrency limit is reached.
   * 
   * @example
   * 10
   */
  maxConcurrency?: number;
  /**
   * @remarks
   * The scheduling priority of the event-triggered task.
   * 
   * @example
   * 3
   */
  priority?: number;
  /**
   * @remarks
   * The name of the Simple Log Service (SLS) project for the custom event source, provided in pairs with `logstore`. The original project is retained when updating an existing event blueprint.
   * 
   * @example
   * test-project
   */
  project?: string;
  /**
   * @remarks
   * The execution instruction passed to the digital employee when the event trigger fires.
   * 
   * @example
   * Analyze the matched error events, and summarize the impact scope and recommended handling steps
   */
  prompt?: string;
  /**
   * @remarks
   * The Search Processing Language (SPL) filter statement for the event source, executed before triggering the digital employee. Use `*` as the input, followed by pipeline filter conditions. If left empty, all events are forwarded.
   * 
   * @example
   * * | where stage = \"ResponseStarted\"
   */
  spl?: string;
  /**
   * @remarks
   * The timeout setting for the event blueprint, in seconds. Valid values: 60 to 7200. It is used to check unfinished tasks during manual triggering.
   * 
   * @example
   * 600
   */
  timeoutSeconds?: number;
  /**
   * @remarks
   * The custom variables passed to the event task. Use a JSON object to represent the variables, where the values are strings.
   * 
   * @example
   * {"region":"cn-hangzhou"}
   */
  variables?: { [key: string]: any };
  /**
   * @remarks
   * The name of the CloudMonitor workspace where the default event source is located. This can be omitted when using a custom `project` and `logstore`. The original workspace is retained when updating an existing default event source.
   * 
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
  /**
   * @remarks
   * The reserved list of calendar scheduling blueprints. Passing a non-empty list returns `400 NotSupported`. Omit this field when updating through this operation.
   */
  calendar?: UpdateMissionRequestBlueprintCalendar[];
  /**
   * @remarks
   * The list of blueprints executed on a schedule based on cron expressions. Each blueprint configures the execution content and scheduling parameters for the scheduled trigger.
   */
  cron?: UpdateMissionRequestBlueprintCron[];
  /**
   * @remarks
   * The list of blueprints triggered by logs or workspace events. Each blueprint can specify the event source, filter conditions, and execution content.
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
   * The reserved credit limit for the mission. Currently, this configuration is only saved and echoed back.
   * 
   * @example
   * 99
   */
  credits?: number;
  /**
   * @remarks
   * The custom configuration of the mission. Use a JSON object to represent the configuration, where the values are strings. The service saves and returns the submitted configuration content.
   * 
   * @example
   * {"reportLanguage":"zh-CN"}
   */
  customConfig?: { [key: string]: any };
  /**
   * @remarks
   * Specifies whether to enable the login-free sharing link for task report artifacts. Set to `true` to enable, or `false` to disable.
   */
  enableShareToken?: boolean;
  /**
   * @remarks
   * The model configuration, passed as a serialized JSON object string. When setting the model, both `provider` and `modelId` must be provided. You can also set only supported inference parameters such as `temperature`.
   * 
   * @example
   * {"temperature":0.3}
   */
  modelConfig?: string;
  /**
   * @remarks
   * The Markdown plan that guides the execution of the mission. When not empty, the length must be 256 to 40,960 bytes.
   * 
   * @example
   * # Hourly service inspection
   * 1. Check the error rate, request volume, and response latency of core services in the current workspace every hour. Compare the results with the previous hour, and record the service names with significant changes and the time of occurrence.
   * 2. View the error logs during the abnormal period, and summarize the error types and counts by service. Compare with the alerts during the same period, explain which alerts correspond to the exceptions in the logs, and highlight phenomena that require further verification.
   * 3. Output the inspection report for this session, specifying the observation time range, main findings, and follow-up items. Send the report to the notification recipients bound to the node. If the core metrics remain stable, record the inspection scope and check time in the report.
   * 4. Specify the data source and observation time window in the report, and attach log search conditions for easy review. Sort by impact scope, prioritizing exceptions that require confirmation by on-duty personnel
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
   * The reserved list of Notification Recipient IDs for voice call notifications. Omit this channel when you invoke the operation.
   */
  call?: string[];
  /**
   * @remarks
   * The IM connector notification targets.
   * 
   * @example
   * {"slack":[{"id":"C0DEMO12345","targetType":"group","displayName":"Inspection Notification Group"}]}
   */
  connector?: { [key: string]: MissionConnectorTarget[] };
  /**
   * @remarks
   * The reserved list of Notification Recipient IDs for alert contact group notifications. Omit this channel when you invoke the operation.
   */
  contactGroup?: string[];
  /**
   * @remarks
   * The list of object IDs for CloudMonitor DingTalk chatbots.
   */
  dingtalk?: string[];
  /**
   * @remarks
   * The list of CloudMonitor contact IDs for email notifications. You must configure a valid email address for the contacts.
   */
  email?: string[];
  /**
   * @remarks
   * The list of object IDs for CloudMonitor Lark chatbots.
   */
  feishu?: string[];
  /**
   * @remarks
   * The list of object IDs for CloudMonitor Slack chatbots.
   */
  slack?: string[];
  /**
   * @remarks
   * The list of CloudMonitor contact IDs for text message notifications. You must configure a valid mobile phone number for the contacts.
   */
  sms?: string[];
  /**
   * @remarks
   * The list of object IDs for CloudMonitor custom alert webhooks.
   */
  webhook?: string[];
  /**
   * @remarks
   * The list of object IDs for CloudMonitor WeCom chatbots.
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
   * The HIL IM notification channels.
   * 
   * @example
   * {"slack":[{"id":"C0DEMO12345","targetType":"group","displayName":"Inspection Notification Group"}]}
   */
  hilChannels?: { [key: string]: MissionConnectorTarget[] };
  /**
   * @remarks
   * The region ID associated with the notification policy. Provide this parameter in pairs with `workspace`.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The name of the CloudMonitor workspace associated with the notification policy. Provide this parameter in pairs with `region`.
   * 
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
  /**
   * @remarks
   * The execution blueprint for long-running tasks. You can configure cron-based scheduled triggers and event triggers. When this parameter is specified, the blueprints are updated based on the submitted list, and existing blueprints retain their original trigger types.
   */
  blueprint?: UpdateMissionRequestBlueprint;
  /**
   * @remarks
   * The runtime configuration of the mission, including the execution plan, model configuration, and custom configuration. Omitted configuration sub-fields retain their original values.
   */
  configuration?: UpdateMissionRequestConfiguration;
  /**
   * @remarks
   * The description of the mission, which can summarize the mission objectives and inspection content.
   * 
   * @example
   * Check the error rate and response latency of core services every hour, and summarize exceptions
   */
  description?: string;
  /**
   * @remarks
   * The name of the digital employee currently bound to the mission. Enter the original bound name to retain the binding during the update.
   * 
   * This parameter is required.
   * 
   * @example
   * test-employee
   */
  digitalEmployeeName?: string;
  /**
   * @remarks
   * The display name of the mission.
   * 
   * @example
   * Hourly service inspection
   */
  displayName?: string;
  /**
   * @remarks
   * The enabled status of the long-term task. Set to `true` to enable or `false` to disable. The settings are synchronized to the subordinate blueprints. If omitted, the existing enabled status is retained.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The notification settings for long-term nodes. You can specify CloudMonitor Notification Recipient IDs and the accept targets of instant messaging connectors.
   */
  notification?: UpdateMissionRequestNotification;
  /**
   * @remarks
   * The notification policy for long-term nodes, including the routing region, workspace, and instant messaging notification channels for human-in-the-loop (HIL) interventions.
   */
  notificationPolicy?: UpdateMissionRequestNotificationPolicy;
  /**
   * @remarks
   * The custom variables at the long-term task level. Represented as a JSON object, where variable values are strings. The original variables of the task are retained during updates.
   * 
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

