// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAppDatabaseRecordRequest extends $dara.Model {
  /**
   * @remarks
   * The business ID of the target site. Use a site that is managed by the current account and initialized with the standard CMS.
   * 
   * @example
   * WS20261215090000000001
   */
  bizId?: string;
  /**
   * @remarks
   * The idempotency token used to identify a specific creation request. Keep the token and request content unchanged when you retry the request.
   * 
   * @example
   * catalog-001-create-01
   */
  clientToken?: string;
  /**
   * @remarks
   * The record to be created. The keys are writable column names, and the values must match the data types of the columns. To add a product, you must provide the title and slug.
   * 
   * @example
   * {"title":"Recycled paper bag","slug":"paper-bag","status":"draft"}
   */
  record?: { [key: string]: any };
  /**
   * @remarks
   * The name of the site content table. Use lowercase table names. The valid values depend on the operation. For example, products represents product data.
   * 
   * @example
   * products
   */
  table?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      clientToken: 'ClientToken',
      record: 'Record',
      table: 'Table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      clientToken: 'string',
      record: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      table: 'string',
    };
  }

  validate() {
    if(this.record) {
      $dara.Model.validateMap(this.record);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

