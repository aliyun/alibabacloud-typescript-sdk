// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RunAgentTaskRequestRunConfigArtifact extends $dara.Model {
  /**
   * @remarks
   * The artifact destination type: OSS, CLOUD_PHONE_LOCAL, or OSSFS_MOUNT. If this parameter is omitted, only OSS is identified by the Uri prefix, and the device path must be explicitly declared. OSSFS_MOUNT is currently rolled out as a canary release feature based on the account whitelist. If a non-whitelisted account specifies this type, the request is synchronously rejected before the task is created, and the UnsupportedOssfsArtifactTarget error code is returned. CLOUD_PHONE_LOCAL is not subject to the whitelist restriction.
   * 
   * @example
   * OSS
   */
  type?: string;
  /**
   * @remarks
   * The artifact target directory. When Type is set to OSS, the value is in the oss://bucket/prefix/ format and must be the same as the bound workspace storage. Custom artifact buckets are not supported in the current phase. When Type is set to a local or mounted path, the value is the absolute directory on the device.
   * 
   * @example
   * oss://bucket/tasks/task-1/
   */
  uri?: string;
  static names(): { [key: string]: string } {
    return {
      type: 'Type',
      uri: 'Uri',
    };
  }

  static types(): { [key: string]: any } {
    return {
      type: 'string',
      uri: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RunAgentTaskRequestRunConfigInputFiles extends $dara.Model {
  /**
   * @remarks
   * The attachment source type: OSS, CLOUD_PHONE_LOCAL, or OSSFS_MOUNT. The attachment source does not verify the account whitelist. The path visibility of OSSFS_MOUNT is determined by the client-side runtime.
   * 
   * @example
   * OSS
   */
  sourceType?: string;
  /**
   * @remarks
   * The attachment address. When SourceType is set to OSS, this is an HTTPS presigned download URL that supports the GET method. When SourceType is set to CLOUD_PHONE_LOCAL or OSSFS_MOUNT, this is the absolute path on the device.
   * 
   * @example
   * https://bucket.oss-cn-hangzhou.aliyuncs.com/uid/task-input/req/a.png?Expires=..&Signature=..
   */
  uri?: string;
  static names(): { [key: string]: string } {
    return {
      sourceType: 'SourceType',
      uri: 'Uri',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sourceType: 'string',
      uri: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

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
   * The artifact destination. This parameter is optional. If this parameter is not specified, the existing semantics of SaveArtifacts are used, and artifacts are saved to the default instance directory of the bound workspace bucket. When Type is set to OSSFS_MOUNT, it is a canary release feature and is currently available only to user accounts. If a non-user account specifies this type, the request is synchronously rejected before the task is created, and the UnsupportedOssfsArtifactTarget error code is returned. CLOUD_PHONE_LOCAL is not subject to this restriction. Only version 2612W1 is supported.
   * 
   * @example
   * {"Type":"OSSFS_MOUNT","Uri":"/mnt/qwen/output/"}
   */
  artifact?: RunAgentTaskRequestRunConfigArtifact;
  /**
   * @remarks
   * The list of task attachments. The SourceType of all attachments within the same task must be consistent, with a maximum of 5 attachments. By default, 15 file types are allowed: videos (mp4, mov, mkv, avi), images (jpg, jpeg, png), and plain text (txt, md, html, json, csv, xml, yaml, log), and the whitelist can be extended online. The size of a single file is validated by the frontend (videos and images ≤ 100 MB, plain text ≤ 500 MB). Authorization is borne by the address itself, and no AccessToken is required. Only version 2612W1 is supported.
   * 
   * @example
   * [{"SourceType":"OSS","Uri":"https://bucket.oss-cn-hangzhou.aliyuncs.com/uid/task-input/req/a.png?Expires=..&Signature=..","Name":"a.png"}]
   */
  inputFiles?: RunAgentTaskRequestRunConfigInputFiles[];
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
      artifact: 'Artifact',
      inputFiles: 'InputFiles',
      modelId: 'ModelId',
      skills: 'Skills',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      artifact: RunAgentTaskRequestRunConfigArtifact,
      inputFiles: { 'type': 'array', 'itemType': RunAgentTaskRequestRunConfigInputFiles },
      modelId: 'string',
      skills: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(this.artifact && typeof (this.artifact as any).validate === 'function') {
      (this.artifact as any).validate();
    }
    if(Array.isArray(this.inputFiles)) {
      $dara.Model.validateArray(this.inputFiles);
    }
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
   * Specifies whether to write the task artifacts to the user\"s OSS.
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

