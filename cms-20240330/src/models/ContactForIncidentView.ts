// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ContactForIncidentView extends $dara.Model {
  /**
   * @remarks
   * The ID of the contact.
   * 
   * @example
   * "contact-123456"
   */
  contactId?: string;
  /**
   * @remarks
   * The name of the contact.
   * 
   * @example
   * "Zhang San"
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      contactId: 'contactId',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contactId: 'string',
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

