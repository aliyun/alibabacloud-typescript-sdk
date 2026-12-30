// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLineageObjectNameResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The canonical physical identifier of the lineage object, which can be used as the ObjectName parameter in the GetLineageEdges or GetLineageLogicalObject operation.
   * 
   * @example
   * TABLE_COLUMN.adb.123456.col_1
   */
  objectName?: string;
  /**
   * @remarks
   * The query granularity. A value of TABLE indicates a table or view, and a value of COLUMN indicates a column in a table or view.
   * 
   * @example
   * COLUMN
   */
  objectType?: string;
  static names(): { [key: string]: string } {
    return {
      objectName: 'ObjectName',
      objectType: 'ObjectType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      objectName: 'string',
      objectType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetLineageObjectNameResponseBody extends $dara.Model {
  /**
   * @remarks
   * The canonical physical identifier and object type of the lineage object.
   */
  data?: GetLineageObjectNameResponseBodyData;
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
      data: GetLineageObjectNameResponseBodyData,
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

