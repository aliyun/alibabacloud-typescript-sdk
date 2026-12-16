// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchUpdateAppDatabaseRecordsRequest extends $dara.Model {
  /**
   * @remarks
   * The business ID of the target site. Specify a site that the current account has permissions to manage and for which standard CMS is initialized.
   * 
   * @example
   * WS20261215090000000001
   */
  bizId?: string;
  /**
   * @remarks
   * The mapping of record UUIDs to expected version numbers. When updating versioned records by using Ids, you must provide a version for each record.
   * 
   * @example
   * {"c45ac3e8-e885-4b8f-91c9-b5b9a3103c21":2}
   */
  expectedRevisions?: { [key: string]: number };
  /**
   * @remarks
   * Used only to clear placeholder data. Only one condition is allowed: is_sample equals true. In this case, set is_deleted to true in Patch and omit Ids.
   */
  filters?: { [key: string]: any }[];
  /**
   * @remarks
   * The UUIDs of the records to be updated. This parameter is mutually exclusive with Filters.
   */
  ids?: string[];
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
   * Contains only the writable columns to be modified. Fields not specified retain their original values.
   * 
   * @example
   * {"title":"Thickened recycled paper bag"}
   */
  patch?: { [key: string]: any };
  /**
   * @remarks
   * The name of the site content table in lowercase. The valid values depend on the operation. For example, products indicates commodities.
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

