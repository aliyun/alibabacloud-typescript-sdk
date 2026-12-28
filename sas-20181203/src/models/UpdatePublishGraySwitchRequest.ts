// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdatePublishGraySwitchRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable the feature. Valid values:
   * - **1**: Enabled.
   * - **0**: Disabled.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  graySwitchStatus?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      graySwitchStatus: 'GraySwitchStatus',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      graySwitchStatus: 'number',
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

