// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAppDatabaseRecordRequest extends $dara.Model {
  /**
   * @remarks
   * The business ID of the target site. Use a site that the current account has permission to manage and that has standard CMS initialized.
   * 
   * @example
   * WS20261215090000000001
   */
  bizId?: string;
  /**
   * @remarks
   * The idempotency token used to identify the same creation request. Keep the token and request content unchanged when you retry the request.
   * 
   * @example
   * catalog-001-create-01
   */
  clientToken?: string;
  /**
   * @remarks
   * The record in JSON format. The fields must be included in the write whitelist.
   */
  record?: { [key: string]: any };
  /**
   * @remarks
   * The name of the site content table. Use lowercase table names. The available options depend on the operation. For example, products refers to the products table.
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

