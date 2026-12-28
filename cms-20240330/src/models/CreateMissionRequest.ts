// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { MissionConnectorTarget } from "./MissionConnectorTarget";


export class CreateMissionRequestBlueprintCalendar extends $dara.Model {
  /**
   * @remarks
   * The concurrent execution policy of the calendar blueprint. Reserved field. Omit calendar when creating a task.
   * 
   * @example
   * skip
   */
  concurrencyPolicy?: string;
  /**
   * @remarks
   * The trigger delay for the calendar schedule. Reserved field. Omit calendar when creating a task.
   * 
   * @example
   * 60
   */
  delay?: number;
  /**
   * @remarks
   * The description of the calendar blueprint. Reserved field. Omit calendar when creating a task.
   * 
   * @example
   * Summarizes the error rate of core services daily
   */
  description?: string;
  /**
   * @remarks
   * The display name of the calendar blueprint. Reserved field. Omit calendar when creating a task.
   * 
   * @example
   * Calendar inspection
   */
  displayName?: string;
  /**
   * @remarks
   * The identifier of the calendar blueprint. Reserved field. Omit calendar when creating a task.
   * 
   * @example
   * calendar-daily-check
   */
  id?: string;
  /**
   * @remarks
   * The scheduling priority of the calendar blueprint. Reserved field. Omit calendar when creating a task.
   * 
   * @example
   * 2
   */
  priority?: number;
  /**
   * @remarks
   * The execution instruction intended for the digital employee upon a calendar trigger. Reserved field. Omit calendar when creating a task.
   * 
   * @example
   * Check the error logs of core services and summarize exceptions
   */
  prompt?: string;
  /**
   * @remarks
   * The recurrence rule expression for the calendar schedule. Reserved field. Omit calendar when creating a task.
   * 
   * @example
   * FREQ=DAILY
   */
  rrule?: string;
  /**
   * @remarks
   * The immediate trigger flag for the calendar schedule. Reserved field. Omit calendar when creating a task.
   */
  runImmediately?: boolean;
  /**
   * @remarks
   * The time zone for the calendar schedule. Reserved field. Omit calendar when creating a task.
   * 
   * @example
   * +0800
   */
  timeZone?: string;
  /**
   * @remarks
   * The task timeout setting for the calendar blueprint, in seconds. Reserved field. Omit calendar when creating a task.
   * 
   * @example
   * 600
   */
  timeoutSeconds?: number;
  /**
   * @remarks
   * The task variables for the calendar blueprint. Reserved field. Omit calendar when creating a task.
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

export class CreateMissionRequestBlueprintCron extends $dara.Model {
  /**
   * @remarks
   * The processing policy when the previous run is still executing upon a Cron trigger. skip indicates skipping the current run, and queue indicates queuing the current run.
   * 
   * @example
   * skip
   */
  concurrencyPolicy?: string;
  /**
   * @remarks
   * The Cron expression that controls the trigger time.
   * 
   * @example
   * 0 9 * * *
   */
  cronExpression?: string;
  /**
   * @remarks
   * The additional waiting time from the scheduled trigger time, in seconds.
   * 
   * @example
   * 1
   */
  delay?: number;
  /**
   * @remarks
   * The description of the Cron blueprint.
   * 
   * @example
   * Checks the service error rate on a daily schedule
   */
  description?: string;
  /**
   * @remarks
   * The display name of the Cron blueprint.
   * 
   * @example
   * Daily scheduled inspection
   */
  displayName?: string;
  /**
   * @remarks
   * The unique identifier of the Cron blueprint in the current mission.
   * 
   * @example
   * daily-cron
   */
  id?: string;
  /**
   * @remarks
   * The scheduling priority of the Cron task.
   * 
   * @example
   * 2
   */
  priority?: number;
  /**
   * @remarks
   * The execution instruction passed to the digital employee after the scheduled trigger.
   * 
   * @example
   * Summarize service errors from the past day and highlight abnormal trends
   */
  prompt?: string;
  /**
   * @remarks
   * Specifies whether the Cron schedule requests an immediate execution.
   */
  runImmediately?: boolean;
  /**
   * @remarks
   * The UTC offset used to interpret the Cron expression, in the format of ±HHMM.
   * 
   * @example
   * +0800
   */
  timeZone?: string;
  /**
   * @remarks
   * The execution timeout setting for a single Cron task, in seconds. Valid values: 60 to 7200.
   * 
   * @example
   * 60
   */
  timeoutSeconds?: number;
  /**
   * @remarks
   * The custom key-value pairs passed to the Cron blueprint task. Use a JSON object with string values.
   * 
   * @example
   * {"reportFormat":"summary"}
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

export class CreateMissionRequestBlueprintEvent extends $dara.Model {
  /**
   * @remarks
   * The concurrency control policy for event triggers. skip indicates skipping the current trigger when maxConcurrency is reached.
   * 
   * @example
   * skip
   */
  concurrencyPolicy?: string;
  /**
   * @remarks
   * The waiting time to aggregate subsequent events after the first event enters the pending state, in seconds.
   * 
   * @example
   * 60
   */
  debounceSeconds?: number;
  /**
   * @remarks
   * The description of the event blueprint.
   * 
   * @example
   * Summarizes service exceptions when error logs are received
   */
  description?: string;
  /**
   * @remarks
   * The display name of the event blueprint.
   * 
   * @example
   * Error log analysis
   */
  displayName?: string;
  /**
   * @remarks
   * The unique identifier of the event blueprint in the current mission.
   * 
   * @example
   * error-event
   */
  id?: string;
  /**
   * @remarks
   * The name of the Simple Log Service Logstore that serves as the event source. Specify this parameter together with project.
   * 
   * @example
   * test-logstore
   */
  logstore?: string;
  /**
   * @remarks
   * The maximum number of tasks allowed to execute concurrently for the same event blueprint.
   * 
   * @example
   * 10
   */
  maxConcurrency?: number;
  /**
   * @remarks
   * The scheduling priority of the event task.
   * 
   * @example
   * 3
   */
  priority?: number;
  /**
   * @remarks
   * The name of the Simple Log Service project to which the event source logstore belongs. Specify this parameter together with logstore.
   * 
   * @example
   * test-project
   */
  project?: string;
  /**
   * @remarks
   * The execution instruction passed to the digital employee after the event is triggered.
   * 
   * @example
   * Analyze the received error logs and provide an exception summary
   */
  prompt?: string;
  /**
   * @remarks
   * The SPL filter expression executed before event forwarding. It must start with an asterisk (*), and you can use pipes to add filter conditions. If left empty, all events are forwarded.
   * 
   * @example
   * * | where level = \"ERROR\"
   */
  spl?: string;
  /**
   * @remarks
   * The task execution timeout setting, in seconds. Valid values: 60 to 7200. For manual triggers, this value is used to calculate the time window for checking incomplete tasks.
   * 
   * @example
   * 600
   */
  timeoutSeconds?: number;
  /**
   * @remarks
   * The custom key-value pairs passed to the event blueprint task. Use a JSON object with string values.
   * 
   * @example
   * {"reportFormat":"summary"}
   */
  variables?: { [key: string]: any };
  /**
   * @remarks
   * The name of the observability workspace for the event source. If project and logstore are not specified, provide workspace.
   * 
   * @example
   * ws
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

export class CreateMissionRequestBlueprint extends $dara.Model {
  /**
   * @remarks
   * The reserved list of calendar schedule blueprints. When creating a mission, omit this field or pass an empty list. Non-empty lists will be rejected. Sub-field examples are provided to demonstrate the format of the reserved model.
   */
  calendar?: CreateMissionRequestBlueprintCalendar[];
  /**
   * @remarks
   * The list of execution blueprints triggered by Cron expressions.
   */
  cron?: CreateMissionRequestBlueprintCron[];
  /**
   * @remarks
   * The list of execution blueprints triggered by events from an observability workspace or logstore.
   */
  event?: CreateMissionRequestBlueprintEvent[];
  static names(): { [key: string]: string } {
    return {
      calendar: 'calendar',
      cron: 'cron',
      event: 'event',
    };
  }

