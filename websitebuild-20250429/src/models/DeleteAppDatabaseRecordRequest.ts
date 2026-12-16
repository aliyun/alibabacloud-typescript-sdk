// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAppDatabaseRecordRequest extends $dara.Model {
  /**
   * @remarks
   * The business ID of the target site. Use a site that the current account has permissions to manage and that has standard CMS initialized.
   * 
   * @example
   * WS20261215090000000001
   */
  bizId?: string;
  /**
   * @remarks
   * Specifies whether to check reference relationships. This check is mandatory when deleting categories or single pages, and false is not allowed.
   * 
   * @example
   * true
   */
  checkReferences?: boolean;
  /**
   * @remarks
   * Required when modifying a record with a version number. Use the revision returned when reading the record. If a version conflict occurs, re-read the record first.
   * 
   * @example
   * 2
   */
  expectedRevision?: number;
  /**
   * @remarks
   * The UUID of the target record.
   * 
   * @example
   * c45ac3e8-e885-4b8f-91c9-b5b9a3103c21
   */
  id?: string;
  /**
   * @remarks
   * The name of the site content table. Use lowercase table names. The available options depend on the operation. For example, products represents products.
   * 
   * @example
   * products
   */
  table?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      checkReferences: 'CheckReferences',
      expectedRevision: 'ExpectedRevision',
      id: 'Id',
      table: 'Table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      checkReferences: 'boolean',
      expectedRevision: 'number',
      id: 'string',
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

