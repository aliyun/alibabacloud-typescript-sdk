// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyAppVulScanCycleRequest extends $dara.Model {
  /**
   * @remarks
   * The application vulnerability scanning epoch. Valid values:
   * - 1week
   * - 2weeks
   * - 3days
   * 
   * @example
   * 1week
   */
  cycle?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to retrieve this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: string;
  static names(): { [key: string]: string } {
    return {
      cycle: 'Cycle',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cycle: 'string',
      resourceDirectoryAccountId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

