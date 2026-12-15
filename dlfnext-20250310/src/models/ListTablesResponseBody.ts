// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTablesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pagination token used to retrieve the next page of results. A null value indicates that the current query has reached the last page of results.
   * 
   * @example
   * E8ABEB1C3DB893D16576269017992F57
   */
  nextPageToken?: string;
  /**
   * @remarks
   * The list of tables.
   */
  tables?: string[];
  static names(): { [key: string]: string } {
    return {
      nextPageToken: 'nextPageToken',
      tables: 'tables',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nextPageToken: 'string',
      tables: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.tables)) {
      $dara.Model.validateArray(this.tables);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

