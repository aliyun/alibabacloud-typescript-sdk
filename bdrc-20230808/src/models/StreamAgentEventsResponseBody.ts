// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AgentEventContent } from "./AgentEventContent";
import { AgentEventStopReason } from "./AgentEventStopReason";


export class StreamAgentEventsResponseBodyDelta extends $dara.Model {
  /**
   * @remarks
   * The message content block. The type field indicates the content block type, such as text for a text block, and the text field contains the text content.
   */
  content?: AgentEventContent;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: AgentEventContent,
    };
  }

  validate() {
    if(this.content && typeof (this.content as any).validate === 'function') {
      (this.content as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class StreamAgentEventsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of message content blocks.
   */
  content?: AgentEventContent[];
  /**
   * @remarks
   * The content type of the file. This field is returned only for file-related events.
   * 
   * @example
   * application/pdf
   */
  contentType?: string;
  /**
   * @remarks
   * The incremental output content.
   */
  delta?: StreamAgentEventsResponseBodyDelta;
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
   * The file ID. This field is returned only for file-related events.
   * 
   * @example
   * file_01***0565
   */
  fileId?: string;
  /**
   * @remarks
   * The parameters for the tool invocation in JSON string format. This field is returned only for tool invocation events.
   * 
   * @example
   * {"command":"aliyun hbr DescribeRegions"}
   */
  input?: string;
  /**
   * @remarks
   * Specifies whether an error occurred during tool execution. This field is returned only for tool result events.
   */
  isError?: boolean;
  /**
   * @remarks
   * The ID of the MCP tool invocation. This field is returned only for MCP tool invocation events.
   * 
   * @example
   * evt_01***d914
   */
  mcpToolUseId?: string;
  /**
   * @remarks
   * The ID of the associated model_request_start event. This field is returned only for span.model_request_end events.
   * 
   * @example
   * evt_01***d914
   */
  modelRequestStartId?: string;
  /**
   * @remarks
   * The name of the tool. This field is returned only for tool invocation events.
   * 
   * @example
   * Bash
   */
  name?: string;
  /**
   * @remarks
   * The original file name. This field is returned only for file-related events.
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
   * The unique identifier of the request.
   * 
   * @example
   * 700683DE-***-7DF9
   */
  requestId?: string;
  /**
   * @remarks
   * The size of the file in bytes. This field is returned only for file-related events.
   * 
   * @example
   * 1234
   */
  size?: number;
  /**
   * @remarks
   * The logical path of the skill. The format is skill name or skill name/document name, such as alibabacloud-hbr-assistant/ecs_file_backup_standard_edition. This field is returned only for events that read skill documents.
   * 
   * @example
   * alibabacloud-cloudbackup-skill/ecs_file_backup_standard_edition
   */
  skillPath?: string;
  /**
   * @remarks
   * The stop reason object. Valid values for the type field: end_turn (normal end), requires_action (waiting for user response), max_tokens (maximum length reached), max_turns (maximum turns reached), cancelled (cancelled), error (execution error), retries_exhausted (retries exhausted), and budget_reached (budget limit reached).
   */
  stopReason?: AgentEventStopReason;
  /**
   * @remarks
   * The ID of the tool invocation. This field is returned only for tool invocation events.
   * 
   * @example
   * evt_00***2gh8
   */
  toolUseId?: string;
  /**
   * @remarks
   * The event type. Valid values: user.message (user message), text (agent reply), tool_use (tool invocation), tool_result (tool execution result), session.status_idle (session idle), and session.status_running (session running).
   * 
   * @example
   * user.message
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      contentType: 'ContentType',
      delta: 'Delta',
      eventId: 'EventId',
      fileId: 'FileId',
      input: 'Input',
      isError: 'IsError',
      mcpToolUseId: 'McpToolUseId',
      modelRequestStartId: 'ModelRequestStartId',
      name: 'Name',
      originalFilename: 'OriginalFilename',
      processedTime: 'ProcessedTime',
      requestId: 'RequestId',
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
      delta: StreamAgentEventsResponseBodyDelta,
      eventId: 'string',
      fileId: 'string',
      input: 'string',
      isError: 'boolean',
      mcpToolUseId: 'string',
      modelRequestStartId: 'string',
      name: 'string',
      originalFilename: 'string',
      processedTime: 'number',
      requestId: 'string',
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
    if(this.delta && typeof (this.delta as any).validate === 'function') {
      (this.delta as any).validate();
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

