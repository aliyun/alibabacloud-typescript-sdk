// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListFileDetectCustomRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The page number. Default value: 1.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The name of the threat tag.
   * 
   * @example
   * WebShell
   */
  eventName?: string;
  /**
   * @remarks
   * The rule IDs.
   * 
   * @example
   * [8199]
   */
  idList?: number[];
  /**
   * @remarks
   * The number of entries per page. Default value: 20.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The risk level. Valid values:
   * 
   * - **high**: high risk
   * 
   * - **medium**: medium risk
   * 
   * - **low**: low risk
   * 
   * @example
   * high
   */
  riskLevel?: string;
  /**
   * @remarks
   * The product type for which the rule takes effect. Valid values:
   * - **OSS**: Object Storage Service (OSS) file detection
   * - **NAS**: File Storage NAS file detection
   * If you do not specify this parameter, the rules are not filtered by product type.
   * 
   * @example
   * OSS
   */
  source?: string;
  /**
   * @remarks
   * The enabling status. Valid values:
   * 
   * - **0**: disabled
   * 
   * - **1**: enabled
   * 
   * @example
   * 0
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      eventName: 'EventName',
      idList: 'IdList',
      pageSize: 'PageSize',
      riskLevel: 'RiskLevel',
      source: 'Source',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      eventName: 'string',
      idList: { 'type': 'array', 'itemType': 'number' },
      pageSize: 'number',
      riskLevel: 'string',
      source: 'string',
      status: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.idList)) {
      $dara.Model.validateArray(this.idList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

