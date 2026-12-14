// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ReplyTicketRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  content?: string;
  secContent?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  ticketId?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      secContent: 'SecContent',
      ticketId: 'TicketId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      secContent: 'string',
      ticketId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

