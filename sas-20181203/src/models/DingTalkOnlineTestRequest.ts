// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DingTalkOnlineTestRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the DingTalk notification configuration.
   * > You can call the [DescribeDingTalk](~~DescribeDingTalk~~) operation to obtain the ID of the DingTalk notification configuration.
   * 
   * This parameter is required.
   * 
   * @example
   * 2373
   */
  id?: number;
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

