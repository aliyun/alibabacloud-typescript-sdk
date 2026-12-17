// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAppDatabaseRecordRequest extends $dara.Model {
  /**
   * @remarks
   * The business ID of the target site. Specify a site that the current account has permissions to manage and that is initialized with the standard CMS.
   * 
   * @example
   * WS20261215090000000001
   */
  bizId?: string;
  /**
   * @remarks
   * The UUID of the record. You cannot specify both Id and LookupKey.
   * 
   * @example
   * c45ac3e8-e885-4b8f-91c9-b5b9a3103c21
   */
  id?: string;
  /**
   * @remarks
   * The array of allowed expanded association aliases.
   */
  include?: string[];
  /**
   * @remarks
   * Specifies whether to include soft-deleted primary records. Default value: false.
   * 
   * @example
   * false
   */
  includeDeleted?: boolean;
  /**
   * @remarks
   * Specifies whether to include soft-deleted child records when expanding associated data. Default value: false.
   * 
   * @example
   * false
   */
  includeDeletedChildren?: boolean;
  /**
   * @remarks
   * The unique business key in JSON format. Specify at least one of Id and LookupKey.
   */
  lookupKey?: { [key: string]: any };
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
      id: 'Id',
      include: 'Include',
      includeDeleted: 'IncludeDeleted',
      includeDeletedChildren: 'IncludeDeletedChildren',
      lookupKey: 'LookupKey',
      table: 'Table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      id: 'string',
      include: { 'type': 'array', 'itemType': 'string' },
      includeDeleted: 'boolean',
      includeDeletedChildren: 'boolean',
      lookupKey: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      table: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.include)) {
      $dara.Model.validateArray(this.include);
    }
    if(this.lookupKey) {
      $dara.Model.validateMap(this.lookupKey);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

