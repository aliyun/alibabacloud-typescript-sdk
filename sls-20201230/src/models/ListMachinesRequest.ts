// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListMachinesRequest extends $dara.Model {
  /**
   * @remarks
   * The start row of the query. Default value: 0.
   * 
   * @example
   * 0
   */
  offset?: number;
  /**
   * @remarks
   * The number of entries per page in a paged query. Default value: 100. Maximum value: 500.
   * 
   * @example
   * 10
   */
  size?: number;
  static names(): { [key: string]: string } {
    return {
      offset: 'offset',
      size: 'size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      offset: 'number',
      size: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

