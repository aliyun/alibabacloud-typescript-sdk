// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetModuleTrialAuthInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The module code. Valid values:
   * - **vulFix**: Vulnerability fixing.
   * - **cloudSiem**: Threat detection and response.
   * 
   * @example
   * vulFix
   */
  moduleCode?: string;
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      moduleCode: 'ModuleCode',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      moduleCode: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

