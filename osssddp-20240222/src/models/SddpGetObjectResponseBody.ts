// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpGetObjectResponseBodyOssObjectDetailRuleListModelTags extends $dara.Model {
  /**
   * @remarks
   * The ID of the model tag.
   * 
   * @example
   * 101
   */
  id?: number;
  /**
   * @remarks
   * The name of the model tag. This field is available only when the name is included in the response.
   * 
   * @example
   * Sensitive data
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SddpGetObjectResponseBodyOssObjectDetailRuleList extends $dara.Model {
  /**
   * @remarks
   * The categorization name of the rule hits.
   * 
   * @example
   * Contact information
   */
  categoryName?: string;
  /**
   * @remarks
   * The number of times the rule is hit.
   * 
   * @example
   * 12
   */
  count?: number;
  /**
   * @remarks
   * The list of tags associated with the hit model.
   */
  modelTags?: SddpGetObjectResponseBodyOssObjectDetailRuleListModelTags[];
  /**
   * @remarks
   * The risk level of the rule hits. The risk level ID. An ID of `1` corresponds to `S0`, and IDs `2` to `11` correspond to `S1` to `S10` in sequence. A larger number indicates a higher risk level.
   * 
   * @example
   * 3
   */
  riskLevelId?: number;
  /**
   * @remarks
   * The name of the hit recognition rule.
   * 
   * @example
   * Email address
   */
  ruleName?: string;
  /**
   * @remarks
   * The list of hit samples returned for the rule.
   */
  sampleList?: string[];
  /**
   * @remarks
   * The original JSON array string of the hit samples. After parsing, it becomes a string array where each string represents a sample. For example, the following array contains one email sample. You can directly use the parsed SampleList field.
   * 
   * ```json
   * [
   *   "name@example.com"
   * ]
   * ```
   * 
   * @example
   * ["name@example.com"]
   */
  sampleListString?: string;
  static names(): { [key: string]: string } {
    return {
      categoryName: 'CategoryName',
      count: 'Count',
      modelTags: 'ModelTags',
      riskLevelId: 'RiskLevelId',
      ruleName: 'RuleName',
      sampleList: 'SampleList',
      sampleListString: 'SampleListString',
    };
  }

  static types(): { [key: string]: any } {
    return {
      categoryName: 'string',
      count: 'number',
      modelTags: { 'type': 'array', 'itemType': SddpGetObjectResponseBodyOssObjectDetailRuleListModelTags },
      riskLevelId: 'number',
      ruleName: 'string',
      sampleList: { 'type': 'array', 'itemType': 'string' },
      sampleListString: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.modelTags)) {
      $dara.Model.validateArray(this.modelTags);
    }
    if(Array.isArray(this.sampleList)) {
      $dara.Model.validateArray(this.sampleList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SddpGetObjectResponseBodyOssObjectDetail extends $dara.Model {
  /**
   * @remarks
   * The hit details sorted by rule ID. An empty list is returned if no rules are hit for the object.
   */
  ruleList?: SddpGetObjectResponseBodyOssObjectDetailRuleList[];
  static names(): { [key: string]: string } {
    return {
      ruleList: 'RuleList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ruleList: { 'type': 'array', 'itemType': SddpGetObjectResponseBodyOssObjectDetailRuleList },
    };
  }

  validate() {
    if(Array.isArray(this.ruleList)) {
      $dara.Model.validateArray(this.ruleList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SddpGetObjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of rule hits for the current object.
   */
  ossObjectDetail?: SddpGetObjectResponseBodyOssObjectDetail;
  /**
   * @remarks
   * The unique identifier of the request. You can use this ID to query call records.
   * 
   * @example
   * 7C1D2A98-8B6C-4213-9139-861EDF84EE39
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      ossObjectDetail: 'OssObjectDetail',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ossObjectDetail: SddpGetObjectResponseBodyOssObjectDetail,
      requestId: 'string',
    };
  }

  validate() {
    if(this.ossObjectDetail && typeof (this.ossObjectDetail as any).validate === 'function') {
      (this.ossObjectDetail as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

