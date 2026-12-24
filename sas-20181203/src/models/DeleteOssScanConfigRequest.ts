// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteOssScanConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The configuration ID. You can call the [ListOssScanConfig](~~ListOssScanConfig~~) operation to obtain this parameter.
   * 
   * @example
   * 1589
   */
  id?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > To obtain this parameter, invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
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

