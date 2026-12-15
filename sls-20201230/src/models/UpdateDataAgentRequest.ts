// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateDataAgentRequest extends $dara.Model {
  /**
   * @remarks
   * The list of names of context models associated with the DataAgent. This parameter is required and must contain at least one context model. The update performs a full replacement. The list submitted in this request becomes the complete set of associations after the update.
   * 
   * This parameter is required.
   */
  contextModels?: string[];
  /**
   * @remarks
   * The description of the DataAgent. It is used to describe its scope of responsibilities and applicable scenarios. It is only for display and search purposes and does not affect runtime behavior. If this parameter is not passed or an empty string is passed, the description is cleared. The keyword parameter in the list operation performs a fuzzy match with this description.
   * 
   * @example
   * Analyzes order and revenue-related logs and outputs daily summary reports
   */
  description?: string;
  /**
   * @remarks
   * The display name, which can be up to 256 characters in length and can contain Chinese characters. **This operation performs a full replacement: omitting this field is equivalent to passing an empty string, which clears the existing display name**. To retain the existing display name, submit it together with its original value.
   * 
   * @example
   * Order analysis assistant
   */
  displayName?: string;
  /**
   * @remarks
   * The ARN of the RAM role assumed by DataAgent to access resources in your account. The format is acs:ram::&lt;Alibaba Cloud account ID&gt;:role/&lt;role name&gt;. This parameter is required. If you call this operation as a RAM user or by assuming a role, the caller must also have the ram:PassRole permission on this role. Otherwise, a 401 error is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * acs:ram::123456789012****:role/sls-dataagent-role
   */
  roleArn?: string;
  /**
   * @remarks
   * The system prompt of the DataAgent. It is used to set its role positioning, capability boundaries, and response style. If this parameter is not passed or an empty string is passed, the system prompt is cleared.
   * 
   * @example
   * You are a data analysis assistant in the order domain. Only answer questions related to orders and revenue. When uncertain, explain the reason instead of guessing
   */
  systemPrompt?: string;
  static names(): { [key: string]: string } {
    return {
      contextModels: 'contextModels',
      description: 'description',
      displayName: 'displayName',
      roleArn: 'roleArn',
      systemPrompt: 'systemPrompt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contextModels: { 'type': 'array', 'itemType': 'string' },
      description: 'string',
      displayName: 'string',
      roleArn: 'string',
      systemPrompt: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.contextModels)) {
      $dara.Model.validateArray(this.contextModels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

