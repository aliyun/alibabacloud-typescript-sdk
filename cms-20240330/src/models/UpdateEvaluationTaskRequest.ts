// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Evaluator } from "./Evaluator";


export class UpdateEvaluationTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The channel identifier associated with the evaluation task, which corresponds to the channel filter field in list queries.
   * 
   * @example
   * console
   */
  channel?: string;
  /**
   * @remarks
   * The configuration items of the evaluation task. The key is the configuration item name and the value is a string. In the example, `dataScope` is set to `trace`, indicating that the entire call chain is used as the evaluation scope.
   * 
   * @example
   * {"dataScope":"trace"}
   */
  config?: { [key: string]: string };
  /**
   * @remarks
   * The filter conditions for the evaluation data, used to limit the scope of data included in the evaluation. Passed as a JSON string. The example filters by service name and specifies the maximum number of records and the sampling ratio.
   * 
   * @example
   * {"query":"serviceName=\"checkout-service\"","maxRecords":10,"samplingRate":100}
   */
  dataFilter?: string;
  /**
   * @remarks
   * The description of the evaluation task, used to record the purpose of the task.
   * 
   * @example
   * Evaluate the quality of customer service Q&A responses
   */
  description?: string;
  /**
   * @remarks
   * The list of evaluators used by the evaluation task. Each item is the configuration of an evaluator.
   */
  evaluators?: Evaluator[];
  /**
   * @remarks
   * The run strategies for the evaluation task, used to set the execution method of the task. Passed as a JSON string. The example performs continuous evaluation on new data every hour with a data delay of 5 minutes.
   * 
   * @example
   * {"continuous":{"enabled":true,"intervalUnit":"HOUR","intervalValue":1,"dataDelayMinutes":5}}
   */
  runStrategies?: string;
  /**
   * @remarks
   * The status of the evaluation task. The example value `Terminated` indicates that the task is manually terminated. Confirm your intent to terminate the task before passing this value.
   * 
   * @example
   * Terminated
   */
  status?: string;
  /**
   * @remarks
   * The tags of the evaluation task. The key is the tag name and the value is a string.
   * 
   * @example
   * {"scenario":"customer-support"}
   */
  tags?: { [key: string]: string };
  static names(): { [key: string]: string } {
    return {
      channel: 'channel',
      config: 'config',
      dataFilter: 'dataFilter',
      description: 'description',
      evaluators: 'evaluators',
      runStrategies: 'runStrategies',
      status: 'status',
      tags: 'tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channel: 'string',
      config: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      dataFilter: 'string',
      description: 'string',
      evaluators: { 'type': 'array', 'itemType': Evaluator },
      runStrategies: 'string',
      status: 'string',
      tags: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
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

