// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteInstallCodeRequest extends $dara.Model {
  /**
   * @remarks
   * The installation code.
   * >You can call the [DescribeInstallCodes](~~DescribeInstallCodes~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 1q****
   */
  captchaCode?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The member account is an Alibaba Cloud account.
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to retrieve this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      captchaCode: 'CaptchaCode',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      captchaCode: 'string',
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

