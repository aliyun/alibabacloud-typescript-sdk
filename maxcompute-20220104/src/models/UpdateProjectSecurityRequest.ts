// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateProjectSecurityRequest extends $dara.Model {
  /**
   * @remarks
   * The request body parameters.
   * 
   * @example
   * {
   *   "usingAcl":true,
   *   "usingPolicy":true,
   *   "objectCreatorHasAccessPermission":true,
   *   "objectCreatorHasGrantPermission":true,
   *   "labelSecurity":true,
   *   "enableDownloadPrivilege":true,
   *   "projectProtection":
   *   {
   *   "protected": true/false
   *   "exceptionPolicy":""
   *   },
   * 
   * }
   */
  body?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

