// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateScheduledTaskRequestRunConfig extends $dara.Model {
  /**
   * @remarks
   * The custom agent ID. This parameter specifies the agent to use for each trigger. If you do not specify this parameter, the official mobile_use_agent is used by default.
   * 
   * @example
   * agt-0muk99r30hc7*****
   */
  agentId?: string;
  /**
   * @remarks
   * The JSON string of extended parameters.
   * 
   * @example
   * {"batchSize":"1000"}
   */
  extraParams?: string;
  /**
   * @remarks
   * The maximum number of execution steps.
   * 
   * @example
   * 10
   */
  maxSteps?: number;
  /**
   * @remarks
   * The list of skill IDs. You can specify up to 1 skill ID. The value is written to aim_task_config.run_config when the scheduled task is created and read when the callback is delivered.
   * 
   * @example
   * ["sk-abc"]
   */
  skills?: string[];
  /**
   * @remarks
   * The timeout period in seconds.
   * 
   * @example
   * 3600
   */
  timeoutSeconds?: number;
  static names(): { [key: string]: string } {
    return {
      agentId: 'AgentId',
      extraParams: 'ExtraParams',
      maxSteps: 'MaxSteps',
      skills: 'Skills',
      timeoutSeconds: 'TimeoutSeconds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      extraParams: 'string',
      maxSteps: 'number',
      skills: { 'type': 'array', 'itemType': 'string' },
      timeoutSeconds: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.skills)) {
      $dara.Model.validateArray(this.skills);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateScheduledTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The cron expression.
   * 
   * This parameter is required.
   * 
   * @example
   * 0 0 * * *
   */
  cronExpression?: string;
  /**
   * @remarks
   * The list of instance IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * ["ai-instance-001"]
   */
  instanceIds?: string[];
  /**
   * @remarks
   * The maximum number of executions.
   * 
   * @example
   * 1
   */
  maxExecutions?: number;
  /**
   * @remarks
   * The run configuration.
   * 
   * @example
   * {"maxSteps":10,"timeoutSeconds":3600}
   */
  runConfig?: CreateScheduledTaskRequestRunConfig;
  /**
   * @remarks
   * The name of the task.
   * 
   * This parameter is required.
   * 
   * @example
   * Auto-reply to DingTalk messages
   */
  taskName?: string;
  /**
   * @remarks
   * The user prompt.
   * 
   * This parameter is required.
   * 
   * @example
   * Open DingTalk and reply to the first 5 unread messages
   */
  userPrompt?: string;
  static names(): { [key: string]: string } {
    return {
      cronExpression: 'CronExpression',
      instanceIds: 'InstanceIds',
      maxExecutions: 'MaxExecutions',
      runConfig: 'RunConfig',
      taskName: 'TaskName',
      userPrompt: 'UserPrompt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cronExpression: 'string',
      instanceIds: { 'type': 'array', 'itemType': 'string' },
      maxExecutions: 'number',
      runConfig: CreateScheduledTaskRequestRunConfig,
      taskName: 'string',
      userPrompt: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.instanceIds)) {
      $dara.Model.validateArray(this.instanceIds);
    }
    if(this.runConfig && typeof (this.runConfig as any).validate === 'function') {
      (this.runConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

