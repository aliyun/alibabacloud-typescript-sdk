// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EditLogicDatabaseRequest extends $dara.Model {
  /**
   * @remarks
   * - To update the alias of the logical database, enter a new alias.
   * - If you do not need to update the alias, you can call the [GetLogicDatabase](https://help.aliyun.com/document_detail/141872.html) or [GetDBTopology](https://help.aliyun.com/document_detail/211425.html) operation to obtain the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * test_logic_db
   */
  alias?: string;
  /**
   * @remarks
   * The physical databases that correspond to the logical database.
   * 
   * This parameter is required.
   */
  databaseIds?: number[];
  /**
   * @remarks
   * The ID of the logical database. You can call the [ListLogicDatabases](https://help.aliyun.com/document_detail/141874.html) operation to obtain the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 1***
   */
  logicDbId?: number;
  /**
   * @remarks
   * The tenant ID. You can call the [GetUserActiveTenant](https://help.aliyun.com/document_detail/198073.html) or [ListUserTenants](https://help.aliyun.com/document_detail/198074.html) operation to obtain the value of this parameter.
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      alias: 'Alias',
      databaseIds: 'DatabaseIds',
      logicDbId: 'LogicDbId',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alias: 'string',
      databaseIds: { 'type': 'array', 'itemType': 'number' },
      logicDbId: 'number',
      tid: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.databaseIds)) {
      $dara.Model.validateArray(this.databaseIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

