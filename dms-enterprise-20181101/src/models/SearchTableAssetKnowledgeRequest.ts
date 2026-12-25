// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SearchTableAssetKnowledgeRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the database. You can call the [ListDatabases](https://help.aliyun.com/document_detail/141873.html) operation to obtain the ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 1***
   */
  dbId?: number;
  /**
   * @remarks
   * The pagination offset. Default value: 0.
   * 
   * @example
   * 0
   */
  offset?: number;
  /**
   * @remarks
   * The search keyword used for fuzzy matching of knowledge content.
   * 
   * @example
   * Order
   */
  searchKey?: string;
  /**
   * @remarks
   * The filter for the knowledge display type. Valid values include TABLE, COLUMN, SQL, and SEG. If you leave this parameter empty, all types are queried.
   * 
   * @example
   * TABLE
   */
  showType?: string;
  /**
   * @remarks
   * The number of entries to return on each page. Default value: 20.
   * 
   * @example
   * 20
   */
  size?: number;
  /**
   * @remarks
   * The name of the table.
   * 
   * This parameter is required.
   * 
   * @example
   * order_info
   */
  tableName?: string;
  static names(): { [key: string]: string } {
    return {
      dbId: 'DbId',
      offset: 'Offset',
      searchKey: 'SearchKey',
      showType: 'ShowType',
      size: 'Size',
      tableName: 'TableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbId: 'number',
      offset: 'number',
      searchKey: 'string',
      showType: 'string',
      size: 'number',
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

