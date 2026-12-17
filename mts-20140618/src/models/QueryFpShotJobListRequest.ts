// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryFpShotJobListRequest extends $dara.Model {
  /**
   * @remarks
   * The latest job creation time.
   * 
   * - The time must be in UTC and conform to the ISO 8601 standard.
   * - Format: YYYY-MM-DDThh:mm:ssZ.
   * 
   * @example
   * 2022-02-14T02:16:07Z
   */
  endOfJobCreatedTimeRange?: string;
  /**
   * @remarks
   * The list of DNA job IDs to query. We recommend that you query up to 10 job IDs at a time. Separate multiple job IDs with commas (,).
   * 
   * @example
   * 88c6ca184c0e47098a5b665e2a12****
   */
  jobIds?: string;
  /**
   * @remarks
   * The maximum number of entries to return per page.
   * 
   * - Default value: 10.
   * - Valid values: 1 to 30.
   * 
   * @example
   * 10
   */
  maximumPageSize?: number;
  /**
   * @remarks
   * The token for the next page. You do not need to specify this parameter in the first request. The service returns this token, and you can use it in the second request.
   * 
   * @example
   * 16f01ad6175e4230ac42bb5182cd****
   */
  nextPageToken?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The ID of the MPS queue. You can obtain the ID by choosing **Global Settings** > **MPS Queues and Callbacks** in the [**ApsaraVideo Media Processing console**](https://mps.console.aliyun.com/overview).
   * 
   * @example
   * b11c171cced04565b1f38f1ecc39****
   */
  pipelineId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The earliest job creation time.
   * 
   * - The time must be in UTC and conform to the ISO 8601 standard.
   * - Format: YYYY-MM-DDThh:mm:ssZ.
   * 
   * @example
   * 2021-12-22T03:48:05Z
   */
  startOfJobCreatedTimeRange?: string;
  /**
   * @remarks
   * The status of the jobs to query. Valid values:
   * - All: all jobs
   * - Queuing: queuing
   * - Analysing: analyzing
   * - Fail: failed
   * - Success: successful
   * 
   * @example
   * All
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      endOfJobCreatedTimeRange: 'EndOfJobCreatedTimeRange',
      jobIds: 'JobIds',
      maximumPageSize: 'MaximumPageSize',
      nextPageToken: 'NextPageToken',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      pipelineId: 'PipelineId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      startOfJobCreatedTimeRange: 'StartOfJobCreatedTimeRange',
      state: 'State',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endOfJobCreatedTimeRange: 'string',
      jobIds: 'string',
      maximumPageSize: 'number',
      nextPageToken: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      pipelineId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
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

