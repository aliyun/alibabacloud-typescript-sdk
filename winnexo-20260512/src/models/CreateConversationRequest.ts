// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateConversationRequest extends $dara.Model {
  /**
   * @remarks
   * The platform application token issued by the console. If specified, the operation is executed as the user identified by opsUserId or opsUserCode.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * The reserved field.
   * 
   * @example
   * string_value
   */
  metadata?: string;
  /**
   * @remarks
   * The primary key ID of the associated variable.
   * 
   * @example
   * 2676
   */
  objectId?: string;
  /**
   * @remarks
   * The name of the operation object.
   * 
   * @example
   * ["item name"]
   */
  operatingObjectName?: any[];
  /**
   * @remarks
   * The identifier value of the proxy user, which corresponds to the identifier configured in the application credential (winnexo_uid, source_uid, or user attribute code). You must specify either this parameter or opsUserId. If both are specified, opsUserId takes precedence.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The identifier value of the proxy user, which corresponds to the identifier configured in the application credential (winnexo_uid, source_uid, or user attribute code). You must specify either this parameter or opsUserCode. If both are specified, opsUserId takes precedence.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The tenant ID.
   * 
   * @example
   * 10001
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      metadata: 'metadata',
      objectId: 'objectId',
      operatingObjectName: 'operatingObjectName',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      metadata: 'string',
      objectId: 'string',
      operatingObjectName: { 'type': 'array', 'itemType': 'any' },
      opsUserCode: 'string',
      opsUserId: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.operatingObjectName)) {
      $dara.Model.validateArray(this.operatingObjectName);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

