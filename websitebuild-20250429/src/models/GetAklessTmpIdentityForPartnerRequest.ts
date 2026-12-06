// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAklessTmpIdentityForPartnerRequest extends $dara.Model {
  /**
   * @remarks
   * The source system code, which can be omitted. This field is reserved for future extensions. Currently, the credential retrieval role is selected based on RoleCode.
   * 
   * @example
   * clouddream
   */
  appCode?: string;
  /**
   * @remarks
   * The zero-trust role code, which is case-sensitive. The default code ai-website-clouddream-oem corresponds to the OEM role, and ai-website-clouddream-oem-provider corresponds to the OEM service provider role. Specify one code per request.
   * 
   * This parameter is required.
   * 
   * @example
   * ai-website-clouddream-oem
   */
  roleCode?: string;
  static names(): { [key: string]: string } {
    return {
      appCode: 'AppCode',
      roleCode: 'RoleCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appCode: 'string',
      roleCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

