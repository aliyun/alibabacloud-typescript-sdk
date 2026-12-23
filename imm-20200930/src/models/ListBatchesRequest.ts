// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListBatchesRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of files to return. Valid values: 0 to 100.
   * If you do not specify this parameter or set it to 0, the default value is 100.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * If the total number of files exceeds the value of MaxResults, this token is used for pagination. The list of file information is returned in lexicographical order starting from the NextToken value.
   * Leave this parameter empty when you call this operation for the first time.
   * 
   * @example
   * MTIzNDU2Nzg6aW1tdGVzdDpleGFtcGxlYnVja2V0OmRhdGFzZXQwMDE6b3NzOi8vZXhhbXBsZWJ1Y2tldC9zYW1wbGVvYmplY3QxLmpwZw==
   */
  nextToken?: string;
  /**
   * @remarks
   * The sorting order. Valid values:
   * - ASC: Ascending order. Default value.
   * - DES: Descending order.
   * 
   * @example
   * ASC
   */
  order?: string;
  /**
   * @remarks
   * The name of the project. For information about how to obtain the project name, see [Create a project](https://help.aliyun.com/document_detail/478153.html).
   * 
   * This parameter is required.
   * 
   * @example
   * test-project
   */
  projectName?: string;
  /**
   * @remarks
   * The field used for sorting. Valid values:
   * - CreateTime: Sorts by task creation time.
   * - UpdateTime: Sorts by task update time.
   * 
   * @example
   * 2020-11-11T06:51:17.5Z
   */
  sort?: string;
  /**
   * @remarks
   * The status of the batch task. Valid values:
   * - Ready: The task is ready. A newly created task is in the Ready state.
   * - Running: The task is running. This is the normal state of an executing task.
   * - Failed: The task failed. An error occurred during task execution and the task cannot be automatically recovered.
   * - Suspended: The task is suspended.
   * - Succeeded: The task is completed.
   * 
   * @example
   * Succeed
   */
  state?: string;
  /**
   * @remarks
   * The custom task tags. If the Tags parameter is specified when a task is created, you can use this parameter to search for tasks.
   * 
   * @example
   * test=val1
   */
  tagSelector?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      order: 'Order',
      projectName: 'ProjectName',
      sort: 'Sort',
      state: 'State',
      tagSelector: 'TagSelector',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      order: 'string',
      projectName: 'string',
      sort: 'string',
      state: 'string',
      tagSelector: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

