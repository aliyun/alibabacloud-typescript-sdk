// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RunAgentTaskRequestRunConfig extends $dara.Model {
  /**
   * @remarks
   * The custom agent ID. This parameter specifies the agent that executes the current task. If you do not specify this parameter, the agent parsed from the session or task configuration is used.
   * 
   * @example
   * agt-0hbe4n5gm9uc*****
   */
  agentId?: string;
  /**
   * @remarks
   * The model code. This parameter specifies the model used for the current task. If you do not specify this parameter, the model bound to the agent is used.
   * 
   * @example
   * qwen3.7-plus
   */
  modelId?: string;
  /**
   * @remarks
   * The list of skill IDs. You can specify up to 10 skill IDs. Only the first skill ID is passed through when the command is issued. All skill IDs are stored in the task_skill_relation table for reverse lookup.
   * 
   * @example
   * ["sk-abc","sk-def"]
   */
  skills?: string[];
  static names(): { [key: string]: string } {
    return {
      agentId: 'AgentId',
      modelId: 'ModelId',
      skills: 'Skills',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      modelId: 'string',
      skills: { 'type': 'array', 'itemType': 'string' },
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

export class RunAgentTaskRequestTargets extends $dara.Model {
  /**
   * @remarks
   * The mobile node ID, such as acp-xxx.
   * 
   * @example
   * acp-5hh4a31emkt6u****
   */
  instanceId?: string;
  /**
   * @remarks
   * The session ID. Tasks with the same session ID share the context, such as ses-260702-21b****.
   * 
   * @example
   * ses-260702-21bh****。
   */
  sessionId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      sessionId: 'SessionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      sessionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RunAgentTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The region ID of the mobile node.
   * 
   * @example
   * cn-shanghai
   */
  bizRegionId?: string;
  /**
   * @remarks
   * The list of mobile node IDs. A single request supports up to 100 nodes.
   */
  instanceIds?: string[];
  /**
   * @remarks
   * The maximum number of execution steps for the task to prevent infinite loops. Valid values: 50 to 1000. Default value: 50.
   * 
   * @example
   * 50
   */
  maxSteps?: number;
  /**
   * @remarks
   * The runtime configuration that contains the runtime parameters for the current task, such as skills.
   * 
   * @example
   * {"Skills":["sk-abc","sk-def"]}
   */
  runConfig?: RunAgentTaskRequestRunConfig;
  /**
   * @remarks
   * Specifies whether to write the task artifacts to your OSS.
   * 
   * @example
   * true
   */
  saveArtifacts?: boolean;
  /**
   * @remarks
   * The scheduling plan ID. If specified, the execution record is associated with the corresponding scheduled task to facilitate aggregation by scheduling dimension.
   * 
   * @example
   * sch-260625-pbj2****
   */
  scheduleId?: string;
  /**
   * @remarks
   * The target array. Each element is an object that contains InstanceId and SessionId.
   */
  targets?: RunAgentTaskRequestTargets[];
  /**
   * @remarks
   * The task configuration ID. This ID is used to trigger a task with the specified configuration.
   * 
   * @example
   * tsk-260625-49be****
   */
  taskConfigId?: string;
  /**
   * @remarks
   * The task timeout period in seconds. Valid values: 300 to 3600. Default value: 3600.
   * 
   * @example
   * 3600
   */
  timeoutSeconds?: number;
  /**
   * @remarks
   * The user prompt in natural language. The agent performs operations based on this prompt.
   * 
   * @example
   * Download DingTalk from the app store
   */
  userPrompt?: string;
  static names(): { [key: string]: string } {
    return {
      bizRegionId: 'BizRegionId',
      instanceIds: 'InstanceIds',
      maxSteps: 'MaxSteps',
      runConfig: 'RunConfig',
      saveArtifacts: 'SaveArtifacts',
      scheduleId: 'ScheduleId',
      targets: 'Targets',
      taskConfigId: 'TaskConfigId',
      timeoutSeconds: 'TimeoutSeconds',
      userPrompt: 'UserPrompt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizRegionId: 'string',
      instanceIds: { 'type': 'array', 'itemType': 'string' },
      maxSteps: 'number',
      runConfig: RunAgentTaskRequestRunConfig,
      saveArtifacts: 'boolean',
      scheduleId: 'string',
      targets: { 'type': 'array', 'itemType': RunAgentTaskRequestTargets },
      taskConfigId: 'string',
      timeoutSeconds: 'number',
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
    if(Array.isArray(this.targets)) {
      $dara.Model.validateArray(this.targets);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

