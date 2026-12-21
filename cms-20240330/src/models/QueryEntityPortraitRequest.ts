// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryEntityPortraitRequest extends $dara.Model {
  /**
   * @remarks
   * Restricts retrieval to a single cognitive dimension. Valid values: user_input, infrastructure, compute, workload, delivery, dependency, security, resilience, and observability.
   * 
   * @example
   * infrastructure
   */
  dimension?: string;
  /**
   * @remarks
   * The number of days to look back. Default value: 90.
   * 
   * @example
   * 90
   */
  lookbackDays?: number;
  /**
   * @remarks
   * Specifies whether to return raw evidence chunks.
   * 
   * @example
   * false
   */
  needRawEvidence?: boolean;
  /**
   * @remarks
   * Specifies whether to truncate results by time. If set to true, results are truncated by time. By default, results are only weighted by time sorting.
   * 
   * @example
   * false
   */
  strictTimeFilter?: boolean;
  /**
   * @remarks
   * The observed anomaly or issue to investigate.
   * 
   * This parameter is required.
   * 
   * @example
   * Pods remain in the Pending state after the node pool is elastically scaled out
   */
  symptom?: string;
  /**
   * @remarks
   * The token budget for the evidence text. Default value: 1500.
   * 
   * @example
   * 1500
   */
  tokenBudget?: number;
  static names(): { [key: string]: string } {
    return {
      dimension: 'dimension',
      lookbackDays: 'lookbackDays',
      needRawEvidence: 'needRawEvidence',
      strictTimeFilter: 'strictTimeFilter',
      symptom: 'symptom',
      tokenBudget: 'tokenBudget',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dimension: 'string',
      lookbackDays: 'number',
      needRawEvidence: 'boolean',
      strictTimeFilter: 'boolean',
      symptom: 'string',
      tokenBudget: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

