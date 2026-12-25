// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTableKnowledgeInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The physical database ID. You can call the [SearchDatabase](https://help.aliyun.com/document_detail/141876.html) operation to obtain this value.
   * 
   * This parameter is required.
   * 
   * @example
   * 325
   */
  dbId?: number;
  /**
   * @remarks
   * The table name.
   * 
   * This parameter is required.
   * 
   * @example
   * table_name
   */
  tableName?: string;
  /**
   * @remarks
   * The table schema name. For SQL Server, this parameter specifies the schema name.
   * 
   * @example
   * dbo
   */
  tableSchemaName?: string;
  static names(): { [key: string]: string } {
    return {
      dbId: 'DbId',
      tableName: 'TableName',
      tableSchemaName: 'TableSchemaName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbId: 'number',
      tableName: 'string',
      tableSchemaName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

