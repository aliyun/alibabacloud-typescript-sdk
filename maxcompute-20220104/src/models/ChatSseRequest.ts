// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChatSseRequest extends $dara.Model {
  /**
   * @remarks
   * The type of the agent. Valid values: MaxAgent (default, MaxCompute intelligent assistant) and DataAgent (data analytics agent).
   * 
   * @example
   * DataAgent
   */
  agentType?: string;
  /**
   * @remarks
   * The analysis mode of DataAgent. Valid values: standard (standard mode, where the agent directly reasons and calls tools to complete the analysis) and deep (deep analysis mode, which delegates execution to the deep analysis engine). If you leave this parameter empty, the default mode is used.
   * 
   * @example
   * standard
   */
  analysisMode?: string;
  /**
   * @remarks
   * The ID of an existing analysis run. The value is a 32-character lowercase hexadecimal string. This parameter is used only to re-initiate an interpretation for a completed analysis run. This parameter cannot be used together with prompt, commandId, reportOnCompletion, or the deep mode. Otherwise, a 400 error is returned.
   * 
   * @example
   * 9f8e7d6c5b4a39281706f5e4d3c2b1a0
   */
  analysisRunId?: string;
  /**
   * @remarks
   * The unique identifier for a multi-turn conversation. Conversations with the same chatId share the same context. The value must start with a lowercase letter or a digit, and can contain lowercase letters, digits, underscores (_), and hyphens (-). The length is 1 to 64 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * 1ee04bea-0488-46b6-b85b-827e3cd37e55
   */
  chatId?: string;
  /**
   * @remarks
   * The ID of the preset command. This parameter is used to directly trigger a published command or Solutions workflow. You can call the GetAgentCommands operation to query active commands. When commandId is specified, the analysis pattern and node input are determined by the command definition.
   * 
   * @example
   * task.analyze
   */
  commandId?: string;
  /**
   * @remarks
   * The JSON string passed when starting a new standard DataAgent conversation in a dashboard. The value can be up to 32,768 characters in length. It includes the dashboard ID `dashboardId`, current version `version`, operation intent `intent` (`read` for interpretation, `modify` for modification), and optional `clientFilters` (up to 40 items). You must also provide `prompt`, set `agentType` to `DataAgent`, and omit the command, run ID, and automatic report options.
   * 
   * @example
   * {"dashboardId":"01J8ZYK0Q4M5N6P7R8S9T0V1W2","version":1,"intent":"read"}
   */
  dashboardContext?: string;
  /**
   * @remarks
   * The name of the MaxCompute project. This parameter is used to specify the project context for the current conversation.
   * 
   * @example
   * odps_project
   */
  projectName?: string;
  /**
   * @remarks
   * The identifier of the project schema model. The server does not use this parameter in the current version. Specifying this parameter does not affect the call result.
   * 
   * @example
   * default
   */
  projectSchemaModel?: string;
  /**
   * @remarks
   * The user\"s question. This parameter can be left empty when used with commandId, as the task input is provided by the preset command.
   * 
   * @example
   * What projects do I have
   */
  prompt?: string;
  /**
   * @remarks
   * Specifies whether to automatically generate an interpretation report after the command execute is completed. If you set this parameter to true, commandId must point to a Solutions workflow. Otherwise, a 400 error is returned. Default value: false.
   */
  reportOnCompletion?: boolean;
  /**
   * @remarks
   * The name of the MaxCompute schema. This parameter is used to specify the schema context for the current conversation in the three-level model (project.schema.table).
   * 
   * @example
   * default
   */
  schemaName?: string;
  /**
   * @remarks
   * The ID of the semantic pack. This parameter is used to specify the semantic pack context for DataAgent analysis. This parameter is optional. If you leave this parameter empty, no semantic pack is specified.
   * 
   * @example
   * pack-sales
   */
  semanticPackId?: string;
  /**
   * @remarks
   * The identifier of the call source. This parameter is passed to the agent context along with the request to mark the channel from which the current conversation is initiated.
   * 
   * @example
   * openapi
   */
  source?: string;
  /**
   * @remarks
   * The workflow operation request. The value is a JSON string. This parameter is used to submit structured confirmation information for trial runs or full executions. The gateway verifies the confirmation ID, plan version, and source run record. This parameter is not required for regular conversations.
   * 
   * @example
   * {"action":"sample","confirmation":{"id":"550e8400-e29b-41d4-a716-446655440000","planVersion":"<saved plan version>"}}
   */
  workflowRequest?: string;
  static names(): { [key: string]: string } {
    return {
      agentType: 'agentType',
      analysisMode: 'analysisMode',
      analysisRunId: 'analysisRunId',
      chatId: 'chatId',
      commandId: 'commandId',
      dashboardContext: 'dashboardContext',
      projectName: 'projectName',
      projectSchemaModel: 'projectSchemaModel',
      prompt: 'prompt',
      reportOnCompletion: 'reportOnCompletion',
      schemaName: 'schemaName',
      semanticPackId: 'semanticPackId',
      source: 'source',
      workflowRequest: 'workflowRequest',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentType: 'string',
      analysisMode: 'string',
      analysisRunId: 'string',
      chatId: 'string',
      commandId: 'string',
      dashboardContext: 'string',
      projectName: 'string',
      projectSchemaModel: 'string',
      prompt: 'string',
      reportOnCompletion: 'boolean',
      schemaName: 'string',
      semanticPackId: 'string',
      source: 'string',
      workflowRequest: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

