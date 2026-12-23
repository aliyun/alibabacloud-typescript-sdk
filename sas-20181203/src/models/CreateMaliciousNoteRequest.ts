// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateMaliciousNoteRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the alert event to which you want to add a note.
   * >You can obtain this parameter by calling the [ListAgentlessMaliciousFiles](~~ListAgentlessMaliciousFiles~~) operation and viewing the NoteId field.
   * 
   * This parameter is required.
   * 
   * @example
   * 80****
   */
  eventId?: number;
  /**
   * @remarks
   * The note to add.
   * 
   * This parameter is required.
   * 
   * @example
   * Ignore
   */
  note?: string;
  /**
   * @remarks
   * The ID of the resource folder member accounts (Alibaba Cloud accounts).
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      eventId: 'EventId',
      note: 'Note',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventId: 'number',
      note: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

