// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeMachineCanRebootRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The type of vulnerability that requires a restart to take effect. Valid values:
   * - cve: Linux system vulnerability
   * - sys: Windows system vulnerability
   * 
   * This parameter is required. If you do not specify this parameter, the service returns an HTTP 400 fault with the error message "illegal parameter, param is type".
   * 
   * @example
   * sys
   */
  type?: string;
  /**
   * @remarks
   * The UUID of the machine to be restarted.
   * 
   * This parameter is required. If you do not specify this parameter, the service returns an HTTP 400 fault with the error message "illegal parameter, param is uuid".
   * 
   * @example
   * 5b268326-273e-44fc-a0e3-9482435c****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      type: 'Type',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      type: 'string',
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

