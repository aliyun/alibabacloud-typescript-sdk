// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Evaluator } from "./Evaluator";
import { RunStrategies } from "./RunStrategies";


export class CreateEvaluationTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The source of the task. If this parameter is not specified, the backend defaults to default.
   * 
   * @example
   * default
   */
  channel?: string;
  /**
   * @remarks
   * The data source and execution configuration. When dataType is set to trace, the backend automatically populates the SLS Project and sets storeName to logstore-tracing. For trace-level evaluation, set dataScope to trace.
   * 
   * @example
   * {"dataScope":"trace"}
   */
  config?: { [key: string]: string };
  /**
   * @remarks
   * The filter conditions for evaluation data. JSON objects or JSON strings are supported. Common fields include query, provided, maxRecords, and samplingRate.
   * 
   * @example
   * {"query":"serviceName=\"checkout-service\"","maxRecords":10,"samplingRate":100}
   */
  dataFilter?: string;
  /**
   * @remarks
   * The data source type of the evaluation object. Set the value to trace for trace evaluation.
   * 
   * @example
   * trace
   */
  dataType?: string;
  /**
   * @remarks
   * The description of the evaluation task.
   * 
   * @example
   * Evaluate the task completion rate of the online agent trace
   */
  description?: string;
  /**
   * @remarks
   * The list of evaluator configurations. This parameter cannot be empty. Within the same task, evaluatorRef takes precedence. Otherwise, name is used as the unique identifier.
   * 
   * @example
   * [{"evaluatorRef":"Builtin.agent_task_completion","resultName":"agent_task_completion","resultType":"score","variableMapping":{"input":"trace.input","output":"trace.output","agent_trajectory":"trace.agent_trajectory"}}]
   */
  evaluators?: Evaluator[];
  /**
   * @remarks
   * The execution strategies for the task. JSON objects or JSON strings are supported. Set the value to backfill for historical data backfill, or continuous for continuous evaluation of new data.
   */
  runStrategies?: RunStrategies;
  /**
   * @remarks
   * The key-value pairs of task tags. This parameter is not required by default. Specify this parameter only when you need to associate or filter tasks by business tags.
   * 
   * @example
   * {"env":"prod","serviceId":"checkout-service","planId":"plan-20260703"}
   */
  tags?: { [key: string]: string };
  /**
   * @remarks
   * The mode of the evaluation task. A value of batch creates a persistent evaluation task.
   * 
   * @example
   * batch
   */
  taskMode?: string;
  /**
   * @remarks
   * The name of the task. The name must be unique among all undeleted tasks within the same AgentSpace for the same user. The name can be up to 256 characters in length.
   * 
   * @example
   * trace_task_completion_eval
   */
  taskName?: string;
  /**
   * @remarks
   * The idempotency token. CloudSpec declares this query parameter, but the backend does not currently perform idempotency checks.
   * 
   * @example
   * a1b2c3d4-1234-5678-90ab-cdef12345678
   */
  clientToken?: string;
  static names(): { [key: string]: string } {
    return {
      channel: 'channel',
      config: 'config',
      dataFilter: 'dataFilter',
      dataType: 'dataType',
      description: 'description',
      evaluators: 'evaluators',
      runStrategies: 'runStrategies',
      tags: 'tags',
      taskMode: 'taskMode',
      taskName: 'taskName',
      clientToken: 'clientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channel: 'string',
      config: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      dataFilter: 'string',
      dataType: 'string',
      description: 'string',
      evaluators: { 'type': 'array', 'itemType': Evaluator },
      runStrategies: RunStrategies,
      tags: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      taskMode: 'string',
      taskName: 'string',
      clientToken: 'string',
    };
  }

  validate() {
    if(this.config) {
      $dara.Model.validateMap(this.config);
    }
    if(Array.isArray(this.evaluators)) {
      $dara.Model.validateArray(this.evaluators);
    }
    if(this.runStrategies && typeof (this.runStrategies as any).validate === 'function') {
      (this.runStrategies as any).validate();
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

