// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetRegistryScanDayNumRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the resource folder member accounts (Alibaba Cloud account).
   * >Invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * Specifies the number of days for the image scan scope.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  scanDayNum?: number;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      scanDayNum: 'ScanDayNum',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      scanDayNum: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

