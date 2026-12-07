// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateUserWithGroupsRequest extends $dara.Model {
  /**
   * @remarks
   * The platform application token issued by the console. If this parameter is passed, the operation is executed as the user specified by opsUserId or opsUserCode.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * The display name of the user. The name must be unique within the tenant and can be up to 100 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * string_value
   */
  displayName?: string;
  /**
   * @remarks
   * The identifier of the proxy user, which corresponds to the identifier configured in the application credential (winnexo_uid, source_uid, or user attribute code). Pass either this parameter or opsUserId. If both are passed, opsUserId takes precedence.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The identifier of the proxy user, which corresponds to the identifier configured in the application credential (winnexo_uid, source_uid, or user attribute code). Pass either this parameter or opsUserCode. If both are passed, opsUserId takes precedence.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The Base64-encoded ciphertext of the password encrypted by using the RSA-OAEP-SHA256 algorithm.
   * 
   * This parameter is required.
   * 
   * @example
   * string_value
   */
  passwordEncrypted?: string;
  /**
   * @remarks
   * The list of initial system role codes. If this parameter is not passed, `APPLICATION_USER` is used by default.
   * 
   * @example
   * ["SYSTEM_ADMIN"]
   */
  roleCodes?: string[];
  /**
   * @remarks
   * The tenant ID. This is a common parameter. For winnexo-cli, pass this parameter explicitly by using `--tenant-id`.
   * 
   * @example
   * string_value
   */
  tenantId?: string;
  /**
   * @remarks
   * The list of initial user group IDs. You can specify up to 100 user group IDs. All user groups must belong to the current tenant.
   * 
   * @example
   * ["7ea8973f-7a5c-4e8a-956b-4fe0e7e2eb11"]
   */
  userGroupIds?: string[];
  /**
   * @remarks
   * The WINNEXO logon account. This is a unique identifier and cannot be empty.
   * 
   * This parameter is required.
   * 
   * @example
   * exampleAccountId
   */
  wnAccountId?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      displayName: 'displayName',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      passwordEncrypted: 'passwordEncrypted',
      roleCodes: 'roleCodes',
      tenantId: 'tenantId',
      userGroupIds: 'userGroupIds',
      wnAccountId: 'wnAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      displayName: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      passwordEncrypted: 'string',
      roleCodes: { 'type': 'array', 'itemType': 'string' },
      tenantId: 'string',
      userGroupIds: { 'type': 'array', 'itemType': 'string' },
      wnAccountId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.roleCodes)) {
      $dara.Model.validateArray(this.roleCodes);
    }
    if(Array.isArray(this.userGroupIds)) {
      $dara.Model.validateArray(this.userGroupIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

