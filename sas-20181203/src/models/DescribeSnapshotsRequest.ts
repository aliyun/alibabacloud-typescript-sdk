// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSnapshotsRequest extends $dara.Model {
  /**
   * @remarks
   * The version of the protection policy. Valid values:
   * 
   * - **1.0.0**: Version 1.0.0.
   * - **2.0.0**: Version 2.0.0.
   * 
   * This parameter is required.
   * 
   * @example
   * 2.0.0
   */
  apiVersion?: string;
  /**
   * @remarks
   * The page number of the page to return. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Specifies whether the server is an Alibaba Cloud ECS instance. Valid values:
   * 
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  isAliYunEcs?: string;
  /**
   * @remarks
   * The region where the server resides.
   * 
   * > This parameter is required if the Uuid parameter is not specified.
   * 
   * @example
   * us-east-1
   */
  machineRegion?: string;
  /**
   * @remarks
   * The name or IP address of the server to query.
   * 
   * @example
   * 192.168.XX.XX
   */
  machineRemark?: string;
  /**
   * @remarks
   * The token that specifies the starting position of the query. If this parameter is left empty, the query starts from the beginning.
   * 
   * > You do not need to specify this parameter for the first call. The response to the first call contains the NextToken for the second call. The response to each subsequent call contains the NextToken for the next call.
   * 
   * @example
   * CAESGgoSChAKDGNvbXBsZXRlVGltZRABCgQiAggAGAAiQAoJAB4SwmEAAAAACjMDLgAAADFTNzMyZDMwMzAzMDM0NzY3YTZjNjI3NjZmNmU3MjcxNjk3NDY5MzY3MjY4****
   */
  nextToken?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page in a paging query.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  pageSize?: number;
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
   * The list of recoverable snapshot statuses. Valid values:
   * - **COMPLETE**: Completed.
   * - **PARTIAL_COMPLETE**: Partially successful.
   * 
   * @example
   * ["COMPLETE"]
   */
  statusList?: string;
  /**
   * @remarks
   * The UUID of the server to query.
   * > You can call the [DescribeBackupPolicy](~~DescribeBackupPolicy~~) operation to obtain this parameter.
   * 
   * @example
   * 061d8042-59ff-416e-bc33-294a1cf5****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      apiVersion: 'ApiVersion',
      currentPage: 'CurrentPage',
      isAliYunEcs: 'IsAliYunEcs',
      machineRegion: 'MachineRegion',
      machineRemark: 'MachineRemark',
      nextToken: 'NextToken',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      statusList: 'StatusList',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apiVersion: 'string',
      currentPage: 'number',
      isAliYunEcs: 'string',
      machineRegion: 'string',
      machineRemark: 'string',
      nextToken: 'string',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      statusList: 'string',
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

