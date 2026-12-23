// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddSasModuleTrialRequest extends $dara.Model {
  /**
   * @remarks
   * The language of the request and response. Valid values:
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
   * - **cloudSiem**: Threat analysis and response.
   * 
   * @example
   * vulFix
   */
  moduleCode?: string;
  /**
   * @remarks
   * The ID of the member accounts (Alibaba Cloud accounts) in the resource folder.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the value of this parameter.
   * 
   * @example
   * 127608589417****
   */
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

