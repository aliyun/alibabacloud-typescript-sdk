// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLineageLogicalObjectResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The name of the catalog to which the object belongs.
   * 
   * @example
   * adb
   */
  catalog?: string;
  /**
   * @remarks
   * The logical name of the column. This field is empty when a table or view is queried.
   * 
   * @example
   * order_id
   */
  column?: string;
  /**
   * @remarks
   * The object type. A value of TABLE indicates a table, TABLE_COLUMN indicates a column in a table, VIEW indicates a view, and VIEW_COLUMN indicates a column in a view.
   * 
   * @example
   * TABLE_COLUMN
   */
  objectType?: string;
  /**
   * @remarks
   * The name of the database to which the object belongs.
   * 
   * @example
   * sales
   */
  schema?: string;
  /**
   * @remarks
   * The name of the table or view that corresponds to the object.
   * 
   * @example
   * orders
   */
  table?: string;
  static names(): { [key: string]: string } {
    return {
      catalog: 'Catalog',
      column: 'Column',
      objectType: 'ObjectType',
      schema: 'Schema',
      table: 'Table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      catalog: 'string',
      column: 'string',
      objectType: 'string',
      schema: 'string',
      table: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetLineageLogicalObjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * The current logical information of the lineage object. If no matching metadata is found, only the object type is returned and the other names are left empty.
   */
  data?: GetLineageLogicalObjectResponseBodyData;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 1AD222E9-E606-4A42-BF6D-8A4442913CEF
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetLineageLogicalObjectResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

