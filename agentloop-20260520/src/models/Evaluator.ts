// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { EvaluatorVariableExtractorMappingValue } from "./EvaluatorVariableExtractorMappingValue";


export class Evaluator extends $dara.Model {
  /**
   * @remarks
   * The runtime configuration of the evaluator. For inline LLM evaluators, configurations such as prompt must be included. This parameter is usually not specified when referencing an existing evaluator, unless runtime parameters such as the version need to be specified.
   * 
   * @example
   * {"version":"1.0.0"}
   */
  config?: { [key: string]: any };
  /**
   * @remarks
   * The reference name of a registered evaluator. If specified, the evaluator definition is loaded based on this reference first. Both built-in and custom evaluators are supported.
   * 
   * @example
   * Builtin.agent_task_completion
   */
  evaluatorRef?: string;
  /**
   * @remarks
   * The evaluator-level data filtering conditions. These conditions take effect together with the task-level dataFilter.query.
   * 
   * @example
   * {"query":"serviceName=\"checkout-service\""}
   */
  filters?: { [key: string]: any };
  /**
   * @remarks
   * The name of the evaluator. This parameter is required for inline evaluators when evaluatorRef is not specified. The evaluatorRef or name must be unique within the same task.
   * 
   * @example
   * agent_task_completion
   */
  name?: string;
  /**
   * @remarks
   * The field name of the evaluation result. This parameter is required for inline evaluators. If not specified when referencing an existing evaluator, the metricName in the evaluator definition is used.
   * 
   * @example
   * agent_task_completion
   */
  resultName?: string;
  /**
   * @remarks
   * The type of the evaluation result. This parameter is required for inline evaluators. If not specified when referencing an existing evaluator, the default value is score.
   * 
   * @example
   * score
   */
  resultType?: string;
  /**
   * @remarks
   * The type of the evaluator. Default value: LLM. Inline CODE evaluators are not supported. For the CODE type, reference an existing evaluator by using evaluatorRef.
   * 
   * @example
   * AGENT
   */
  type?: string;
  /**
   * @remarks
   * The mapping relationship of variable extraction rules, which maps evaluator variables to a portion of the evaluation data field content. This is applicable when the variable value is a small segment of the field content rather than the entire field. This parameter shares the same variable name key space with variableMapping. You can only choose one of them for the same variable. Duplicate configurations cause an error. When referencing an existing evaluator, the variable names must exist in the evaluator definition. You can call ListTraceFieldExtractionsPreview to run a test and verify the configuration before saving it.
   */
  variableExtractorMapping?: { [key: string]: EvaluatorVariableExtractorMappingValue };
  /**
   * @remarks
   * The variable mapping relationship, which maps evaluator variables to evaluation data fields. This parameter is required for inline LLM or AGENT evaluators. When referencing an existing evaluator, the variable names must exist in the evaluator definition.
   * 
   * @example
   * {"input":"trace.input","output":"trace.output","agent_trajectory":"trace.agent_trajectory"}
   */
  variableMapping?: { [key: string]: string };
  /**
   * @remarks
   * The fixed literal mapping of evaluator variables. The key is the variable name declared in the variables of the evaluator configuration, and the value is the string passed directly to the evaluator. For multi-select variables, encode the values of the selected options as a JSON array string, such as `{"check_items":"[\"PIC-01\",\"DLG-02\"]"}`.
   * 
   * @example
   * {"check_items":"[\"PIC-01\",\"DLG-02\"]"}
   */
  variableValueMapping?: { [key: string]: string };
  static names(): { [key: string]: string } {
    return {
      config: 'config',
      evaluatorRef: 'evaluatorRef',
      filters: 'filters',
      name: 'name',
      resultName: 'resultName',
      resultType: 'resultType',
      type: 'type',
      variableExtractorMapping: 'variableExtractorMapping',
      variableMapping: 'variableMapping',
      variableValueMapping: 'variableValueMapping',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      evaluatorRef: 'string',
      filters: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      name: 'string',
      resultName: 'string',
      resultType: 'string',
      type: 'string',
      variableExtractorMapping: { 'type': 'map', 'keyType': 'string', 'valueType': EvaluatorVariableExtractorMappingValue },
      variableMapping: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      variableValueMapping: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
    };
  }

  validate() {
    if(this.config) {
      $dara.Model.validateMap(this.config);
    }
    if(this.filters) {
      $dara.Model.validateMap(this.filters);
    }
    if(this.variableExtractorMapping) {
      $dara.Model.validateMap(this.variableExtractorMapping);
    }
    if(this.variableMapping) {
      $dara.Model.validateMap(this.variableMapping);
    }
    if(this.variableValueMapping) {
      $dara.Model.validateMap(this.variableValueMapping);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

