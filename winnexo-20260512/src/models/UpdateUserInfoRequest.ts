// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateUserInfoRequest extends $dara.Model {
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
   * The avatar URL.
   * 
   * @example
   * https://example.com/avatar.png
   */
  avatar?: string;
  /**
   * @remarks
   * The language preference. Valid values: zh-CN and en-US.
   * 
   * @example
   * string_value
   */
  languagePreference?: string;
  /**
   * @remarks
   * The name.
   * 
   * @example
   * Sample_Name.pdf
   */
  name?: string;
  /**
   * @remarks
   * The user service description. Maximum length: 1,000 characters.
   * 
   * @example
   * string_value
   */
  offering?: string;
  /**
   * @remarks
   * The proxy user code, which is unique within the tenant. This parameter is used only when the application credential is configured as source_uid.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The proxy user ID, which is the WINNEXO platform user ID. This parameter is used only when the application credential is configured as winnexo_uid.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The user role description. This parameter is used when profileRole is set to Others. Maximum length: 100 characters.
   * 
   * @example
   * string_value
   */
  profileRoleInfo?: string;
  /**
   * @remarks
   * The user self-introduction. Maximum length: 1,000 characters.
   * 
   * @example
   * string_value
   */
  selfIntroduction?: string;
  /**
   * @remarks
   * The effective tenant ID.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      avatar: 'avatar',
      languagePreference: 'languagePreference',
      name: 'name',
      offering: 'offering',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      profileRoleInfo: 'profileRoleInfo',
      selfIntroduction: 'selfIntroduction',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      avatar: 'string',
      languagePreference: 'string',
      name: 'string',
      offering: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      profileRoleInfo: 'string',
      selfIntroduction: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

