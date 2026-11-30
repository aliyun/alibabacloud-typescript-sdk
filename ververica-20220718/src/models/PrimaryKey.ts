// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PrimaryKey extends $dara.Model {
  /**
   * @remarks
   * The primary key column group.
   * 
   * This parameter is required.
   */
  columns?: string[];
  /**
   * @remarks
   * The constraint name.
   * 
   * This parameter is required.
   * 
   * @example
   * pk
   */
  constraintName?: string;
  /**
   * @remarks
   * CONSTRAINT_TYPE_INVALID;
   * CONSTRAINT_TYPE_PRIMARY_KEY;
   * CONSTRAINT_TYPE_UNIQUE;
   * 
   * This parameter is required.
   * 
   * @example
   * CONSTRAINT_TYPE_PRIMARY_KEY
   */
  constraintType?: string;
  /**
   * @remarks
   * Specifies whether the primary key constraint is enforced by the system.
   * 
   * This parameter is required.
   */
  enforced?: boolean;
  static names(): { [key: string]: string } {
    return {
      columns: 'columns',
      constraintName: 'constraintName',
      constraintType: 'constraintType',
      enforced: 'enforced',
    };
  }

  static types(): { [key: string]: any } {
    return {
      columns: { 'type': 'array', 'itemType': 'string' },
      constraintName: 'string',
      constraintType: 'string',
      enforced: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.columns)) {
      $dara.Model.validateArray(this.columns);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

