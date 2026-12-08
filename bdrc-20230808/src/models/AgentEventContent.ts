// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AgentEventContent extends $dara.Model {
  /**
   * @remarks
   * The content text.
   * 
   * @example
   * Hello!
   */
  text?: string;
  /**
   * @remarks
   * The content type.
   * 
   * @example
   * text
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      text: 'Text',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      text: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

