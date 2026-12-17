// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QuerySnapshotJobListRequest extends $dara.Model {
  /**
   * @remarks
   * The latest time when the snapshot job was created.
   * 
   * - Specify the time in the ISO 8601 standard. The time must be in UTC.
   * - Format: YYYY-MM-DDThh:mm:ssZ.
   * 
   * @example
   * 2014-01-12T12:00:00Z
   */
  endOfJobCreatedTimeRange?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page in a paging query.
   * 
   * - Valid values: **[1,300\]**.
   * - Default value: **30**.
   * 
   * @example
   * 30
   */
  maximumPageSize?: number;
  /**
   * @remarks
   * The token for the next page, which is a 32-character UUID.
   * - If the query results exceed one page, the NextPageToken parameter is returned and updated for each query. Use the returned token in the next query.
   * 
   * @example
   * cc6cbef8e8d5481ca536f5d2a466****
   */
  nextPageToken?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The ID of the MPS queue. For more information, see [Terms](https://help.aliyun.com/document_detail/29197.html).
   * - Valid values: You can query and create MPS queues from the [MPS console](https://mps.console.aliyun.com/overview) by choosing **Global Settings** > **Pipelines**.
   * - If you require asynchronous notifications, bind an MNS message to the MPS queue. For more information, see <props="china">[Receive message notifications](https://help.aliyun.com/document_detail/42618.html)<props="intl">[Receive message notifications](https://www.alibabacloud.com/help/zh/apsaravideo-for-media-processing/latest/receive-message-notifications).
   * 
   * @example
   * b11c171cced04565b1f38f1ecc39****
   */
  pipelineId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The list of snapshot job IDs.
   * - You can query up to **10** snapshot jobs at a time. Separate multiple IDs with commas (,). 
   * - You can obtain the IDs from the [MPS console](https://mps.console.aliyun.com/overview) by choosing **Job Management** > **Snapshots**, or from the response parameters of the [Submit a snapshot job](https://help.aliyun.com/document_detail/602857.html) operation.
   * 
   * @example
   * 72dfa5e679ab4be9a3ed9974c736****
   */
  snapshotJobIds?: string;
  /**
   * @remarks
   * The earliest time when the snapshot job was created.
   * 
   * - Specify the time in the ISO 8601 standard. The time must be in UTC.
   * - Format: YYYY-MM-DDThh:mm:ssZ.
   * 
   * @example
   * 2014-01-10T12:00:00Z
   */
  startOfJobCreatedTimeRange?: string;
  /**
   * @remarks
   * The snapshot status to query. Valid values:
   * - **Submitted**: submitted
   * - **Snapshoting**: in progress
   * - **Success**: successful
   * - **Fail**: failed
   * 
   * @example
   * Snapshoting
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      endOfJobCreatedTimeRange: 'EndOfJobCreatedTimeRange',
      maximumPageSize: 'MaximumPageSize',
      nextPageToken: 'NextPageToken',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      pipelineId: 'PipelineId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      snapshotJobIds: 'SnapshotJobIds',
      startOfJobCreatedTimeRange: 'StartOfJobCreatedTimeRange',
      state: 'State',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endOfJobCreatedTimeRange: 'string',
      maximumPageSize: 'number',
      nextPageToken: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      pipelineId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      snapshotJobIds: 'string',
      startOfJobCreatedTimeRange: 'string',
      state: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

