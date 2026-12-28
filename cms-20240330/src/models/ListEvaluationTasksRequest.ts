// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEvaluationTasksRequest extends $dara.Model {
  /**
   * @remarks
   * The channel parameter used when querying evaluation tasks, passed as a string.
   * 
   * @example
   * console
   */
  channel?: string;
  /**
   * @remarks
   * The data source type used to filter evaluation tasks, such as application call traces.
   * 
   * @example
   * trace
   */
  dataType?: string;
  /**
   * @remarks
   * The maximum number of evaluation tasks to return per page.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token returned in the previous response to query the next page.
   * 
   * @example
   * eyJsYXN0SWQiOjEwMCwib2Zmc2V0IjoxMH0=
   */
  nextToken?: string;
  /**
   * @remarks
   * The current status used to filter evaluation tasks, such as running.
   * 
   * @example
   * Running
   */
  status?: string;
  /**
   * @remarks
   * The tags used to filter evaluation tasks. Passed as a string, with the example using JSON object text. URL encoding is handled by the client when required.
   * 
   * @example
   * {"env":"test"}
   */
  tags?: string;
  /**
   * @remarks
   * The execution mode used to filter evaluation tasks.
   * 
   * @example
   * batch
   */
  taskMode?: string;
  /**
   * @remarks
   * The task name used to filter evaluation tasks.
   * 
   * @example
   * trace_quality_eval
   */
  taskName?: string;
  /**
   * @remarks
   * The name of the workspace to which the evaluation tasks to be queried belong.
   * 
   * @example
   * eval-demo
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      channel: 'channel',
      dataType: 'dataType',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      status: 'status',
      tags: 'tags',
      taskMode: 'taskMode',
      taskName: 'taskName',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channel: 'string',
      dataType: 'string',
      maxResults: 'number',
      nextToken: 'string',
      status: 'string',
      tags: 'string',
      taskMode: 'string',
      taskName: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

