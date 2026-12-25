// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EditMetaKnowledgeAssetRequest extends $dara.Model {
  /**
   * @remarks
   * The business knowledge content edited by the user.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  assetDescription?: string;
  /**
   * @remarks
   * The column name. This parameter is used when the content to be edited is a column.
   * 
   * @example
   * test_column
   */
  columnName?: string;
  /**
   * @remarks
   * The physical database ID. You can call the [SearchDatabase](https://help.aliyun.com/document_detail/141876.html) operation to obtain this value.
   * 
   * This parameter is required.
   * 
   * @example
   * 1930****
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
   * The table schema name. This parameter is passed as the schema name only for SQL Server.
   * 
   * @example
   * dbo
   */
  tableSchemaName?: string;
  static names(): { [key: string]: string } {
    return {
      assetDescription: 'AssetDescription',
      columnName: 'ColumnName',
      dbId: 'DbId',
      tableName: 'TableName',
      tableSchemaName: 'TableSchemaName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetDescription: 'string',
      columnName: 'string',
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

