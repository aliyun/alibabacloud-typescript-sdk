// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteDingTalkRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the notifications. Separate multiple IDs with commas (,). You can call the [DescribeDingTalk](~~DescribeDingTalk~~) operation to query the IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * 2170,256
   */
  ids?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account). You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      ids: 'Ids',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ids: 'string',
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

