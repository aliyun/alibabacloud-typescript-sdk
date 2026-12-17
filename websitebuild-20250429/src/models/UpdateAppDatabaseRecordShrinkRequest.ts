// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAppDatabaseRecordShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The business ID of the destination site. Specify a site that the current account has permissions to manage and that is initialized with standard CMS.
   * 
   * @example
   * WS20261215090000000001
   */
  bizId?: string;
  /**
   * @remarks
   * Required when you modify a record with a version number. Use the revision returned when you read the record. If a version conflict occurs, re-read the record first.
   * 
   * @example
   * 2
   */
  expectedRevision?: number;
  /**
   * @remarks
   * The UUID of the destination record.
   * 
   * @example
   * c45ac3e8-e885-4b8f-91c9-b5b9a3103c21
   */
  id?: string;
  /**
   * @remarks
   * The JSON payload for partially updating the record. The fields must be included in the write whitelist.
   */
  patchShrink?: string;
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
      expectedRevision: 'ExpectedRevision',
      id: 'Id',
      patchShrink: 'Patch',
      table: 'Table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      expectedRevision: 'number',
      id: 'string',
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

