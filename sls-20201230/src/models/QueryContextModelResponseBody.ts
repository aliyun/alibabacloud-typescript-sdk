// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryContextModelResponseBody extends $dara.Model {
  /**
   * @remarks
   * The array of result rows. Each row is an array whose elements correspond one-to-one in order with the header. An empty array [] is returned if no matches are found.
   */
  data?: string[][];
  /**
   * @remarks
   * The array of column names. The columns vary based on the projection in the SPL query. If no explicit projection is specified, the default columns are kind, metadata, schema, and spec.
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

