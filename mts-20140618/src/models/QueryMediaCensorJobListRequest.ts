// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryMediaCensorJobListRequest extends $dara.Model {
  /**
   * @remarks
   * The latest time when the job was created.
   * 
   * - Specify the time in the ISO 8601 standard. The time must be in UTC.
   * - Format: YYYY-MM-DDThh:mm:ssZ.
   * 
   * @example
   * 2022-02-14T02:16:07Z
   */
  endOfJobCreatedTimeRange?: string;
  /**
   * @remarks
   * The IDs of the content moderation jobs. You can obtain the IDs from the response parameters of the [Submit content moderation jobs](https://help.aliyun.com/document_detail/91779.html) operation. Separate multiple IDs with commas (,).
   * 
   * @example
   * fa9c34be3bcf42919ac4d1775239****,78dc866518b843259669df58ed30****
   */
  jobIds?: string;
  /**
   * @remarks
   * The maximum number of entries to return per page.
   * 
   * - Default value: **30**.
   * - Valid values: **1 to 300**.
   * 
   * @example
   * 20
   */
  maximumPageSize?: number;
  /**
   * @remarks
   * The token used to retrieve the next page. Leave this parameter empty for the first request. The token is returned after the first query.
   * 
   * @example
   * 79aff3eee82242e092899db5f669****
   */
  nextPageToken?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The ID of the MPS queue. You can obtain the ID by choosing **Global Settings** > **MPS Queues and Callbacks** in the [**ApsaraVideo Media Processing console**](https://mps.console.aliyun.com/overview).
   * 
   * @example
   * c5b30b7c0d0e4a0abde1d5f9e751****
   */
  pipelineId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The earliest time when the job was created.
   * 
   * - Specify the time in the ISO 8601 standard. The time must be in UTC.
   * - Format: YYYY-MM-DDThh:mm:ssZ.
   * 
   * @example
   * 2021-12-22T03:48:05Z
   */
  startOfJobCreatedTimeRange?: string;
  /**
   * @remarks
   * The status of the jobs to query. Valid values:
   * 
   * - **All**: All statuses.
   * 
   * - **Queuing**: Queuing.
   * 
   * - **Analysing**: Analyzing.
   * 
   * - **Fail**: Failed.
   * 
   * - **Success**: Succeeded.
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

