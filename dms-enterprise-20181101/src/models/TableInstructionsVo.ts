// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TableInstructionsVO extends $dara.Model {
  /**
   * @remarks
   * The creation time of the business knowledge, in the yyyy-MM-dd HH:mm:ss format.
   * 
   * @example
   * 2026-10-22 10:00:00
   */
  assetCreatedGmt?: string;
  /**
   * @remarks
   * The usage instructions for the table, derived from the instructions content in the table knowledge parsing result.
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
   * The database ID in DMS.
   * 
   * @example
   * 101
   */
  dbId?: number;
  /**
   * @remarks
   * The database type, such as mysql for MySQL.
   * 
   * @example
   * mysql
   */
  dbType?: string;
  /**
   * @remarks
   * The summary of the business knowledge for the table.
   * 
   * @example
   * Order business data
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
      assetCreatedGmt: 'AssetCreatedGmt',
      assetDescription: 'AssetDescription',
      assetModifiedGmt: 'AssetModifiedGmt',
      dbId: 'DbId',
      dbType: 'DbType',
      summary: 'Summary',
      tableName: 'TableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetCreatedGmt: 'string',
      assetDescription: 'string',
      assetModifiedGmt: 'string',
      dbId: 'number',
      dbType: 'string',
      summary: 'string',
      tableName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

