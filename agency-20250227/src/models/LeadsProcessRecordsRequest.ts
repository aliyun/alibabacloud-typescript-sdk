// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class LeadsProcessRecordsRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the lead. This parameter is required.
   * 
   * This parameter is required.
   * 
   * @example
   * 12321
   */
  leadsId?: number;
  static names(): { [key: string]: string } {
    return {
      leadsId: 'LeadsId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      leadsId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

