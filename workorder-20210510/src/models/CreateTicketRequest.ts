// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateTicketRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  categoryId?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  description?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  severity?: number;
  static names(): { [key: string]: string } {
    return {
      categoryId: 'CategoryId',
      description: 'Description',
      severity: 'Severity',
    };
  }

  static types(): { [key: string]: any } {
    return {
      categoryId: 'string',
      description: 'string',
      severity: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

