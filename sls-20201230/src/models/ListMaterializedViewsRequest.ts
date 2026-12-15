// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListMaterializedViewsRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the materialized view.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * The starting row of the query.
   * 
   * @example
   * 1
   */
  offset?: number;
  /**
   * @remarks
   * Specifies the number of items to query.
   * 
   * @example
   * 10
   */
  size?: number;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      offset: 'offset',
      size: 'size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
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

