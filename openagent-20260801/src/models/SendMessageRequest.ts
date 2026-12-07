// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SendMessageRequestAttachments extends $dara.Model {
  /**
   * @remarks
   * The file name extension.
   * 
   * @example
   * xlsx
   */
  fileExtension?: string;
  /**
   * @remarks
   * The ID of the file after it is uploaded.
   * 
   * @example
   * att_12345678
   */
  fileId?: string;
  /**
   * @remarks
   * The original name of the file.
   * 
   * @example
   * File.xlsx
   */
  sourceName?: string;
  /**
   * @remarks
   * The workspace path.
   * 
   * @example
   * source/att_12345678.xlsx
   */
  workspacePath?: string;
  static names(): { [key: string]: string } {
    return {
      fileExtension: 'fileExtension',
      fileId: 'fileId',
      sourceName: 'sourceName',
      workspacePath: 'workspacePath',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileExtension: 'string',
      fileId: 'string',
      sourceName: 'string',
      workspacePath: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendMessageRequestCommandsPayload extends $dara.Model {
  /**
   * @remarks
   * The skill name snapshot.
   * 
   * @example
   * Intelligent analysis
   */
  name?: string;
  /**
   * @remarks
   * The skill ID.
   * 
   * @example
   * agentcore_example
   */
  skillId?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      skillId: 'skillId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      skillId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendMessageRequestCommands extends $dara.Model {
  /**
   * @remarks
   * The parameter object corresponding to the command type. A skill command must specify the skill to be executed by using `skillId`. The `name` parameter is optional and only saves a snapshot of the display name. It is not involved in execution or authorization judgment. A compact command omits this object.
   */
  payload?: SendMessageRequestCommandsPayload;
  /**
   * @remarks
   * The command type.
   * 
   * @example
   * skill
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      payload: 'payload',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      payload: SendMessageRequestCommandsPayload,
      type: 'string',
    };
  }

  validate() {
    if(this.payload && typeof (this.payload as any).validate === 'function') {
      (this.payload as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendMessageRequestResume extends $dara.Model {
  /**
   * @remarks
   * The ID of the interrupt to be replied to. Obtain this value from `data.outcome.interrupts[].id` in the SSE `RUN_FINISHED` event or the `GetRun` response.
   * 
   * @example
   * interrupt_example_001
   */
  interruptId?: string;
  /**
   * @remarks
   * The interrupt handling result. This parameter is required when `status` is set to `resolved` and must conform to the `responseSchema` of the corresponding interrupt. This parameter is not passed when `status` is set to `cancelled`.
   * 
   * @example
   * {"region":"cn-hangzhou"}
   */
  payload?: any;
  /**
   * @remarks
   * The reply method for the current interrupt. A value of `resolved` indicates that the answer, confirmation, or tool result required by the interrupt is submitted, and the `payload` parameter must be specified. A value of `cancelled` indicates that the interrupt is canceled, and the `payload` parameter is not passed.
   * 
   * @example
   * resolved
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      interruptId: 'interruptId',
      payload: 'payload',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      interruptId: 'string',
      payload: 'any',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendMessageRequest extends $dara.Model {
  /**
   * @remarks
   * The list of attachments.
   */
  attachments?: SendMessageRequestAttachments[];
  /**
   * @remarks
   * The MESSAGE commands. A skill command must include `payload.skillId`. A compact command must be sent separately without a body or attachments.
   */
  commands?: SendMessageRequestCommands[];
  /**
   * @remarks
   * The message text in MESSAGE mode. This parameter cannot be empty. The type parameter can be omitted in this mode.
   * 
   * @example
   * Query the status of the sample resource without making changes
   */
  content?: string;
  /**
   * @remarks
   * The optional fixed model ID.
   * 
   * **Model determination logic when sending a new message**
   * 
   * When sending a new message (`MESSAGE`, the default method), SendMessage determines the model to use in the following order:
   * 
   * 1. **`modelId` is specified**. The specified fixed model is used. You can call `ListAvailableModels` to query available models. If you use your own API key, the key must have the selected model enabled.
   * 2. **`modelId` is omitted, and the current session has a saved model**. The model saved in the session is used. If the model is taken offline, the call fails. You can explicitly specify another available `modelId`.
   * 3. **`modelId` is omitted, no model is selected for the session, and the default model of the account is a specific model**. The fixed model is used. If the model is taken offline, the call fails. You can change the default model of the account or explicitly specify an available `modelId`.
   * 4. **`modelId` is omitted, no model is selected for the session, and the default model of the account is Auto or not set**. The model currently recommended by the system is used. If the recommended model is upgraded and your own API key used for this call does not have the new model enabled, the call fails.
   * 
   * **Compatibility note**. To maintain compatibility with existing integrations, `modelId` remains optional. To determine the model used for the current message, you can explicitly specify `modelId`. To specify a fixed default model for a session that does not have a selected model, you can set the default model of the account to a specific model.
   * 
   * **Resume and reconnect**
   * 
   * - **Resume a run (`RESUME`)**. If `modelId` is specified, the run is resumed by using the specified model. If `modelId` is omitted, the model of the original run is used first.
   * - **Reconnect to a run (`RECONNECT`)**. After a successful reconnection, the specified model is saved to the session for subsequent messages. The original run continues to use the original model. If `modelId` is omitted, the event stream of the original run is resumed, and the current settings of the session are retained.
   * 
   * @example
   * qwen4-max
   * 
   * **if can be null:**
   * false
   */
  modelId?: string;
  /**
   * @remarks
   * The list of interrupt replies. This parameter is required when `type` is set to `RESUME`. You must reply to all pending interrupts at once. Each `interruptId` can appear only once.
   */
  resume?: SendMessageRequestResume[];
  /**
   * @remarks
   * The ID of the active run to resubscribe to. This parameter is required in RECONNECT mode.
   * 
   * @example
   * run_example_001
   */
  runId?: string;
  /**
   * @remarks
   * The request type. Valid values: `MESSAGE` (sends a message), `RESUME` (resumes a run), and `RECONNECT` (reconnects to a run). Default value: `MESSAGE`.
   * 
   * @example
   * MESSAGE
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      attachments: 'attachments',
      commands: 'commands',
      content: 'content',
      modelId: 'modelId',
      resume: 'resume',
      runId: 'runId',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attachments: { 'type': 'array', 'itemType': SendMessageRequestAttachments },
      commands: { 'type': 'array', 'itemType': SendMessageRequestCommands },
      content: 'string',
      modelId: 'string',
      resume: { 'type': 'array', 'itemType': SendMessageRequestResume },
      runId: 'string',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.attachments)) {
      $dara.Model.validateArray(this.attachments);
    }
    if(Array.isArray(this.commands)) {
      $dara.Model.validateArray(this.commands);
    }
    if(Array.isArray(this.resume)) {
      $dara.Model.validateArray(this.resume);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

