// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchUpdateAppDatabaseRecordsRequest extends $dara.Model {
  /**
   * @remarks
   * The business ID of the target site. Specify a site that the current account has permissions to manage and that has standard CMS initialized.
   * 
   * @example
   * WS20261215090000000001
   */
  bizId?: string;
  /**
   * @remarks
   * The mapping from primary keys to expected versions.
   */
  expectedRevisions?: { [key: string]: number };
  /**
   * @remarks
   * The filter conditions in JSON format. This parameter is mutually exclusive with ids. All matched records are updated.
   */
  filters?: { [key: string]: any }[];
  /**
   * @remarks
   * The primary keys of the records to update. This parameter is mutually exclusive with filters.
   */
  ids?: string[];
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
   * The unified update payload in JSON format. The fields must be included in the write whitelist.
   */
  patch?: { [key: string]: any };
  /**
   * @remarks
   * The name of the site content table. Use lowercase letters for the table name. The valid values depend on the operation. For example, products indicates commodities.
   * 
   * @example
   * products
   */
  table?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      expectedRevisions: 'ExpectedRevisions',
      filters: 'Filters',
      ids: 'Ids',
      limit: 'Limit',
      patch: 'Patch',
      table: 'Table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      expectedRevisions: { 'type': 'map', 'keyType': 'string', 'valueType': 'number' },
      filters: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      ids: { 'type': 'array', 'itemType': 'string' },
      limit: 'number',
      patch: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      table: 'string',
    };
  }

  validate() {
    if(this.expectedRevisions) {
      $dara.Model.validateMap(this.expectedRevisions);
    }
    if(Array.isArray(this.filters)) {
      $dara.Model.validateArray(this.filters);
    }
    if(Array.isArray(this.ids)) {
      $dara.Model.validateArray(this.ids);
    }
    if(this.patch) {
      $dara.Model.validateMap(this.patch);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

