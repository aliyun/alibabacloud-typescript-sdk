// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CheckRamRoleRequest extends $dara.Model {
  /**
   * @remarks
   * The check mode flag. Pass this query parameter to select the role check operation.
   * 
   * @example
   * NoUse
   */
  check?: string;
  static names(): { [key: string]: string } {
    return {
      check: 'check',
    };
  }

  static types(): { [key: string]: any } {
    return {
      check: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

