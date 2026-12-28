// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { MissionConnectorTarget } from "./MissionConnectorTarget";


export class GetMissionResponseBodyBlueprintCalendar extends $dara.Model {
  /**
   * @remarks
   * The concurrent execution policy configuration saved for the calendar blueprint. Valid values: skip and queue.
   * 
   * @example
   * skip
   */
  concurrencyPolicy?: string;
  /**
   * @remarks
   * The delay in seconds after the scheduled trigger time for the blueprint.
   * 
   * @example
   * 0
   */
  delay?: number;
  /**
   * @remarks
   * The description of the calendar blueprint, which describes the execution content of the blueprint.
   * 
   * @example
   * Periodically check the application health status according to calendar rules
   */
  description?: string;
  /**
   * @remarks
   * The display name of the calendar blueprint.
   * 
   * @example
   * Calendar health check
   */
  displayName?: string;
  /**
   * @remarks
   * Indicates whether the calendar blueprint is enabled.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The unique identifier of the blueprint in the current long-term task.
   * 
   * @example
   * ca
   */
  id?: string;
  /**
   * @remarks
   * The scheduling priority configuration when the blueprint triggers an item.
   * 
   * @example
   * 1
   */
  priority?: number;
  /**
   * @remarks
   * The execution instructions provided to the digital employee when the blueprint triggers an item.
   * 
   * @example
   * Check the application health status and record anomalies
   */
  prompt?: string;
  /**
   * @remarks
   * The iCalendar RRULE recurrence rule for calendar scheduling.
   * 
   * @example
   * FREQ=DAILY
   */
  rrule?: string;
  /**
   * @remarks
   * Indicates whether to execute the item immediately when the schedule is created or enabled.
   */
  runImmediately?: boolean;
  /**
   * @remarks
   * The scheduling time zone of the blueprint, represented as a ±HHMM offset from UTC.
   * 
   * @example
   * +0800
   */
  timeZone?: string;
  /**
   * @remarks
   * The timeout configuration in seconds for a single item triggered by the blueprint.
   * 
   * @example
   * 120
   */
  timeoutSeconds?: number;
  /**
   * @remarks
   * The variable object passed to the item triggered by the blueprint, where both keys and values are strings.
   * 
   * @example
   * {"region":"cn-hangzhou"}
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
   * The concurrent execution policy of the blueprint. Valid values:
   * - skip: Skips the current trigger if an item is already running.
   * - queue: Queues the trigger for later execution.
   * 
   * @example
   * queue
   */
  concurrencyPolicy?: string;
  /**
   * @remarks
   * The Cron expression used to determine the trigger time of the scheduled item.
   * 
   * @example
   * 0 * * * *
   */
  cronExpression?: string;
  /**
   * @remarks
   * The delay in seconds after the scheduled trigger time for the blueprint.
   * 
   * @example
   * 1
   */
  delay?: number;
  /**
   * @remarks
   * The description of the Cron blueprint, which describes the execution content of the blueprint.
   * 
   * @example
   * Check the application error logs and response latency every hour
   */
  description?: string;
  /**
   * @remarks
   * The display name of the Cron blueprint.
   * 
   * @example
   * Hourly health check
   */
  displayName?: string;
  /**
   * @remarks
   * Indicates whether the Cron blueprint is enabled.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The unique identifier of the blueprint in the current long-term task.
   * 
   * @example
   * id1
   */
  id?: string;
  /**
   * @remarks
   * The scheduling priority configuration when the blueprint triggers an item.
   * 
   * @example
   * 2
   */
  priority?: number;
  /**
   * @remarks
   * The execution instructions provided to the digital employee when the blueprint triggers an item.
   * 
   * @example
   * Summarize application errors and slow requests from the past hour
   */
  prompt?: string;
  /**
   * @remarks
   * Indicates whether to execute the item immediately when the schedule is created or enabled.
   */
  runImmediately?: boolean;
  /**
   * @remarks
   * The scheduling time zone of the blueprint, represented as a ±HHMM offset from UTC.
   * 
   * @example
   * +0000
   */
  timeZone?: string;
  /**
   * @remarks
   * The timeout configuration in seconds for a single item triggered by the blueprint.
   * 
   * @example
   * 60
   */
  timeoutSeconds?: number;
  /**
   * @remarks
   * The variable object passed to the item triggered by the blueprint, where both keys and values are strings.
   * 
   * @example
   * {"k":"v"}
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
   * The concurrency control policy for event triggers. Valid values: skip and queue.
   * 
   * @example
   * skip
   */
  concurrencyPolicy?: string;
  /**
   * @remarks
   * The window length in seconds used to aggregate events after the first event enters the waiting state.
   * 
   * @example
   * 60
   */
  debounceSeconds?: number;
  /**
   * @remarks
   * The description of the event blueprint, which describes the execution content of the blueprint.
   * 
   * @example
   * Aggregate application error events and generate anomaly analysis
   */
  description?: string;
  /**
   * @remarks
   * The display name of the event blueprint.
   * 
   * @example
   * Application alert analysis
   */
  displayName?: string;
  /**
   * @remarks
   * Indicates whether the event blueprint is enabled.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The unique identifier of the blueprint in the current long-term task.
   * 
   * @example
   * e1
   */
  id?: string;
  /**
   * @remarks
   * The name of the Simple Log Service Logstore where the custom event source is located, paired with project.
   * 
   * @example
   * test-logstore
   */
  logstore?: string;
  /**
   * @remarks
   * The maximum number of event-triggered items allowed to run concurrently for the blueprint.
   * 
   * @example
   * 10
   */
  maxConcurrency?: number;
  /**
   * @remarks
   * The scheduling priority configuration when the blueprint triggers an item.
   * 
   * @example
   * 3
   */
  priority?: number;
  /**
   * @remarks
   * The name of the Simple Log Service project where the custom event source is located, paired with logstore.
   * 
   * @example
   * test-project
   */
  project?: string;
  /**
   * @remarks
   * The execution instructions provided to the digital employee when the blueprint triggers an item.
   * 
   * @example
   * Analyze the aggregated application error events and provide troubleshooting clues
   */
  prompt?: string;
  /**
   * @remarks
   * The SPL filtering statement executed before events enter the trigger log. It starts with * and can include filtering conditions added through pipes.
   * 
   * @example
   * * | where level = \"ERROR\"
   */
  spl?: string;
  /**
   * @remarks
   * The timeout configuration in seconds for the event blueprint. When triggered manually, it is used to check whether there are unfinished items within the specified time.
   * 
   * @example
   * 600
   */
  timeoutSeconds?: number;
  /**
   * @remarks
   * The variable object passed to the item triggered by the blueprint, where both keys and values are strings.
   * 
   * @example
   * {"region":"cn-hangzhou"}
   */
  variables?: { [key: string]: any };
  /**
   * @remarks
   * The name of the observability workspace associated with the event blueprint, returned with the blueprint if configured.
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
   * The list of saved calendar scheduling blueprints, which use RRULE to describe recurrence rules.
   */
  calendar?: GetMissionResponseBodyBlueprintCalendar[];
  /**
   * @remarks
   * The list of blueprints that are triggered on a schedule by using Cron expressions.
   */
  cron?: GetMissionResponseBodyBlueprintCron[];
  /**
   * @remarks
   * The list of blueprints triggered by logs or events within the workspace.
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
   * The reserved credit limit for the long-term task, echoed according to the saved configuration value.
   * 
   * @example
   * 42
   */
  credits?: number;
  /**
   * @remarks
   * The user-defined extended configuration object, where all values are strings.
   * 
   * @example
   * {"reportLanguage":"zh-CN"}
   */
  customConfig?: { [key: string]: any };
  /**
   * @remarks
   * Indicates whether to enable a login-free sharing link for task report artifacts.
   */
  enableShareToken?: boolean;
  /**
   * @remarks
   * The model configuration, returned as a JSON string. When a model is specified, provider and modelId appear in pairs.
   * 
   * @example
   * {"temperature":0.3}
   */
  modelConfig?: string;
  /**
   * @remarks
   * The execution plan of the long-term task, returned as Markdown text.
   * 
   * @example
   * # Application health inspection plan
   * 
   * 1. Query the application error logs, request volume, and response latency in the task workspace over the past hour, and record the services with anomalies.
   * 2. Compare the anomalies with the time series metrics in the same time period to organize the occurrence time, impact scope, and locating clues.
   * 3. Summarize the inspection results and generate an inspection report, and send it to the notification recipients configured for this task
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
   * Reserved field. The list of IDs of voice notification recipients.
   */
  call?: string[];
  /**
   * @remarks
   * The IM connector notification targets.
   * 
   * @example
   * {"slack":[{"id":"C01EXAMPLE1","displayName":"On-call notification group","targetType":"group"}]}
   */
  connector?: { [key: string]: MissionConnectorTarget[] };
  /**
   * @remarks
   * Reserved field. The list of IDs of CloudMonitor contact groups.
   */
  contactGroup?: string[];
  /**
   * @remarks
   * The list of CloudMonitor DingTalk chatbot IDs.
   */
  dingtalk?: string[];
  /**
   * @remarks
   * The list of IDs of CloudMonitor contacts configured with email addresses.
   */
  email?: string[];
  /**
   * @remarks
   * The list of IDs of CloudMonitor Lark chatbots.
   */
  feishu?: string[];
  /**
   * @remarks
   * The list of CloudMonitor Slack bot IDs.
   */
  slack?: string[];
  /**
   * @remarks
   * The list of IDs of CloudMonitor contacts configured with phone numbers.
   */
  sms?: string[];
  /**
   * @remarks
   * The list of IDs of CloudMonitor custom webhook objects.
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

export class GetMissionResponseBodyNotificationPolicy extends $dara.Model {
  /**
   * @remarks
   * The HIL IM notification channels.
   * 
   * @example
   * {"slack":[{"id":"C02EXAMPLE2","displayName":"On-call confirmation group","targetType":"group"}]}
   */
  hilChannels?: { [key: string]: MissionConnectorTarget[] };
  /**
   * @remarks
   * The ID of the region associated with the notification policy, paired with workspace.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The name of the observability workspace associated with the notification policy, paired with region.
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
   * The scheduling blueprint configuration of the long-term task, grouped by Cron, calendar, and event triggers.
   */
  blueprint?: GetMissionResponseBodyBlueprint;
  /**
   * @remarks
   * The runtime configuration of the long-term task, including the execution plan, model configuration, and user-defined configuration.
   */
  configuration?: GetMissionResponseBodyConfiguration;
  /**
   * @remarks
   * The creation time of the long-term task, returned in the YYYY-MM-DD HH:mm:ss format.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2026-06-01 08:00:00
   */
  createTime?: string;
  /**
   * @remarks
   * The description of the long-term task, which describes the task objectives and execution content.
   * 
   * @example
   * Periodically check the application error rate and response latency, and summarize anomalies
   */
  description?: string;
  /**
   * @remarks
   * The name of the digital employee associated with the long-term task.
   * 
   * @example
   * ops-bot
   */
  digitalEmployeeName?: string;
  /**
   * @remarks
   * The display name of the long-term task.
   * 
   * @example
   * Application health inspection
   */
  displayName?: string;
  /**
   * @remarks
   * The overall enabled status of the long-term task.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The name of the long-term task, which identifies the task within the associated account.
   * 
   * @example
   * m-plain
   */
  name?: string;
  /**
   * @remarks
   * The notification receiving configuration of the long-term task, including the CloudMonitor notification recipient IDs and IM connector receiving targets.
   */
  notification?: GetMissionResponseBodyNotification;
  /**
   * @remarks
   * The notification policy configuration for the long-term task, including the associated region, workspace, and human-in-the-loop (HIL) notification channels.
   */
  notificationPolicy?: GetMissionResponseBodyNotificationPolicy;
  /**
   * @remarks
   * The request ID of the query, used to trace the call record.
   * 
   * @example
   * 41A7F2BC-7C30-49A2-8E11-10AB32CD45EF
   */
  requestId?: string;
  /**
   * @remarks
   * The last update time of the long-term task, returned in the YYYY-MM-DD HH:mm:ss format.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2026-06-02 09:30:00
   */
  updateTime?: string;
  /**
   * @remarks
   * The variable object at the long-term task level. The value is a string, such as the workspace or region used by the task.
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

