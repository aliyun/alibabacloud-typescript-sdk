// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListMaterializedViewsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of items returned on the current page.
   * 
   * @example
   * 10
   */
  count?: number;
  /**
   * @remarks
   * The list of materialized views.
   */
  materializedViews?: string[];
  /**
   * @remarks
   * The total number of items.
   * 
   * @example
   * 20
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'count',
      materializedViews: 'materializedViews',
      total: 'total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      materializedViews: { 'type': 'array', 'itemType': 'string' },
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.materializedViews)) {
      $dara.Model.validateArray(this.materializedViews);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

