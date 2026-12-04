// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLogTicketResponseBody extends $dara.Model {
  /**
   * @remarks
   * The Simple Log Service ticket.
   * 
   * @example
   * bpFk***********************************************************************************************************************************************************************************************************************************************************************cNp4
   */
  logTicket?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 173326*******
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      logTicket: 'LogTicket',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      logTicket: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

