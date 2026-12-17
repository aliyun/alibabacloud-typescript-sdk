// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OptimizationProjectResource extends $dara.Model {
  /**
   * @remarks
   * The additional information that varies by resource type and purpose. For example, the project property of a Logstore indicates the Simple Log Service project to which it belongs.
   */
  attributes?: { [key: string]: any };
  /**
   * @remarks
   * The identifier of the associated resource. For example, use this ID when querying evaluation tasks. Resources referenced only by name may not return an ID.
   * 
   * @example
   * eval-task-8b36f2e2b1f94f9c91ce7a4b0f6d9c25
   */
  id?: string;
  /**
   * @remarks
   * The name of the associated resource. For example, use this name when querying datasets associated with the project. Resources referenced only by ID may not return a name.
   * 
   * @example
   * opt_dingtalk-qa_eval_default
   */
  name?: string;
  /**
   * @remarks
   * The purpose of the resource in the project. For evaluation tasks, defaultEvaluation indicates default evaluation, and customEvaluation indicates custom evaluation.
   * 
   * @example
   * defaultEvaluation
   */
  purpose?: string;
  /**
   * @remarks
   * The type of the associated resource. For example, Dataset indicates a dataset, and EvaluationTask indicates an evaluation task.
   * 
   * @example
   * EvaluationTask
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      attributes: 'attributes',
      id: 'id',
      name: 'name',
      purpose: 'purpose',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributes: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      id: 'string',
      name: 'string',
      purpose: 'string',
      type: 'string',
    };
  }

  validate() {
    if(this.attributes) {
      $dara.Model.validateMap(this.attributes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

