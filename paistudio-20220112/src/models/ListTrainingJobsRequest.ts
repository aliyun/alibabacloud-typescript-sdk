// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTrainingJobsRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the algorithm.
   * 
   * @example
   * llm_train
   */
  algorithmName?: string;
  /**
   * @remarks
   * The provider of the algorithm.
   * 
   * @example
   * pai
   */
  algorithmProvider?: string;
  /**
   * @remarks
   * The end time of the time range for querying job creation times. The default value is the current time. The time is in ISO 8601 format and in the UTC time zone.
   * 
   * @example
   * 2023-12-27T02:10:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * Specifies whether the algorithm is a temporary algorithm.
   * 
   * @example
   * false
   * 
   * **if can be null:**
   * true
   */
  isTempAlgo?: boolean;
  /**
   * @remarks
   * The labels of the training job.
   * 
   * @example
   * {"project": "sd-s3"}
   */
  labels?: { [key: string]: any };
  /**
   * @remarks
   * The sort order. Valid values:
   * 
   * - ASC: Ascending order.
   * - DESC: Descending order.
   * 
   * @example
   * desc
   */
  order?: string;
  /**
   * @remarks
   * The page number for the paging query.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The page size.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The field by which to sort the results.
   * 
   * @example
   * GmtModifiedTime
   */
  sortBy?: string;
  /**
   * @remarks
   * The start time of the time range for querying job creation times. The default value is 7 days ago. The time is in ISO 8601 format and in the UTC time zone.
   * 
   * @example
   * 2024-06-22T01:00:00Z
   */
  startTime?: string;
  /**
   * @remarks
   * The status of the training job.
   * 
   * @example
   * Running
   */
  status?: string;
  /**
   * @remarks
   * The ID of the training job.
   * 
   * @example
   * trains930928remn
   */
  trainingJobId?: string;
  /**
   * @remarks
   * The name of the training job.
   * 
   * @example
   * large_language_model_training
   */
  trainingJobName?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * 12345
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      algorithmName: 'AlgorithmName',
      algorithmProvider: 'AlgorithmProvider',
      endTime: 'EndTime',
      isTempAlgo: 'IsTempAlgo',
      labels: 'Labels',
      order: 'Order',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      sortBy: 'SortBy',
      startTime: 'StartTime',
      status: 'Status',
      trainingJobId: 'TrainingJobId',
      trainingJobName: 'TrainingJobName',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      algorithmName: 'string',
      algorithmProvider: 'string',
      endTime: 'string',
      isTempAlgo: 'boolean',
      labels: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      order: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      sortBy: 'string',
      startTime: 'string',
      status: 'string',
      trainingJobId: 'string',
      trainingJobName: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(this.labels) {
      $dara.Model.validateMap(this.labels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

