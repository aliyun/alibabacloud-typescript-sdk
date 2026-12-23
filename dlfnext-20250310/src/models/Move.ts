// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class Move extends $dara.Model {
  /**
   * @remarks
   * The name of the field.
   * 
   * @example
   * other_col_test
   */
  fieldName?: string;
  /**
   * @remarks
   * The name of the reference field.
   * 
   * @example
   * col_test
   */
  referenceFieldName?: string;
  /**
   * @remarks
   * The type of shift.
   * 
   * @example
   * FIRST
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      fieldName: 'fieldName',
      referenceFieldName: 'referenceFieldName',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fieldName: 'string',
      referenceFieldName: 'string',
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

