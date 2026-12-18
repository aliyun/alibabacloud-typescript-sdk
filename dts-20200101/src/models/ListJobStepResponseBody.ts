// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListJobStepResponseBodyJobStepsDestConnForUser extends $dara.Model {
  /**
   * @remarks
   * The IP address of the elastic network interface controller (NIC) used for the destination connection.
   * 
   * @example
   * 192.168.5.20
   */
  eniIp?: string;
  static names(): { [key: string]: string } {
    return {
      eniIp: 'EniIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eniIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListJobStepResponseBodyJobStepsErrorDetails extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * 200
   */
  errorCode?: string;
  /**
   * @remarks
   * The URL of the help document.
   * 
   * @example
   * https://www.alibabacloud.com/help/en/dts/
   */
  helpUrl?: string;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      helpUrl: 'HelpUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      helpUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListJobStepResponseBodyJobStepsSrcConnForUser extends $dara.Model {
  /**
   * @remarks
   * The IP address of the elastic network interface controller (NIC) used for the source connection.
   * 
   * @example
   * 192.168.5.10
   */
  eniIp?: string;
  static names(): { [key: string]: string } {
    return {
      eniIp: 'EniIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eniIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListJobStepResponseBodyJobStepsSubJobStepsErrorDetails extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * Success
   */
  errorCode?: string;
  /**
   * @remarks
   * The URL of the help document.
   * 
   * @example
   * https://www.alibabacloud.com/help/en/dts/
   */
  helpUrl?: string;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      helpUrl: 'HelpUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      helpUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListJobStepResponseBodyJobStepsSubJobSteps extends $dara.Model {
  /**
   * @remarks
   * The time when the subtask was started. The time is displayed in the <i>yyyy-MM-dd</i>T<i>HH:mm:ss</i>Z format (UTC).
   * 
   * @example
   * 2025-01-02T02:00:21Z
   */
  bootTime?: string;
  /**
   * @remarks
   * The identifier of the subtask step.
   * 
   * @example
   * 03
   */
  code?: string;
  /**
   * @remarks
   * The time when the subtask was created. The time is displayed in the <i>yyyy-MM-dd</i>T<i>HH:mm:ss</i>Z format (UTC).
   * 
   * @example
   * 2024-09-20T02:13:12Z
   */
  createTime?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * UncaughtException:java.lang.NullPointerException
   */
  errMsg?: string;
  /**
   * @remarks
   * The fault information.
   */
  errorDetails?: ListJobStepResponseBodyJobStepsSubJobStepsErrorDetails[];
  /**
   * @remarks
   * The time when the subtask was finished. The time is displayed in the <i>yyyy-MM-dd</i>T<i>HH:mm:ss</i>Z format (UTC).
   * 
   * @example
   * 2024-03-15T02:15:14Z
   */
  finishTime?: string;
  /**
   * @remarks
   * The latency of incremental data, in milliseconds.
   * 
   * @example
   * 1
   */
  incLatencyMilliseconds?: string;
  /**
   * @remarks
   * The latency of incremental data, in seconds.
   * 
   * @example
   * 1
   */
  incLatencySeconds?: number;
  /**
   * @remarks
   * The ID of the task.
   * 
   * @example
   * mj3z9w9s10am68o_0004_0000
   */
  jobStepId?: string;
  /**
   * @remarks
   * The name of the subtask step. Valid values:
   * 
   * - Precheck: the precheck phase.
   * - Incremental data service: the incremental data collection phase.
   * - dts.step.struct.load: the schema migration phase.
   * - dts.step.data.load: the full data migration phase.
   * - etl-check: the ETL phase.
   * - Consistency check: the data validation phase.
   * - Synchronization: the incremental data synchronization phase.
   * 
   * @example
   * test
   */
  jobStepName?: string;
  /**
   * @remarks
   * The time when the subtask was modified. The time is displayed in the <i>yyyy-MM-dd</i>T<i>HH:mm:ss</i>Z format (UTC).
   * 
   * @example
   * 2024-08-22T02:04:35Z
   */
  modifyTime?: string;
  /**
   * @remarks
   * Indicates whether the acceleration feature is required.
   * 
   * @example
   * true
   */
  needAcceleration?: boolean;
  /**
   * @remarks
   * The progress of the subtask step.
   * 
   * @example
   * 0
   */
  progress?: number;
  /**
   * @remarks
   * The sequence number of the subtask step. A smaller value indicates an earlier execution order.
   * 
   * @example
   * 123
   */
  serial?: number;
  /**
   * @remarks
   * The status of the subtask step. Valid values:
   * - Failed: The subtask failed.
   * - Pause: The subtask is paused.
   * - Schedule: The subtask is scheduled.
   * - Init: The subtask is initialized.
   * - Running: The subtask is running.
   * - Catched: The subtask is waiting for synchronization.
   * - Finished: The subtask is finished.
   * 
   * @example
   * running
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      bootTime: 'BootTime',
      code: 'Code',
      createTime: 'CreateTime',
      errMsg: 'ErrMsg',
      errorDetails: 'ErrorDetails',
      finishTime: 'FinishTime',
      incLatencyMilliseconds: 'IncLatencyMilliseconds',
      incLatencySeconds: 'IncLatencySeconds',
      jobStepId: 'JobStepId',
      jobStepName: 'JobStepName',
      modifyTime: 'ModifyTime',
      needAcceleration: 'NeedAcceleration',
      progress: 'Progress',
      serial: 'Serial',
      state: 'State',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bootTime: 'string',
      code: 'string',
      createTime: 'string',
      errMsg: 'string',
      errorDetails: { 'type': 'array', 'itemType': ListJobStepResponseBodyJobStepsSubJobStepsErrorDetails },
      finishTime: 'string',
      incLatencyMilliseconds: 'string',
      incLatencySeconds: 'number',
      jobStepId: 'string',
      jobStepName: 'string',
      modifyTime: 'string',
      needAcceleration: 'boolean',
      progress: 'number',
      serial: 'number',
      state: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.errorDetails)) {
      $dara.Model.validateArray(this.errorDetails);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListJobStepResponseBodyJobSteps extends $dara.Model {
  /**
   * @remarks
   * The time when the task was started. The time is displayed in the <i>yyyy-MM-dd</i>T<i>HH:mm:ss</i>Z format (UTC).
   * 
   * @example
   * 2024-04-11T09:33:23Z
   */
  bootTime?: string;
  /**
   * @remarks
   * The identifier of the task step.
   * 
   * @example
   * 01
   */
  code?: string;
  /**
   * @remarks
   * The time when the task was created. The time is displayed in the <i>yyyy-MM-dd</i>T<i>HH:mm:ss</i>Z format (UTC).
   * 
   * @example
   * 2023-11-28T17:13:51Z
   */
  createTime?: string;
  /**
   * @remarks
   * The destination connection information.
   */
  destConnForUser?: ListJobStepResponseBodyJobStepsDestConnForUser[];
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * fullcheck find different records : 2372
   */
  errMsg?: string;
  /**
   * @remarks
   * The fault information.
   */
  errorDetails?: ListJobStepResponseBodyJobStepsErrorDetails[];
  /**
   * @remarks
   * The time when the task was finished. The time is displayed in the <i>yyyy-MM-dd</i>T<i>HH:mm:ss</i>Z format (UTC).
   * 
   * @example
   * 2024-03-15T02:15:14Z
   */
  finishTime?: string;
  /**
   * @remarks
   * The latency of incremental data, in milliseconds.
   * 
   * @example
   * 1
   */
  incLatencyMilliseconds?: number;
  /**
   * @remarks
   * The latency of incremental data, in seconds.
   * 
   * @example
   * -1
   */
  incLatencySeconds?: number;
  /**
   * @remarks
   * The ID of the task step.
   * 
   * @example
   * l02c1f7h179****
   */
  jobStepId?: string;
  /**
   * @remarks
   * The name of the task step. Valid values:
   * 
   * - Precheck: the precheck phase.
   * - Incremental data service: the incremental data collection phase.
   * - dts.step.struct.load: the schema migration phase.
   * - dts.step.data.load: the full data migration phase.
   * - etl-check: the ETL phase.
   * - Consistency check: the data validation phase.
   * - Synchronization: the incremental data synchronization phase.
   * 
   * @example
   * Precheck
   */
  jobStepName?: string;
  /**
   * @remarks
   * The time when the task was modified. The time is displayed in the <i>yyyy-MM-dd</i>T<i>HH:mm:ss</i>Z format (UTC).
   * 
   * @example
   * 2025-01-03T02:26:14Z
   */
  modifyTime?: string;
  /**
   * @remarks
   * Indicates whether the acceleration feature is required.
   * 
   * @example
   * true
   */
  needAcceleration?: boolean;
  /**
   * @remarks
   * The progress of the task step.
   * 
   * @example
   * 100
   */
  progress?: number;
  /**
   * @remarks
   * The sequence number of the task step. A smaller value indicates an earlier execution order.
   * 
   * @example
   * 1
   */
  serial?: number;
  /**
   * @remarks
   * The source connection information.
   */
  srcConnForUser?: ListJobStepResponseBodyJobStepsSrcConnForUser[];
  /**
   * @remarks
   * The status of the task step.
   * 
   * @example
   * ○ Finished
   */
  state?: string;
  /**
   * @remarks
   * The number of subtasks.
   * 
   * @example
   * 1
   */
  subJobCount?: number;
  /**
   * @remarks
   * The step information of the subtask.
   */
  subJobSteps?: ListJobStepResponseBodyJobStepsSubJobSteps[];
  /**
   * @remarks
   * The phase type used to distinguish between the full data and incremental data phases for Redis. Valid values:
   * - full: the full data phase.
   * - inc: the incremental data phase.
   * 
   * @example
   * full
   */
  redisPhaseType?: string;
  static names(): { [key: string]: string } {
    return {
      bootTime: 'BootTime',
      code: 'Code',
      createTime: 'CreateTime',
      destConnForUser: 'DestConnForUser',
      errMsg: 'ErrMsg',
      errorDetails: 'ErrorDetails',
      finishTime: 'FinishTime',
      incLatencyMilliseconds: 'IncLatencyMilliseconds',
      incLatencySeconds: 'IncLatencySeconds',
      jobStepId: 'JobStepId',
      jobStepName: 'JobStepName',
      modifyTime: 'ModifyTime',
      needAcceleration: 'NeedAcceleration',
      progress: 'Progress',
      serial: 'Serial',
      srcConnForUser: 'SrcConnForUser',
      state: 'State',
      subJobCount: 'SubJobCount',
      subJobSteps: 'SubJobSteps',
      redisPhaseType: 'redisPhaseType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bootTime: 'string',
      code: 'string',
      createTime: 'string',
      destConnForUser: { 'type': 'array', 'itemType': ListJobStepResponseBodyJobStepsDestConnForUser },
      errMsg: 'string',
      errorDetails: { 'type': 'array', 'itemType': ListJobStepResponseBodyJobStepsErrorDetails },
      finishTime: 'string',
      incLatencyMilliseconds: 'number',
      incLatencySeconds: 'number',
      jobStepId: 'string',
      jobStepName: 'string',
      modifyTime: 'string',
      needAcceleration: 'boolean',
      progress: 'number',
      serial: 'number',
      srcConnForUser: { 'type': 'array', 'itemType': ListJobStepResponseBodyJobStepsSrcConnForUser },
      state: 'string',
      subJobCount: 'number',
      subJobSteps: { 'type': 'array', 'itemType': ListJobStepResponseBodyJobStepsSubJobSteps },
      redisPhaseType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.destConnForUser)) {
      $dara.Model.validateArray(this.destConnForUser);
    }
    if(Array.isArray(this.errorDetails)) {
      $dara.Model.validateArray(this.errorDetails);
    }
    if(Array.isArray(this.srcConnForUser)) {
      $dara.Model.validateArray(this.srcConnForUser);
    }
    if(Array.isArray(this.subJobSteps)) {
      $dara.Model.validateArray(this.subJobSteps);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListJobStepResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * 200
   */
  code?: string;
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
   * The task step information.
   */
  jobSteps?: ListJobStepResponseBodyJobSteps[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 621BB4F8-3016-4FAA-8D5A-5D3163CC****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * Indicates whether the Console 2.0 API is used.
   * 
   * @example
   * True
   */
  useV2API?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      httpStatusCode: 'HttpStatusCode',
      jobSteps: 'JobSteps',
      requestId: 'RequestId',
      success: 'Success',
      useV2API: 'UseV2API',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      httpStatusCode: 'number',
      jobSteps: { 'type': 'array', 'itemType': ListJobStepResponseBodyJobSteps },
      requestId: 'string',
      success: 'boolean',
      useV2API: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.jobSteps)) {
      $dara.Model.validateArray(this.jobSteps);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

