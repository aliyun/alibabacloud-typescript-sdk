// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeBinarySecurityPoliciesRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the current page returned in a paging query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The policy name.
   * 
   * @example
   * policy-auto-5patxz
   */
  name?: string;
  /**
   * @remarks
   * The maximum number of entries per page returned in a paging query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member account in the resource folder, which is an Alibaba Cloud account.
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 59.82.XXX.XXX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The policy status. Valid values:
   * - **enabled**: Enabled.
   * - **disabled**: Disabled.
   * 
   * @example
   * enabled
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      name: 'Name',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      resourceOwnerId: 'ResourceOwnerId',
      sourceIp: 'SourceIp',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      name: 'string',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      resourceOwnerId: 'number',
      sourceIp: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

