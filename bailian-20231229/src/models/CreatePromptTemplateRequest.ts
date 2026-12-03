// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreatePromptTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * The prompt template content.
   * 
   * This parameter is required.
   * 
   * @example
   * Write a Xiaohongshu product recommendation post, add rich emoji elements, summarize at the end, and add relevant tags. Theme: ${theme}
   */
  content?: string;
  /**
   * @remarks
   * The template name.
   * 
   * This parameter is required.
   * 
   * @example
   * Xiaohongshu Copywriting Assistant
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

