// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEmbodiedOperatorTasksRequest extends $dara.Model {
  /**
   * @remarks
   * Optional. Matches the prefix of the task name, task or operator ID, Chinese display name of the operator, or visible dataset name. The match is case-insensitive. The length is 1 to 255 characters. Omit this parameter if filtering is not required.
   * 
   * @example
   * qc-demo
   * 
   * **if can be null:**
   * true
   */
  keyword?: string;
  /**
   * @remarks
   * Optional. The maximum number of entries to return per page. Default value: `20`. If you pass `0`, the default value is used. If the value is greater than `100`, it is processed as `100`.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * Optional. The NextToken returned from the previous page. It is bound to the current filter conditions. You can adjust MaxResults for subsequent pages. If you change the filter conditions, you must omit this parameter to restart pagination.
   * 
   * @example
   * eyJvZmZzZXQiOjIwfQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * Optional. Filters tasks for a specified operator exactly. If not provided, tasks for all operators are returned. The filter is executed before pagination, and the same filter conditions must be maintained for subsequent pages.
   * 
   * @example
   * embodied_precheck_mc
   */
  operatorId?: string;
  /**
   * @remarks
   * Optional. A comma-separated list of lowercase status values. Valid values: `accepted`, `submitting`, `queued`, `running`, `cancelling`, `succeeded`, `failed`, `cancelled`, and `unknown`. Only matched records are returned. Omit this parameter if filtering is not required. Empty strings are not accepted. Invalid values return a `400 InvalidParameter` error.
   * 
   * @example
   * running,succeeded
   * 
   * **if can be null:**
   * true
   */
  statuses?: string;
  static names(): { [key: string]: string } {
    return {
      keyword: 'Keyword',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      operatorId: 'OperatorId',
      statuses: 'Statuses',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keyword: 'string',
      maxResults: 'number',
      nextToken: 'string',
      operatorId: 'string',
      statuses: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

