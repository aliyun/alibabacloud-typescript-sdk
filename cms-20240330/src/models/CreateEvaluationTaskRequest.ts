// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Evaluator } from "./Evaluator";


export class CreateEvaluationTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The source channel of the evaluation task.
   * 
   * @example
   * console
   */
  channel?: string;
  /**
   * @remarks
   * The configuration items of the evaluation task, passed as key-value pairs. The value of a configuration item is a string. In the example, `dataScope` indicates the level of trace evaluation.
   * 
   * @example
   * {"dataScope":"trace"}
   */
  config?: { [key: string]: string };
  /**
   * @remarks
   * Filters the data to be evaluated to limit the scope of data involved in the current evaluation. Trace evaluation can be filtered by service name. The example is represented as a JSON string.
   * 
   * @example
   * {"query":"serviceName=\"checkout-service\"","maxRecords":10,"samplingRate":100}
   */
  dataFilter?: string;
  /**
   * @remarks
   * The type of data to be evaluated. `trace` indicates application trace data.
   * 
   * @example
   * trace
   */
  dataType?: string;
  /**
   * @remarks
   * The description of the evaluation task, which can be used to record the evaluation purpose.
   * 
   * @example
   * Evaluate the response quality of customer service Q&A
   */
  description?: string;
  /**
   * @remarks
   * The list of evaluators to execute the current evaluation. Each element configures one evaluator.
   */
  evaluators?: Evaluator[];
  /**
   * @remarks
   * The run strategies of the evaluation task, used to configure when to evaluate the selected data. Continuous evaluation processes new data at configured intervals. The example is represented as a JSON string.
   * 
   * @example
   * {"continuous":{"enabled":true,"intervalUnit":"HOUR","intervalValue":1,"dataDelayMinutes":5}}
   */
  runStrategies?: string;
  /**
   * @remarks
   * The tags of the evaluation task, passed as key-value pairs with string values. For example, you can use the key `env` and the value `dev` to indicate the development environment.
   * 
   * @example
   * {"env":"dev"}
   */
  tags?: { [key: string]: string };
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
   * The name of the evaluation task, used to identify the task in the task list.
   * 
   * @example
   * support-qa-quality
   */
  taskName?: string;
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
      runStrategies: 'string',
      tags: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      taskMode: 'string',
      taskName: 'string',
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

