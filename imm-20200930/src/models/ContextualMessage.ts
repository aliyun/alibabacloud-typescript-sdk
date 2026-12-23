// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ContextualFile } from "./ContextualFile";


export class ContextualMessage extends $dara.Model {
  /**
   * @remarks
   * The message content.
   * 
   * @example
   * Hello
   */
  content?: string;
  /**
   * @remarks
   * The list of files in the conversation.
   */
  files?: ContextualFile[];
  /**
   * @remarks
   * The conversation role.
   * 
   * @example
   * user
   */
  role?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      files: 'Files',
      role: 'Role',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      files: { 'type': 'array', 'itemType': ContextualFile },
      role: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.files)) {
      $dara.Model.validateArray(this.files);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

