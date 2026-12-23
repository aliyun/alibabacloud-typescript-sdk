// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTasksShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The time range for the task end time. You can use this parameter to filter tasks that ended within a specific time period.
   */
  endTimeRangeShrink?: string;
  /**
   * @remarks
   * The maximum number of tasks to return. Valid values: 1 to 100. Default value: 100.
   * 
   * @example
   * 1
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * If the total number of files exceeds the specified MaxResults value, this token is used for pagination. The list of file information is returned in lexicographical order starting from the NextToken.
   * 
   * > Leave this parameter empty when you call this operation for the first time in a query.
   * 
   * @example
   * MTIzNDU2Nzg6aW1tdGVzdDpleGFtcGxlYnVja2V0OmRhdGFzZXQwMDE6b3NzOi8vZXhhbXBsZWJ1Y2tldC9zYW1wbGVvYmplY3QxLmpwZw==
   */
  nextToken?: string;
  /**
   * @remarks
   * The sort order. Valid values:
   * 
   * - asc (default): ascending order
   * 
   * - desc: descending order
   * 
   * @example
   * asc
   */
  order?: string;
  /**
   * @remarks
   * The name of the project. For more information about how to obtain the project name, see [Create a project](https://help.aliyun.com/document_detail/478153.html).
   * 
   * This parameter is required.
   * 
   * @example
   * test-project
   */
  projectName?: string;
  /**
   * @remarks
   * Specifies whether to return the initial request parameters used to create the task. Default value: false.
   * 
   * @example
   * True
   */
  requestDefinition?: boolean;
  /**
   * @remarks
   * The sorting rules for the returned node information list. Valid values:
   * 
   * - TaskId (default): the node ID.
   * 
   * - StartTime: the node start time.
   * 
   * - EndTime: the node end time.
   * 
   * @example
   * TaskId
   */
  sort?: string;
  /**
   * @remarks
   * The time range for the task start time. You can use this parameter to filter tasks that started within a specific time period.
   */
  startTimeRangeShrink?: string;
  /**
   * @remarks
   * The running status of the task. Valid values:
   * 
   * - Running: The task is running.
   * 
   * - Succeeded: The task execution succeeded.
   * 
   * - Failed: The task execution failed.
   * 
   * @example
   * Succeeded
   */
  status?: string;
  /**
   * @remarks
   * The custom task tag. If you specified the Tag parameter when creating a task, you can use this parameter to search for the task.
   * 
   * @example
   * test=val1
   */
  tagSelector?: string;
  /**
   * @remarks
   * The list of task types to query.
   */
  taskTypesShrink?: string;
  static names(): { [key: string]: string } {
    return {
      endTimeRangeShrink: 'EndTimeRange',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      order: 'Order',
      projectName: 'ProjectName',
      requestDefinition: 'RequestDefinition',
      sort: 'Sort',
      startTimeRangeShrink: 'StartTimeRange',
      status: 'Status',
      tagSelector: 'TagSelector',
      taskTypesShrink: 'TaskTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTimeRangeShrink: 'string',
      maxResults: 'number',
      nextToken: 'string',
      order: 'string',
      projectName: 'string',
      requestDefinition: 'boolean',
      sort: 'string',
      startTimeRangeShrink: 'string',
      status: 'string',
      tagSelector: 'string',
      taskTypesShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

