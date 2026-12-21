// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ReflectEntityPortraitRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the cognitive dimension for inference. Only one dimension can be specified. Valid values: user_input, infrastructure, compute, workload, delivery, dependency, security, resilience, and observability.
   * 
   * @example
   * infrastructure
   */
  dimension?: string;
  /**
   * @remarks
   * The maximum number of tokens for the answer. Default value: 3000.
   * 
   * @example
   * 3000
   */
  maxTokens?: number;
  /**
   * @remarks
   * The question for inference.
   * 
   * This parameter is required.
   * 
   * @example
   * What is the auto scaling policy for the node pool of this cluster?
   */
  question?: string;
  /**
   * @remarks
   * The JSON Schema that the answer is required to conform to.
   * 
   * @example
   * {"type":"object","properties":{"summary":{"type":"string"}}}
   */
  responseSchema?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      dimension: 'dimension',
      maxTokens: 'maxTokens',
      question: 'question',
      responseSchema: 'responseSchema',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dimension: 'string',
      maxTokens: 'number',
      question: 'string',
      responseSchema: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(this.responseSchema) {
      $dara.Model.validateMap(this.responseSchema);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

