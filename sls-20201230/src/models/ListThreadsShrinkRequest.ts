// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListThreadsShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The list of filter conditions. You can filter threads by key-value pairs in the thread `attributes`, or by `title`, `status`, `workspace`, or `project`. Multiple conditions are combined with the logical AND operator.
   */
  filterShrink?: string;
  /**
   * @remarks
   * Specifies whether to include threads that are automatically created by missions.
   * 
   * @example
   * false
   */
  includeMission?: boolean;
  /**
   * @remarks
   * The maximum number of threads to return per page. Maximum value: 200.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination cursor. Pass the nextToken value returned in the previous response to retrieve the next page. You do not need to specify this parameter for the first query.
   * 
   * @example
   * e81493d42a7d212810e0ac****
   */
  nextToken?: string;
  /**
   * @remarks
   * Filters threads by status. The valid values are the same as the status values in the response, such as active.
   * 
   * @example
   * active
   */
  status?: string;
  /**
   * @remarks
   * Filters threads by thread ID. Use this parameter to query a specific thread.
   * 
   * @example
   * thread-tiirv9-irwdoal8t4rm
   */
  threadId?: string;
  static names(): { [key: string]: string } {
    return {
      filterShrink: 'filter',
      includeMission: 'includeMission',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      status: 'status',
      threadId: 'threadId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      filterShrink: 'string',
      includeMission: 'boolean',
      maxResults: 'number',
      nextToken: 'string',
      status: 'string',
      threadId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

