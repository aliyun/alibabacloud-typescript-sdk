// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ColumnKnowledgeInfo } from "./ColumnKnowledgeInfo";


export class TableKnowledgeInfo extends $dara.Model {
  /**
   * @remarks
   * The usage instructions for the table.
   * 
   * @example
   * Use order_id to locate orders when querying orders
   */
  assetDescription?: string;
  /**
   * @remarks
   * The last modification time of the business knowledge, in the yyyy-MM-dd HH:mm:ss format.
   * 
   * @example
   * 2026-10-22 10:30:00
   */
  assetModifiedGmt?: string;
  /**
   * @remarks
   * The column list information.
   */
  columnList?: ColumnKnowledgeInfo[];
  /**
   * @remarks
   * The table description in the table creation statement.
   * 
   * @example
   * Order table
   */
  description?: string;
  /**
   * @remarks
   * The knowledge level. It is used to distinguish the generation, confirmation, and lock statuses of the knowledge. A value greater than 3 indicates the locked status.
   * 
   * @example
   * 5
   */
  level?: number;
  /**
   * @remarks
   * The business description of the table, which can be edited by calling EditMetaKnowledgeAsset.
   * 
   * @example
   * Stores order business data
   */
  summary?: string;
  /**
   * @remarks
   * The table name.
   * 
   * @example
   * orders
   */
  tableName?: string;
  static names(): { [key: string]: string } {
    return {
      assetDescription: 'AssetDescription',
      assetModifiedGmt: 'AssetModifiedGmt',
      columnList: 'ColumnList',
      description: 'Description',
      level: 'Level',
      summary: 'Summary',
      tableName: 'TableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetDescription: 'string',
      assetModifiedGmt: 'string',
      columnList: { 'type': 'array', 'itemType': ColumnKnowledgeInfo },
      description: 'string',
      level: 'number',
      summary: 'string',
      tableName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.columnList)) {
      $dara.Model.validateArray(this.columnList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

