// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSkillRequest extends $dara.Model {
  /**
   * @remarks
   * The platform application token issued by the console. If provided, the operation is executed as the user specified by opsUserId or opsUserCode.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * Specifies whether to return the complete file tree. Default value: false. This prevents large response payloads.
   * 
   * @example
   * false
   */
  includeSkillFiles?: boolean;
  /**
   * @remarks
   * The proxy user code, which is unique within the tenant. Used only when the application credential is configured as source_uid.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The proxy user ID, which is the WINNEXO platform user ID. Used only when the application credential is configured as winnexo_uid.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The skill code. This parameter has a value when type is set to skill.
   * 
   * @example
   * string_value
   */
  skillCode?: string;
  /**
   * @remarks
   * The skill name.
   * 
   * @example
   * string_value
   */
  skillName?: string;
  /**
   * @remarks
   * The ID of the tenant to which the task belongs.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  /**
   * @remarks
   * The view mode. Valid values: draft (draft/edit view) and published (published view, default).
   * 
   * @example
   * draft
   */
  viewMode?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      includeSkillFiles: 'includeSkillFiles',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      skillCode: 'skillCode',
      skillName: 'skillName',
      tenantId: 'tenantId',
      viewMode: 'viewMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      includeSkillFiles: 'boolean',
      opsUserCode: 'string',
      opsUserId: 'string',
      skillCode: 'string',
      skillName: 'string',
      tenantId: 'string',
      viewMode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

