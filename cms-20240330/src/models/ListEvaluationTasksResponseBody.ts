// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEvaluationTasksResponseBodyEvaluationTasks extends $dara.Model {
  /**
   * @remarks
   * The data source and execution configurations of the evaluation task. The key is the configuration item name, and the value is a string.
   * 
   * @example
   * {"dataScope":"trace"}
   */
  config?: { [key: string]: string };
  /**
   * @remarks
   * The creation time of the evaluation task, as a UNIX timestamp in seconds.
   * 
   * @example
   * 1782816000
   */
  createdAt?: number;
  /**
   * @remarks
   * The data source type of the evaluation task, such as application call traces.
   * 
   * @example
   * trace
   */
  dataType?: string;
  /**
   * @remarks
   * The description of the purpose or content of the evaluation task.
   * 
   * @example
   * Evaluate the response quality of the conversation trace
   */
  description?: string;
  /**
   * @remarks
   * The summary of the evaluator configurations selected for the evaluation task, returned as a JSON array string.
   * 
   * @example
   * [{"name":"answer_quality"}]
   */
  evaluators?: string;
  /**
   * @remarks
   * The run strategy configurations of the evaluation task, returned as a JSON string. Run strategies are used to specify execution methods such as continuous evaluation or historical data evaluation.
   * 
   * @example
   * {"continuous":{"enabled":true,"intervalUnit":"HOUR","intervalValue":1,"dataDelayMinutes":5}}
   */
  runStrategies?: string;
  /**
   * @remarks
   * The current status of the evaluation task, such as running or completed.
   * 
   * @example
   * Running
   */
  status?: string;
  /**
   * @remarks
   * The tag key-value pairs of the evaluation task. The key is the tag name, and the value is a string.
   * 
   * @example
   * {"env":"test"}
   */
  tags?: { [key: string]: string };
  /**
   * @remarks
   * The unique identifier of the evaluation task.
   * 
   * @example
   * demo-task-27b495e163a80c2df7be4951638acdfb
   */
  taskId?: string;
  /**
   * @remarks
   * The execution mode adopted by the evaluation task.
   * 
   * @example
   * batch
   */
  taskMode?: string;
  /**
   * @remarks
   * The name of the evaluation task.
   * 
   * @example
   * trace_quality_eval
   */
  taskName?: string;
  /**
   * @remarks
   * The time when the evaluation task was last updated, as a UNIX timestamp in seconds.
   * 
   * @example
   * 1782816600
   */
  updatedAt?: number;
  static names(): { [key: string]: string } {
    return {
      config: 'config',
      createdAt: 'createdAt',
      dataType: 'dataType',
      description: 'description',
      evaluators: 'evaluators',
      runStrategies: 'runStrategies',
      status: 'status',
      tags: 'tags',
      taskId: 'taskId',
      taskMode: 'taskMode',
      taskName: 'taskName',
      updatedAt: 'updatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      createdAt: 'number',
      dataType: 'string',
      description: 'string',
      evaluators: 'string',
      runStrategies: 'string',
      status: 'string',
      tags: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      taskId: 'string',
      taskMode: 'string',
      taskName: 'string',
      updatedAt: 'number',
    };
  }

  validate() {
    if(this.config) {
      $dara.Model.validateMap(this.config);
    }
    if(this.tags) {
      $dara.Model.validateMap(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListEvaluationTasksResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of evaluation tasks returned in this query. Each element contains information such as the task ID, name, and status.
   */
  evaluationTasks?: ListEvaluationTasksResponseBodyEvaluationTasks[];
  /**
   * @remarks
   * The maximum number of tasks per page in this paging query.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token returned in this query for the next paging query.
   * 
   * @example
   * eyJsYXN0SWQiOjEwMSwib2Zmc2V0IjoyMH0=
   */
  nextToken?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 12A345B6-7890-412C-A123-45D678EF9A0B
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of evaluation tasks that meet the query conditions.
   * 
   * @example
   * 25
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      evaluationTasks: 'evaluationTasks',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      evaluationTasks: { 'type': 'array', 'itemType': ListEvaluationTasksResponseBodyEvaluationTasks },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.evaluationTasks)) {
      $dara.Model.validateArray(this.evaluationTasks);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

