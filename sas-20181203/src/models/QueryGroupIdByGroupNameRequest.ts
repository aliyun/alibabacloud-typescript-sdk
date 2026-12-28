// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryGroupIdByGroupNameRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the group to query.
   * 
   * This parameter is required.
   * 
   * @example
   * TestGroupName
   */
  groupName?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud accounts).
   * >Invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 10.12.XX.XX
   */
  sourceIp?: string;
  static names(): { [key: string]: string } {
    return {
      groupName: 'GroupName',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupName: 'string',
      resourceDirectoryAccountId: 'number',
      sourceIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

