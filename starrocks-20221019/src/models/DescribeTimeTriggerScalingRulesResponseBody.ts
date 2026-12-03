// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeTimeTriggerScalingRulesResponseBodyDataScalingInRule extends $dara.Model {
  /**
   * @remarks
   * The day of the execution time.
   * 
   * @example
   * 1
   */
  day?: number;
  /**
   * @remarks
   * The hour of the execution time.
   * 
   * @example
   * 12
   */
  hour?: number;
  /**
   * @remarks
   * The minute of the execution time.
   * 
   * @example
   * 24
   */
  minute?: number;
  /**
   * @remarks
   * The month of the execution time.
   * 
   * @example
   * 3
   */
  month?: number;
  /**
   * @remarks
   * The trigger interval. The semantics vary based on the RecurrenceType:
   * - DAILY: the execution interval in days
   * - WEEKLY: the execution interval in weeks
   * - MONTHLY: the execution interval in months
   * 
   * @example
   * 1
   */
  recurrenceInterval?: number;
  /**
   * @remarks
   * The trigger method. Valid values:
   * - ONCE: one-time
   * - DAILY: daily
   * - WEEKLY: weekly
   * - MONTHLY: monthly
   * 
   * @example
   * ONCE
   */
  recurrenceType?: string;
  /**
   * @remarks
   * The trigger values. The semantics vary based on the RecurrenceType:
   * - WEEKLY: the days of the week on which the rule is executed
   * - MONTHLY: the days of the month on which the rule is executed
   */
  recurrenceValues?: string[];
  /**
   * @remarks
   * The second of the execution time.
   * 
   * @example
   * 30
   */
  second?: number;
  /**
   * @remarks
   * The year of the execution time.
   * 
   * @example
   * 2025
   */
  year?: number;
  static names(): { [key: string]: string } {
    return {
      day: 'Day',
      hour: 'Hour',
      minute: 'Minute',
      month: 'Month',
      recurrenceInterval: 'RecurrenceInterval',
      recurrenceType: 'RecurrenceType',
      recurrenceValues: 'RecurrenceValues',
      second: 'Second',
      year: 'Year',
    };
  }

  static types(): { [key: string]: any } {
    return {
      day: 'number',
      hour: 'number',
      minute: 'number',
      month: 'number',
      recurrenceInterval: 'number',
      recurrenceType: 'string',
      recurrenceValues: { 'type': 'array', 'itemType': 'string' },
      second: 'number',
      year: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.recurrenceValues)) {
      $dara.Model.validateArray(this.recurrenceValues);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeTimeTriggerScalingRulesResponseBodyDataScalingOutRule extends $dara.Model {
  /**
   * @remarks
   * The day of the execution time.
   * 
   * @example
   * 10
   */
  day?: number;
  /**
   * @remarks
   * The hour of the execution time.
   * 
   * @example
   * 3
   */
  hour?: number;
  /**
   * @remarks
   * The minute of the execution time.
   * 
   * @example
   * 30
   */
  minute?: number;
  /**
   * @remarks
   * The month of the execution time.
   * 
   * @example
   * 12
   */
  month?: number;
  /**
   * @remarks
   * The trigger interval. The semantics vary based on the RecurrenceType:
   * - DAILY: the execution interval in days
   * - WEEKLY: the execution interval in weeks
   * - MONTHLY: the execution interval in months
   * 
   * @example
   * 1
   */
  recurrenceInterval?: number;
  /**
   * @remarks
   * The trigger method. Valid values:
   * - ONCE: one-time
   * - DAILY: daily
   * - WEEKLY: weekly
   * - MONTHLY: monthly
   * 
   * @example
   * ONCE
   */
  recurrenceType?: string;
  /**
   * @remarks
   * The trigger values. The semantics vary based on the RecurrenceType:
   * - WEEKLY: the days of the week on which the rule is executed
   * - MONTHLY: the days of the month on which the rule is executed
   */
  recurrenceValues?: string[];
  /**
   * @remarks
   * The second of the execution time.
   * 
   * @example
   * 20
   */
  second?: number;
  /**
   * @remarks
   * The year of the execution time.
   * 
   * @example
   * 2024
   */
  year?: number;
  static names(): { [key: string]: string } {
    return {
      day: 'Day',
      hour: 'Hour',
      minute: 'Minute',
      month: 'Month',
      recurrenceInterval: 'RecurrenceInterval',
      recurrenceType: 'RecurrenceType',
      recurrenceValues: 'RecurrenceValues',
      second: 'Second',
      year: 'Year',
    };
  }

  static types(): { [key: string]: any } {
    return {
      day: 'number',
      hour: 'number',
      minute: 'number',
      month: 'number',
      recurrenceInterval: 'number',
      recurrenceType: 'string',
      recurrenceValues: { 'type': 'array', 'itemType': 'string' },
      second: 'number',
      year: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.recurrenceValues)) {
      $dara.Model.validateArray(this.recurrenceValues);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeTimeTriggerScalingRulesResponseBodyDataScheduleDuration extends $dara.Model {
  /**
   * @remarks
   * The unit of the duration.
   * 
   * @example
   * MINUTE
   */
  unit?: string;
  /**
   * @remarks
   * The value of the duration.
   * 
   * @example
   * 10
   */
  value?: number;
  static names(): { [key: string]: string } {
    return {
      unit: 'unit',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      unit: 'string',
      value: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeTimeTriggerScalingRulesResponseBodyDataScheduleStart extends $dara.Model {
  /**
   * @remarks
   * The local date for one-time execution.
   * 
   * @example
   * 2026-12-03
   */
  date?: string;
  /**
   * @remarks
   * The day of the month for monthly execution.
   * 
   * @example
   * 15
   */
  dayOfMonth?: number;
  /**
   * @remarks
   * The list of days of the month for monthly execution.
   */
  daysOfMonth?: number[];
  /**
   * @remarks
   * The day counted backwards from the end of the month, where 1 indicates the last day.
   * 
   * @example
   * 1
   */
  fromMonthEnd?: number;
  /**
   * @remarks
   * The list of days counted backwards from the end of the month.
   */
  fromMonthEnds?: number[];
  /**
   * @remarks
   * The UTC offset corresponding to the local time.
   * 
   * @example
   * +08:00
   */
  offset?: string;
  /**
   * @remarks
   * The local start time in the HH:mm format.
   * 
   * @example
   * 17:00
   */
  time?: string;
  /**
   * @remarks
   * The day of the week for weekly execution, where 1 indicates Monday.
   * 
   * @example
   * 1
   */
  weekday?: number;
  /**
   * @remarks
   * The list of days of the week for weekly execution.
   */
  weekdays?: number[];
  static names(): { [key: string]: string } {
    return {
      date: 'date',
      dayOfMonth: 'dayOfMonth',
      daysOfMonth: 'daysOfMonth',
      fromMonthEnd: 'fromMonthEnd',
      fromMonthEnds: 'fromMonthEnds',
      offset: 'offset',
      time: 'time',
      weekday: 'weekday',
      weekdays: 'weekdays',
    };
  }

  static types(): { [key: string]: any } {
    return {
      date: 'string',
      dayOfMonth: 'number',
      daysOfMonth: { 'type': 'array', 'itemType': 'number' },
      fromMonthEnd: 'number',
      fromMonthEnds: { 'type': 'array', 'itemType': 'number' },
      offset: 'string',
      time: 'string',
      weekday: 'number',
      weekdays: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.daysOfMonth)) {
      $dara.Model.validateArray(this.daysOfMonth);
    }
    if(Array.isArray(this.fromMonthEnds)) {
      $dara.Model.validateArray(this.fromMonthEnds);
    }
    if(Array.isArray(this.weekdays)) {
      $dara.Model.validateArray(this.weekdays);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeTimeTriggerScalingRulesResponseBodyDataSchedule extends $dara.Model {
  /**
   * @remarks
   * The duration of the scale-out window.
   */
  duration?: DescribeTimeTriggerScalingRulesResponseBodyDataScheduleDuration;
  /**
   * @remarks
   * The execution frequency of the scheduled rule.
   * 
   * @example
   * ONCE
   */
  frequency?: string;
  /**
   * @remarks
   * The start condition of the schedule.
   */
  start?: DescribeTimeTriggerScalingRulesResponseBodyDataScheduleStart;
  /**
   * @remarks
   * The IANA time zone used for scheduling.
   * 
   * @example
   * Asia/Shanghai
   */
  timeZone?: string;
  static names(): { [key: string]: string } {
    return {
      duration: 'duration',
      frequency: 'frequency',
      start: 'start',
      timeZone: 'timeZone',
    };
  }

  static types(): { [key: string]: any } {
    return {
      duration: DescribeTimeTriggerScalingRulesResponseBodyDataScheduleDuration,
      frequency: 'string',
      start: DescribeTimeTriggerScalingRulesResponseBodyDataScheduleStart,
      timeZone: 'string',
    };
  }

  validate() {
    if(this.duration && typeof (this.duration as any).validate === 'function') {
      (this.duration as any).validate();
    }
    if(this.start && typeof (this.start as any).validate === 'function') {
      (this.start as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeTimeTriggerScalingRulesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The number of elastic nodes.
   * 
   * @example
   * 3
   */
  nodeNumber?: string;
  /**
   * @remarks
   * The scale-in rule.
   */
  scalingInRule?: DescribeTimeTriggerScalingRulesResponseBodyDataScalingInRule;
  /**
   * @remarks
   * The scale-out rule.
   */
  scalingOutRule?: DescribeTimeTriggerScalingRulesResponseBodyDataScalingOutRule;
  /**
   * @remarks
   * The ID of the scaling rule.
   * 
   * @example
   * r-d1775b776110****
   */
  scalingRuleId?: string;
  /**
   * @remarks
   * The elastic scaling policy name.
   * 
   * @example
   * scale-test1
   */
  scalingRuleName?: string;
  /**
   * @remarks
   * The current status of the rule. Valid values:
   * - INACTIVE: The rule is not triggered.
   * - ACTIVE: The rule is triggered.
   * - DISABLED: The rule is disabled due to an overdue payment.
   * 
   * @example
   * INACTIVE
   */
  status?: string;
  /**
   * @remarks
   * The end time of the current scale-out window in UTC.
   * 
   * @example
   * 2026-12-03T09:10:00Z
   */
  currentWindowEnd?: string;
  /**
   * @remarks
   * The start time of the current scale-out window in UTC.
   * 
   * @example
   * 2026-12-03T09:00:00Z
   */
  currentWindowStart?: string;
  /**
   * @remarks
   * The end time of the next scale-out window in UTC.
   * 
   * @example
   * 2026-12-03T10:10:00Z
   */
  nextWindowEnd?: string;
  /**
   * @remarks
   * The start time of the next scale-out window in UTC.
   * 
   * @example
   * 2026-12-03T10:00:00Z
   */
  nextWindowStart?: string;
  /**
   * @remarks
   * The scheduling configuration of the scheduled rule.
   */
  schedule?: DescribeTimeTriggerScalingRulesResponseBodyDataSchedule;
  /**
   * @remarks
   * The protocol version of the scheduled scaling rule.
   * 
   * @example
   * 4
   */
  schemaVersion?: number;
  static names(): { [key: string]: string } {
    return {
      nodeNumber: 'NodeNumber',
      scalingInRule: 'ScalingInRule',
      scalingOutRule: 'ScalingOutRule',
      scalingRuleId: 'ScalingRuleId',
      scalingRuleName: 'ScalingRuleName',
      status: 'Status',
      currentWindowEnd: 'currentWindowEnd',
      currentWindowStart: 'currentWindowStart',
      nextWindowEnd: 'nextWindowEnd',
      nextWindowStart: 'nextWindowStart',
      schedule: 'schedule',
      schemaVersion: 'schemaVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nodeNumber: 'string',
      scalingInRule: DescribeTimeTriggerScalingRulesResponseBodyDataScalingInRule,
      scalingOutRule: DescribeTimeTriggerScalingRulesResponseBodyDataScalingOutRule,
      scalingRuleId: 'string',
      scalingRuleName: 'string',
      status: 'string',
      currentWindowEnd: 'string',
      currentWindowStart: 'string',
      nextWindowEnd: 'string',
      nextWindowStart: 'string',
      schedule: DescribeTimeTriggerScalingRulesResponseBodyDataSchedule,
      schemaVersion: 'number',
    };
  }

  validate() {
    if(this.scalingInRule && typeof (this.scalingInRule as any).validate === 'function') {
      (this.scalingInRule as any).validate();
    }
    if(this.scalingOutRule && typeof (this.scalingOutRule as any).validate === 'function') {
      (this.scalingOutRule as any).validate();
    }
    if(this.schedule && typeof (this.schedule as any).validate === 'function') {
      (this.schedule as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeTimeTriggerScalingRulesResponseBodyPreviewWindows extends $dara.Model {
  /**
   * @remarks
   * The end time of the preview window in UTC.
   * 
   * @example
   * 2026-12-03T09:10:00Z
   */
  end?: string;
  /**
   * @remarks
   * The start time of the preview window in UTC.
   * 
   * @example
   * 2026-12-03T09:00:00Z
   */
  start?: string;
  static names(): { [key: string]: string } {
    return {
      end: 'end',
      start: 'start',
    };
  }

  static types(): { [key: string]: any } {
    return {
      end: 'string',
      start: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeTimeTriggerScalingRulesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the permission check failure.
   * 
   * @example
   * {     "PolicyType": "AccountLevelIdentityBasedPolicy",     "AuthPrincipalOwnerId": "xxx",     "EncodedDiagnosticMessage": "xxx",     "AuthPrincipalType": "xxx",     "AuthPrincipalDisplayName": "xxx",     "NoPermissionType": "ImplicitDeny",     "AuthAction": "sr:xxx"   }
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The returned data.
   */
  data?: DescribeTimeTriggerScalingRulesResponseBodyData[];
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * InvalidParams
   */
  errCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * Invalid params: [instance not exists].
   */
  errMessage?: string;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 32A44F0D-BFF6-5664-999A-218BBDE7****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * false
   */
  success?: boolean;
  /**
   * @remarks
   * The list of preview windows returned in chronological order.
   */
  previewWindows?: DescribeTimeTriggerScalingRulesResponseBodyPreviewWindows[];
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      data: 'Data',
      errCode: 'ErrCode',
      errMessage: 'ErrMessage',
      httpStatusCode: 'HttpStatusCode',
      requestId: 'RequestId',
      success: 'Success',
      previewWindows: 'previewWindows',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      data: { 'type': 'array', 'itemType': DescribeTimeTriggerScalingRulesResponseBodyData },
      errCode: 'string',
      errMessage: 'string',
      httpStatusCode: 'number',
      requestId: 'string',
      success: 'boolean',
      previewWindows: { 'type': 'array', 'itemType': DescribeTimeTriggerScalingRulesResponseBodyPreviewWindows },
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    if(Array.isArray(this.previewWindows)) {
      $dara.Model.validateArray(this.previewWindows);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

