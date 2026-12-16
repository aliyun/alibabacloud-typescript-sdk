// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchUpdateAppDatabaseRecordsShrinkRequest extends $dara.Model {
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
  expectedRevisionsShrink?: string;
  /**
   * @remarks
   * Used only to clear placeholder data. Only one condition is allowed: is_sample equals true. In this case, set is_deleted to true in Patch and omit Ids.
   */
  filtersShrink?: string;
  /**
   * @remarks
   * The UUIDs of the records to be updated. This parameter is mutually exclusive with Filters.
   */
  idsShrink?: string;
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
  patchShrink?: string;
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
      expectedRevisionsShrink: 'ExpectedRevisions',
      filtersShrink: 'Filters',
      idsShrink: 'Ids',
      limit: 'Limit',
      patchShrink: 'Patch',
      table: 'Table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      expectedRevisionsShrink: 'string',
      filtersShrink: 'string',
      idsShrink: 'string',
      limit: 'number',
      patchShrink: 'string',
      table: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

