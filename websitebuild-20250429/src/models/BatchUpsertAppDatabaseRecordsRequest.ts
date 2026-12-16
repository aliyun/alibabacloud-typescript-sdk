// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchUpsertAppDatabaseRecordsRequest extends $dara.Model {
  /**
   * @remarks
   * The business ID of the target site. Specify a site that the current account has permissions to manage and for which the standard CMS is initialized.
   * 
   * @example
   * WS20261215090000000001
   */
  bizId?: string;
  /**
   * @remarks
   * The key used to determine whether a record already exists. Use external_sync_key for products, articles, cases, blogs, and media, type_slug for categories, and relation_edge for content associations.
   * 
   * @example
   * external_sync_key
   */
  conflictKey?: string;
  /**
   * @remarks
   * The maximum number of records to process in this request. The maximum value is 200.
   * 
   * @example
   * 50
   */
  limit?: number;
  /**
   * @remarks
   * The action to take when an active record is matched. require_revision updates the record based on the version, and skip skips existing versioned records.
   * 
   * @example
   * require_revision
   */
  onExisting?: string;
  /**
   * @remarks
   * Each element represents a record and contains the fields that correspond to the conflict key. To update an existing versioned record that matches the conflict key, specify ExpectedRevision in the element.
   */
  records?: { [key: string]: any }[];
  /**
   * @remarks
   * The name of the site content table. Use lowercase letters for the table name. The valid values depend on the operation. For example, products refers to products.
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

