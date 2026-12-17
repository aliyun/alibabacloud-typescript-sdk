// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchUpsertAppDatabaseRecordsRequest extends $dara.Model {
  /**
   * @remarks
   * The business ID of the target site. Use a site that is managed by the current account and has the standard CMS initialized.
   * 
   * @example
   * WS20261215090000000001
   */
  bizId?: string;
  /**
   * @remarks
   * The key used to determine whether a record already exists. Use external_sync_key for products, articles, cases, blogs, and media. Use type_slug for categories. Use relation_edge for content associations.
   * 
   * @example
   * external_sync_key
   */
  conflictKey?: string;
  /**
   * @remarks
   * The maximum number of records to process in this request. Maximum value: 200.
   * 
   * @example
   * 50
   */
  limit?: number;
  /**
   * @remarks
   * The action to take when an active record is matched. require_revision updates the record by version. skip skips existing versioned records.
   * 
   * @example
   * require_revision
   */
  onExisting?: string;
  /**
   * @remarks
   * The array of records. The fields must be included in the write whitelist.
   */
  records?: { [key: string]: any }[];
  /**
   * @remarks
   * The name of the site content table. Use lowercase letters for the table name. The valid values depend on the operation. For example, products represents products.
   * 
   * @example
   * products
   */
  table?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      conflictKey: 'ConflictKey',
      limit: 'Limit',
      onExisting: 'OnExisting',
      records: 'Records',
      table: 'Table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      conflictKey: 'string',
      limit: 'number',
      onExisting: 'string',
      records: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      table: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.records)) {
      $dara.Model.validateArray(this.records);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

