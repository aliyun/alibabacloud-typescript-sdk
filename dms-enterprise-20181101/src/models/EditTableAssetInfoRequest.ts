// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EditTableAssetInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The business description of the table (AI-enhanced description), which is used for semantic table search. If you leave this parameter empty, the original description is cleared.
   * 
   * @example
   * Stores basic user order information, including order status, amount, and shipping address
   */
  assetDescription?: string;
  /**
   * @remarks
   * The database ID. You can call the [ListDatabases](https://help.aliyun.com/document_detail/141873.html) operation to obtain the ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 1***
   */
  dbId?: string;
  /**
   * @remarks
   * The business summary of the table, which is used for semantic table search. If you leave this parameter empty, the original summary is cleared.
   * 
   * @example
   * Primary order table
   */
  summary?: string;
  /**
   * @remarks
   * The table name.
   * 
   * This parameter is required.
   * 
   * @example
   * order_info
   */
  tableName?: string;
  /**
   * @remarks
   * The tenant ID.
   * > Move the pointer over the profile picture in the upper-right corner of the console to view the tenant ID. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * 3***
   */
  tid?: number;
  /**
   * @remarks
   * The Chinese name of the table. If you leave this parameter empty, the original value remains unchanged.
   * 
   * @example
   * Order information table
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      assetDescription: 'AssetDescription',
      dbId: 'DbId',
      summary: 'Summary',
      tableName: 'TableName',
      tid: 'Tid',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetDescription: 'string',
      dbId: 'string',
      summary: 'string',
      tableName: 'string',
      tid: 'number',
      title: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

