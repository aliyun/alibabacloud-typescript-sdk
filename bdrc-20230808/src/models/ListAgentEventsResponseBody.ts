// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AgentEventContent } from "./AgentEventContent";
import { AgentEventStopReason } from "./AgentEventStopReason";


export class ListAgentEventsResponseBodyDataContent extends $dara.Model {
  /**
   * @remarks
   * The message content blocks.
   */
  content?: AgentEventContent[];
  /**
   * @remarks
   * The file content type. This parameter is returned only for file-related events.
   * 
   * @example
   * application/pdf
   */
  contentType?: string;
  /**
   * @remarks
   * The event ID.
   * 
   * @example
   * evt_00***2gh8
   */
  eventId?: string;
  /**
   * @remarks
   * The file ID. This parameter is returned only for file-related events.
   * 
   * @example
   * file_01***0565
   */
  fileId?: string;
  /**
   * @remarks
   * The tool calling parameters in JSON string format. This parameter is returned only for tool calling events.
   * 
   * @example
   * {"command":"aliyun hbr DescribeRegions"}
   */
  input?: string;
  /**
   * @remarks
   * Indicates whether the tool execution failed. This parameter is returned only for tool result events.
   */
  isError?: boolean;
  /**
   * @remarks
   * The MCP tool calling ID. This parameter is returned only for MCP tool calling events.
   * 
   * @example
   * evt_01***d914
   */
  mcpToolUseId?: string;
  /**
   * @remarks
   * The ID of the associated model_request_start event. This parameter is returned only for span.model_request_end events.
   * 
   * @example
   * evt_01***d914
   */
  modelRequestStartId?: string;
  /**
   * @remarks
   * The tool name. This parameter is returned only for tool calling events.
   * 
   * @example
   * Bash
   */
  name?: string;
  /**
   * @remarks
   * The original file name. This parameter is returned only for file-related events.
   * 
   * @example
   * report.pdf
   */
  originalFilename?: string;
  /**
   * @remarks
   * The time when the event was processed. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1764835200
   */
  processedTime?: number;
  /**
   * @remarks
   * The file size in bytes. This parameter is returned only for file-related events.
   * 
   * @example
   * 1234
   */
  size?: number;
  /**
   * @remarks
   * The logical path of the skill. The format is skill name or skill name/document name, such as alibabacloud-hbr-assistant/ecs_file_backup_standard_edition. This parameter is returned only for events that read skill documents.
   * 
   * @example
   * alibabacloud-cloudbackup-skill/ecs_file_backup_standard_edition
   */
  skillPath?: string;
  /**
   * @remarks
   * The stop reason object. Valid values of the type field: end_turn (normal end), requires_action (waiting for user input), max_tokens (maximum length reached), max_turns (maximum turns reached), cancelled (cancelled), error (execution error), retries_exhausted (retries exhausted), and budget_reached (budget limit reached).
   */
  stopReason?: AgentEventStopReason;
  /**
   * @remarks
   * The tool calling ID. This parameter is returned only for tool calling events.
   * 
   * @example
   * evt_00***2gh8
   */
  toolUseId?: string;
  /**
   * @remarks
   * The event type. Valid values: user.message (user message), text (agent reply), tool_use (tool calling), tool_result (tool execution result), session.status_idle (session idle), and session.status_running (session running).
   * 
   * @example
   * user.message
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      contentType: 'ContentType',
      eventId: 'EventId',
      fileId: 'FileId',
      input: 'Input',
      isError: 'IsError',
      mcpToolUseId: 'McpToolUseId',
      modelRequestStartId: 'ModelRequestStartId',
      name: 'Name',
      originalFilename: 'OriginalFilename',
      processedTime: 'ProcessedTime',
      size: 'Size',
      skillPath: 'SkillPath',
      stopReason: 'StopReason',
      toolUseId: 'ToolUseId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: { 'type': 'array', 'itemType': AgentEventContent },
      contentType: 'string',
      eventId: 'string',
      fileId: 'string',
      input: 'string',
      isError: 'boolean',
      mcpToolUseId: 'string',
      modelRequestStartId: 'string',
      name: 'string',
      originalFilename: 'string',
      processedTime: 'number',
      size: 'number',
      skillPath: 'string',
      stopReason: AgentEventStopReason,
      toolUseId: 'string',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.content)) {
      $dara.Model.validateArray(this.content);
    }
    if(this.stopReason && typeof (this.stopReason as any).validate === 'function') {
      (this.stopReason as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAgentEventsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The response content.
   */
  content?: ListAgentEventsResponseBodyDataContent[];
  /**
   * @remarks
   * The maximum number of results requested.
   * 
   * @example
   * 50
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * ZXZ0OmV2***MmdoOA
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: { 'type': 'array', 'itemType': ListAgentEventsResponseBodyDataContent },
      maxResults: 'number',
      nextToken: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.content)) {
      $dara.Model.validateArray(this.content);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAgentEventsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: ListAgentEventsResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 700683DE-***-7DF9
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListAgentEventsResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

