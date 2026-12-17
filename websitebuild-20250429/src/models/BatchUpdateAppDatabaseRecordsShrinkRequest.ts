// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchUpdateAppDatabaseRecordsShrinkRequest extends $dara.Model {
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
  expectedRevisionsShrink?: string;
  /**
   * @remarks
   * The filter conditions in JSON format. This parameter is mutually exclusive with ids. All matched records are updated.
   */
  filtersShrink?: string;
  /**
   * @remarks
   * The primary keys of the records to update. This parameter is mutually exclusive with filters.
   */
  idsShrink?: string;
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
  patchShrink?: string;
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

