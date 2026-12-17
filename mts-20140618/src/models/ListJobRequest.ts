// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListJobRequest extends $dara.Model {
  /**
   * @remarks
   * The end time of the time range during which the transcoding jobs were created. Specify the time in the ISO 8601 standard in the `YYYY-MM-DDThh:mm:ssZ` format. The time must be in UTC.
   * 
   * @example
   * 2014-01-11T12:00:00Z
   */
  endOfJobCreatedTimeRange?: string;
  /**
   * @remarks
   * The maximum number of media workflow execution instances to return on a single page.
   * 
   * - Default value: **10**.
   * - Valid values: **1** to **100**.
   * 
   * @example
   * 10
   */
  maximumPageSize?: number;
  /**
   * @remarks
   * The token for the next page. You do not need to specify this parameter in the first request. The service returns this token, and you can use it in the subsequent request.
   * 
   * @example
   * 16f01ad6175e4230ac42bb5182cd****
   */
  nextPageToken?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The ID of the MPS queue. You can query the ID by choosing **Global Settings** > **MPS Queues and Callbacks** in the [MPS console](https://mps.console.aliyun.com/overview).
   * 
   * @example
   * 88c6ca184c0e424d5w5b665e2a12****
   */
  pipelineId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The start time of the time range during which the transcoding jobs were created. Specify the time in the ISO 8601 standard in the `YYYY-MM-DDThh:mm:ssZ` format. The time must be in UTC.
   * 
   * @example
   * 2014-01-10T12:00:00Z
   */
  startOfJobCreatedTimeRange?: string;
  /**
   * @remarks
   * The status of the transcoding job. Default value: **All**. Valid values:
   * 
   * - **All**: All statuses.
   * - **Submitted**: The job is submitted.
   * - **Transcoding**: The job is being transcoded.
   * - **TranscodeSuccess**: Transcoding succeeded.
   * - **TranscodeFail**: Transcoding failed.
   * - **TranscodeCancelled**: Transcoding canceled.
   * 
   * @example
   * All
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

