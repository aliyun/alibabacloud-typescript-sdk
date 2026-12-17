// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCustomerInvitationListRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the registration record. The value must be a positive integer.
   * 
   * This parameter is required.
   * 
   * @example
   * 10001
   */
  recordId?: number;
  static names(): { [key: string]: string } {
    return {
      recordId: 'RecordId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      recordId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

