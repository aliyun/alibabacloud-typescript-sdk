// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeBruteForceRecordsRequest extends $dara.Model {
  /**
   * @remarks
   * The IP address blocked by the prevention policy for brute-force attacks.
   * 
   * @example
   * 175.106.XX.XX
   */
  blockIp?: string;
  /**
   * @remarks
   * The page number of the current page for paging in a paged query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The instance ID of the server to query.
   * 
   * @example
   * i-bp1fu4aqltf1huhc****
   */
  instanceId?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page for paging in a paged query. Default value: 20. If this parameter is left empty, 20 entries are returned by default. Specify this parameter.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The name or IP address of the server to query.
   * 
   * @example
   * 222.185.XX.XX
   */
  remark?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The member accounts are Alibaba Cloud accounts.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to query this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The status of the defense rule against brute-force attacks. Valid values:
   * - **0**: Invalid.
   * - **1**: Enabled.
   * - **2**: Failed.
   * 
   * @example
   * 1
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      blockIp: 'BlockIp',
      currentPage: 'CurrentPage',
      instanceId: 'InstanceId',
      pageSize: 'PageSize',
      remark: 'Remark',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      resourceOwnerId: 'ResourceOwnerId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blockIp: 'string',
      currentPage: 'number',
      instanceId: 'string',
      pageSize: 'number',
      remark: 'string',
      resourceDirectoryAccountId: 'number',
      resourceOwnerId: 'number',
      status: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

