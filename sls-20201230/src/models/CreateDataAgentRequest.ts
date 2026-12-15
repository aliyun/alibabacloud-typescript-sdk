// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDataAgentRequest extends $dara.Model {
  /**
   * @remarks
   * The list of context model names associated with the DataAgent. Context models provide business semantics (data sources, metrics, dimensions, and terms) for the DataAgent. After association, the DataAgent can locate your log data when answering questions.
   * 
   * This parameter is required.
   */
  contextModels?: string[];
  /**
   * @remarks
   * The description of the DataAgent. It is used to describe its scope of responsibilities and applicable scenarios. It is only for display and search purposes and does not affect runtime behavior. The keyword parameter in the list operation performs fuzzy matching with this description.
   * 
   * @example
   * Responsible for analyzing order and revenue-related logs and outputting daily summary reports
   */
  description?: string;
  /**
   * @remarks
   * The display name. A short title for UI display. It can contain Chinese characters, spaces, and punctuation marks, with a maximum length of 256 characters (calculated by character count, not byte count). If this parameter is not passed or an empty string is passed, it indicates that it is not set. In this case, the operation returns an empty string `""` (it is not backfilled with `name`). For display, you can fall back to `displayName || name`.
   * 
   * @example
   * Order Analysis Assistant
   */
  displayName?: string;
  /**
   * @remarks
   * The name of the DataAgent. It must be unique within the same account. It can contain only uppercase and lowercase letters, digits, underscores (_), and hyphens (-), and must be 4 to 128 characters in length. It cannot be modified after creation. Subsequent queries, updates, and deletions of the DataAgent and its sessions use this name to locate the resource.
   * 
   * This parameter is required.
   * 
   * @example
   * order-analysis-agent
   */
  name?: string;
  /**
   * @remarks
   * The ARN of the RAM role that the DataAgent assumes to access resources in your account. The format is acs:ram::<Alibaba Cloud account UID>:role/<Role name>. The role must allow Simple Log Service to assume it so that the DataAgent can read your data with its permissions. If you call this operation as a RAM user or by assuming a role, the caller must also have the ram:PassRole permission for the role. Otherwise, a 401 error is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * acs:ram::123456789012****:role/sls-dataagent-role
   */
  roleArn?: string;
  /**
   * @remarks
   * The system prompt of the DataAgent. It is used to set its role positioning, capability boundaries, and response style.
   * 
   * @example
   * You are a data analytics assistant in the order domain. Only answer questions related to orders and revenue. If you are unsure, explain the reason instead of guessing
   */
  systemPrompt?: string;
  static names(): { [key: string]: string } {
    return {
      contextModels: 'contextModels',
      description: 'description',
      displayName: 'displayName',
      name: 'name',
      roleArn: 'roleArn',
      systemPrompt: 'systemPrompt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contextModels: { 'type': 'array', 'itemType': 'string' },
      description: 'string',
      displayName: 'string',
      name: 'string',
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

