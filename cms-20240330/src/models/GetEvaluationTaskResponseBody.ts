// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Evaluator } from "./Evaluator";


export class GetEvaluationTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The channel identifier of the evaluation task, which can be used to filter the evaluation task list.
   * 
   * @example
   * console
   */
  channel?: string;
  /**
   * @remarks
   * The configuration items of the evaluation task, returned as a map of configuration keys to string values.
   * 
   * @example
   * {"dataScope":"trace"}
   */
  config?: { [key: string]: string };
  /**
   * @remarks
   * The creation time of the evaluation task, represented as a UNIX timestamp in seconds.
   * 
   * @example
   * 1782816000
   */
  createdAt?: number;
  /**
   * @remarks
   * The conditions used to filter the data to be evaluated, returned as a JSON string.
   * 
   * @example
   * {"query":"serviceName=\"checkout-service\"","maxRecords":10,"samplingRate":100}
   */
  dataFilter?: string;
  /**
   * @remarks
   * The data type processed by the evaluation task.
   * 
   * @example
   * trace
   */
  dataType?: string;
  /**
   * @remarks
   * The description provided by the user for the evaluation task.
   * 
   * @example
   * Evaluate the accuracy and relevance of answers in customer service Q&A
   */
  description?: string;
  /**
   * @remarks
   * The list of evaluators used by the task.
   */
  evaluators?: Evaluator[];
  /**
   * @remarks
   * The ID of the region where the evaluation task resides.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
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
   * The run strategies of the evaluation task, returned as a JSON string, which describes how the task continuously evaluates new data or retrospectively evaluates historical data.
   * 
   * @example
   * {"continuous":{"enabled":true,"intervalUnit":"HOUR","intervalValue":1,"dataDelayMinutes":5}}
   */
  runStrategies?: string;
  /**
   * @remarks
   * The current execution status of the evaluation task.
   * 
   * @example
   * Running
   */
  status?: string;
  /**
   * @remarks
   * The tags of the evaluation task, returned as a map of tag keys to string values.
   * 
   * @example
   * {"env":"test"}
   */
  tags?: { [key: string]: string };
  /**
   * @remarks
   * The ID of the evaluation task.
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
   * Customer service Q&A quality evaluation
   */
  taskName?: string;
  /**
   * @remarks
   * The time when the evaluation task was last modified, represented as a UNIX timestamp in seconds.
   * 
   * @example
   * 1782816600
   */
  updatedAt?: number;
  /**
   * @remarks
   * The name of the workspace to which the evaluation task belongs.
   * 
   * @example
   * ai-evaluation-demo
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      channel: 'channel',
      config: 'config',
      createdAt: 'createdAt',
      dataFilter: 'dataFilter',
      dataType: 'dataType',
      description: 'description',
      evaluators: 'evaluators',
      regionId: 'regionId',
      requestId: 'requestId',
      runStrategies: 'runStrategies',
      status: 'status',
      tags: 'tags',
      taskId: 'taskId',
      taskMode: 'taskMode',
      taskName: 'taskName',
      updatedAt: 'updatedAt',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channel: 'string',
      config: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      createdAt: 'number',
      dataFilter: 'string',
      dataType: 'string',
      description: 'string',
      evaluators: { 'type': 'array', 'itemType': Evaluator },
      regionId: 'string',
      requestId: 'string',
      runStrategies: 'string',
      status: 'string',
      tags: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      taskId: 'string',
      taskMode: 'string',
      taskName: 'string',
      updatedAt: 'number',
      workspace: 'string',
    };
  }

  validate() {
    if(this.config) {
      $dara.Model.validateMap(this.config);
    }
    if(Array.isArray(this.evaluators)) {
      $dara.Model.validateArray(this.evaluators);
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

