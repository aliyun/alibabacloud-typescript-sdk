// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitAgentToolResultRequest extends $dara.Model {
  /**
   * @remarks
   * The text of the tool result, which is the user\"s response to the follow-up question. Maximum length: 8,000 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * Select Option 1: Use the basic edition of Cloud Backup for ECS file backup
   */
  content?: string;
  /**
   * @remarks
   * The event ID of the associated custom tool calling invoke (the event ID of agent.custom_tool_use).
   * 
   * This parameter is required.
   * 
   * @example
   * evt_00***2gh8
   */
  customToolUseId?: string;
  /**
   * @remarks
   * Specifies whether the tool execution encountered an error. Default value: false.
   */
  isError?: boolean;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      customToolUseId: 'CustomToolUseId',
      isError: 'IsError',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      customToolUseId: 'string',
      isError: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

