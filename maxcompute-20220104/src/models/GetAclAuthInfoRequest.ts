// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAclAuthInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The operation to be checked. Valid values: SELECT and DESCRIBE.
   * 
   * This parameter is required.
   * 
   * @example
   * SELECT
   */
  actionType?: string;
  /**
   * @remarks
   * The array of object names for which permissions need to be checked. The objects in the array must belong to the same project, schema, and object type.
   * 
   * @example
   * ["sales_daily"]
   */
  body?: string[];
  /**
   * @remarks
   * The object type to be checked. Valid values: TABLE, FUNCTION, and RESOURCE.
   * 
   * This parameter is required.
   * 
   * @example
   * TABLE
   */
  objectType?: string;
  /**
   * @remarks
   * The name of the schema to which the object belongs.
   * 
   * @example
   * default
   */
  schemaName?: string;
  static names(): { [key: string]: string } {
    return {
      actionType: 'actionType',
      body: 'body',
      objectType: 'objectType',
      schemaName: 'schemaName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionType: 'string',
      body: { 'type': 'array', 'itemType': 'string' },
      objectType: 'string',
      schemaName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.body)) {
      $dara.Model.validateArray(this.body);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