  static types(): { [key: string]: any } {
    return {
      calendar: { 'type': 'array', 'itemType': CreateMissionRequestBlueprintCalendar },
      cron: { 'type': 'array', 'itemType': CreateMissionRequestBlueprintCron },
      event: { 'type': 'array', 'itemType': CreateMissionRequestBlueprintEvent },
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

export class CreateMissionRequestConfiguration extends $dara.Model {
  /**
   * @remarks
   * The reserved credit quota configuration. The entered integer will be saved.
   * 
   * @example
   * 99
   */
  credits?: number;
  /**
   * @remarks
   * The user-defined runtime configuration. Pass a JSON object with string values. The system saves the configuration content.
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
   * The JSON string for model configuration. When specifying a model, provide both provider and modelId. Alternatively, you can provide only inference parameters such as temperature.
   * 
   * @example
   * {"temperature":0.3}
   */
  modelConfig?: string;
  /**
   * @remarks
   * The plan description that guides task execution. Markdown is supported. If not empty, provide 256 to 40,960 bytes.
   * 
   * @example
   * # Daily inspection plan
   * 1. Summarize the error rate, request latency, and availability of core services over the past day, and list the time periods when exceptions occurred by service.
   * 2. Verify the impact scope of exceptions based on monitoring trends and corresponding logs, and record confirmed phenomena and information that requires further investigation.
   * 3. Compile the inspection summary, write the findings, involved services, and subsequent investigation items into the report, and send the summary through the configured notification channels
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

export class CreateMissionRequestNotification extends $dara.Model {
  /**
   * @remarks
   * The list of voice notification targets. Omit this configuration when creating a task.
   */
  call?: string[];
  /**
   * @remarks
   * The IM Connector notification targets.
   * 
   * @example
   * {"slack":[{"id":"U0DEMO001","targetType":"user"}]}
   */
  connector?: { [key: string]: MissionConnectorTarget[] };
  /**
   * @remarks
   * The list of contact group notification targets. Omit this configuration when creating a task.
   */
  contactGroup?: string[];
  /**
   * @remarks
   * The list of notification targets for the DingTalk channel.
   */
  dingtalk?: string[];
  /**
   * @remarks
   * The list of notification targets for the email channel.
   */
  email?: string[];
  /**
   * @remarks
   * The list of notification targets for the Lark channel.
   */
  feishu?: string[];
  /**
   * @remarks
   * The list of notification targets for the Slack channel.
   */
  slack?: string[];
  /**
   * @remarks
   * The list of notification targets for the text message channel.
   */
  sms?: string[];
  /**
   * @remarks
   * The list of notification targets for the webhook channel.
   */
  webhook?: string[];
  /**
   * @remarks
   * The list of notification targets for the WeCom channel.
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

export class CreateMissionRequestNotificationPolicy extends $dara.Model {
  /**
   * @remarks
   * The HIL IM notification channels.
   * 
   * @example
   * {"slack":[{"id":"U0DEMO001","targetType":"user"}]}
   */
  hilChannels?: { [key: string]: MissionConnectorTarget[] };
  /**
   * @remarks
   * The region ID associated with the notification policy. This must be specified when configuring a workspace.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The name of the observability workspace associated with the notification policy. This must be specified when configuring a region.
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

export class CreateMissionRequest extends $dara.Model {
  /**
   * @remarks
   * The execution blueprint of the long-term mission. You can configure Cron schedules or event triggers. Omit the calendar schedule configuration or pass an empty list.
   */
  blueprint?: CreateMissionRequestBlueprint;
  /**
   * @remarks
   * The runtime configuration of the long-term mission, including the execution plan, model parameters, and custom configurations.
   */
  configuration?: CreateMissionRequestConfiguration;
  /**
   * @remarks
   * The description of the long-term mission.
   * 
   * @example
   * Checks the service error rate daily and summarizes exceptions
   */
  description?: string;
  /**
   * @remarks
   * The name of the digital employee responsible for executing the long-term mission. The system verifies that the digital employee is in an available state during creation.
   * 
   * This parameter is required.
   * 
   * @example
   * test-employee
   */
  digitalEmployeeName?: string;
  /**
   * @remarks
   * The display name of the long-term mission in the user interface.
   * 
   * @example
   * Daily service inspection
   */
  displayName?: string;
  /**
   * @remarks
   * The enabled status of the long-term task. When using an event-triggered blueprint, the task in the creation request must be enabled.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The name of the long-term mission, used to identify the mission. It must start with a lowercase letter or a digit, and can contain lowercase letters, digits, hyphens, and underscores. Maximum length: 64 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * daily-check
   */
  name?: string;
  /**
   * @remarks
   * The notification target configuration for a long-term task, including target identifiers for each channel and IM Connector receiving targets.
   */
  notification?: CreateMissionRequestNotification;
  /**
   * @remarks
   * The notification policy for the long-term task. You can associate it with the region of a workspace and set the recipients for human-in-the-loop notifications.
   */
  notificationPolicy?: CreateMissionRequestNotificationPolicy;
  /**
   * @remarks
   * The custom key-value pairs at the long-term task level. Use a JSON object with string values. You can configure workspace or project to specify the observability context.
   * 
   * @example
   * {"reportFormat":"summary","Message":"api success","source":"console"}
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
      name: 'name',
      notification: 'notification',
      notificationPolicy: 'notificationPolicy',
      variables: 'variables',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blueprint: CreateMissionRequestBlueprint,
      configuration: CreateMissionRequestConfiguration,
      description: 'string',
      digitalEmployeeName: 'string',
      displayName: 'string',
      enabled: 'boolean',
      name: 'string',
      notification: CreateMissionRequestNotification,
      notificationPolicy: CreateMissionRequestNotificationPolicy,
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

