// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QuerySourceModelResponseBody extends $dara.Model {
  /**
   * @remarks
   * The data rows in the query result. If no data is matched, an empty array [] is returned.
   */
  data?: string[][];
  /**
   * @remarks
   * The column names matched by this query. The order corresponds one-to-one with the values in each data row. If no results are found, an empty array [] is returned.
   */
  header?: string[];
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      header: 'header',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': { 'type': 'array', 'itemType': 'string' } },
      header: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    if(Array.isArray(this.header)) {
      $dara.Model.validateArray(this.header);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

