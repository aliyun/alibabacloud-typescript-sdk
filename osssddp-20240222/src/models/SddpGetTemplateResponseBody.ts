// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpGetTemplateResponseBodyCategoryList extends $dara.Model {
  /**
   * @remarks
   * The record type in the template tree. `0` indicates a category node used to organize models. `1` indicates a model that performs recognition. Only model IDs can be passed to SddpUpdateTemplateRuleStatus.
   * 
   * @example
   * 1
   */
  categoryType?: number;
  /**
   * @remarks
   * The hit threshold configuration of the model, returned as a JSON object string. OSS object recognition primarily reads the unstructuredAsset field.
   * 
   * | Key | JSON type | Description |
   * | --- | --- | --- |
   * | `unstructuredAsset` | integer | The minimum number of hits for unstructured assets. For example, if the value is 3, the threshold is 3 hits. |
   * | `structuredAsset` | number | The hit ratio for structured assets that may be provided in a shared model, ranging from 0 to 1. For example, 0.01 indicates 1%. |
   * 
   * ```json
   * {
   *   "unstructuredAsset": 3,
   *   "structuredAsset": 0.01
   * }
   * ```
   * 
   * @example
   * {"unstructuredAsset":1}
   */
  confidence?: string;
  /**
   * @remarks
   * The description of the category or recognition model.
   * 
   * @example
   * Identifies email addresses in files
   */
  description?: string;
  /**
   * @remarks
   * The last modification time of the category or model record, as a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1797552000000
   */
  gmtModified?: number;
  /**
   * @remarks
   * The ID of the category or recognition model.
   * 
   * @example
   * 2601
   */
  id?: number;
  /**
   * @remarks
   * The names of the built-in rules associated with the recognition model.
   * 
   * @example
   * Email address
   */
  identificationRuleNames?: string;
  /**
   * @remarks
   * The AI recognition switch. A value of `1` indicates that AI recognition is enabled for the model. A value of `0` indicates that AI recognition is disabled. The model switch is managed separately by the Status parameter.
   * 
   * @example
   * 1
   */
  llmStatus?: number;
  /**
   * @remarks
   * The name of the category or recognition model.
   * 
   * @example
   * Email address
   */
  name?: string;
  /**
   * @remarks
   * The ID of the parent category.
   * 
   * @example
   * 2600
   */
  parentCategoryId?: number;
  /**
   * @remarks
   * The risk level ID. ID `1` corresponds to `S0`, and IDs `2` to `11` correspond to `S1` through `S10` in sequence. A larger number indicates a higher risk level. This level represents the risk associated with a model hit.
   * 
   * @example
   * 3
   */
  riskLevelId?: number;
  /**
   * @remarks
   * The model switch. A value of `1` indicates that the model is enabled for recognition. A value of `0` indicates that the model is disabled. You can use this parameter to adjust the data categories covered by the fixed OSS recognition template.
   * 
   * @example
   * 1
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      categoryType: 'CategoryType',
      confidence: 'Confidence',
      description: 'Description',
      gmtModified: 'GmtModified',
      id: 'Id',
      identificationRuleNames: 'IdentificationRuleNames',
      llmStatus: 'LlmStatus',
      name: 'Name',
      parentCategoryId: 'ParentCategoryId',
      riskLevelId: 'RiskLevelId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      categoryType: 'number',
      confidence: 'string',
      description: 'string',
      gmtModified: 'number',
      id: 'number',
      identificationRuleNames: 'string',
      llmStatus: 'number',
      name: 'string',
      parentCategoryId: 'number',
      riskLevelId: 'number',
      status: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SddpGetTemplateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of categories and recognition models of the built-in template. Each record is categorized by CategoryType.
   */
  categoryList?: SddpGetTemplateResponseBodyCategoryList[];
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
      categoryList: 'CategoryList',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      categoryList: { 'type': 'array', 'itemType': SddpGetTemplateResponseBodyCategoryList },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.categoryList)) {
      $dara.Model.validateArray(this.categoryList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

