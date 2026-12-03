// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetContactRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the contact.
   * This parameter is required. If this parameter is not specified, a MissingParameter (400) error is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * 1397591
   */
  contactId?: number;
  static names(): { [key: string]: string } {
    return {
      contactId: 'ContactId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contactId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

