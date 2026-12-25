// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddLogicTableRouteConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The expression of the routing algorithm. You can refer to the DMS documentation to configure the routing algorithm expression. For more information, see [Routing algorithm configuration](https://help.aliyun.com/document_detail/107594.html).
   * 
   * This parameter is required.
   * 
   * @example
   * #id#%16
   */
  routeExpr?: string;
  /**
   * @remarks
   * The unique key of the routing algorithm.
   * > - You can define a custom route algorithm unique key without any format constraints.
   * > - The unique keys of routing algorithm configurations under the same logical table must be unique.
   * 
   * This parameter is required.
   * 
   * @example
   * id-hash-mod16
   */
  routeKey?: string;
  /**
   * @remarks
   * The ID of the table in the logical database. You can call the [ListLogicTables](https://help.aliyun.com/document_detail/141875.html) operation to obtain the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 4****
   */
  tableId?: number;
  /**
   * @remarks
   * The tenant ID. You can call the [GetUserActiveTenant](https://help.aliyun.com/document_detail/198073.html) operation to obtain the value of this parameter.
   * 
   * @example
   * 4***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      routeExpr: 'RouteExpr',
      routeKey: 'RouteKey',
      tableId: 'TableId',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      routeExpr: 'string',
      routeKey: 'string',
      tableId: 'number',
      tid: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

