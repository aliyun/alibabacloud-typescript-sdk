// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ContextualFile } from "./ContextualFile";
import { ContextualMessage } from "./ContextualMessage";


export class ContextualAnswerRequest extends $dara.Model {
  /**
   * @remarks
   * The file content involved in the current Q&A. Use the response of the ContextualRetrieval operation as the input parameter.
   */
  files?: ContextualFile[];
  /**
   * @remarks
   * The conversation history and tool calling history. The latest message is at the end (index n-1), and the oldest message is at the beginning (index 0). The messages must be in user-assistant pairs, with a total of 2*n+1 messages, and the length of the latest question cannot exceed 1,000 characters. The conversation history is limited to 100 messages.
   * 
   * This parameter is required.
   */
  messages?: ContextualMessage[];
  /**
   * @remarks
   * The name of the project. For more information about how to obtain the project name, see [Create a project](https://www.alibabacloud.com/help/en/imm/getting-started/create-a-project-1).
   * 
   * This parameter is required.
   * 
   * @example
   * test-project
   */
  projectName?: string;
  static names(): { [key: string]: string } {
    return {
      files: 'Files',
      messages: 'Messages',
      projectName: 'ProjectName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      files: { 'type': 'array', 'itemType': ContextualFile },
      messages: { 'type': 'array', 'itemType': ContextualMessage },
      projectName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.files)) {
      $dara.Model.validateArray(this.files);
    }
    if(Array.isArray(this.messages)) {
      $dara.Model.validateArray(this.messages);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

