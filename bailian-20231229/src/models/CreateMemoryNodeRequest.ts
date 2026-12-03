// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateMemoryNodeRequest extends $dara.Model {
  /**
   * @remarks
   * The content of the memory snippet. The value must be 1 to 200 characters in length, and can contain Chinese characters, English letters, digits, underscores (_), hyphens (-), periods (.), and colons (:).
   * 
   * This parameter is required.
   * 
   * @example
   * The user likes scrambled eggs with tomatoes
   */
  content?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

