// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateDataAgentResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of names of context models associated with the DataAgent after the update.
   */
  contextModels?: string[];
  /**
   * @remarks
   * The creation time in ISO 8601 format in the UTC time zone, accurate to seconds.
   * 
   * @example
   * 2026-08-14T10:00:03Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The updated description of the DataAgent. An empty string is returned if it is not set.
   * 
   * @example
   * Analyzes order and revenue-related logs and outputs daily summary reports
   */
  description?: string;
  /**
   * @remarks
   * The updated display name. An empty string `""` is returned if it is not set (it is not backfilled with `name`). When displaying, fall back to `displayName || name`.
   * 
   * @example
   * Order analysis assistant
   */
  displayName?: string;
  /**
   * @remarks
   * The name of the DataAgent, which is the same as the name passed in the request path.
   * 
   * @example
   * order-analysis-agent
   */
  name?: string;
  /**
   * @remarks
   * The ARN of the RAM role assumed by the DataAgent after the update. The format is acs:ram::123456789012****:role/<role name>.
   * 
   * @example
   * acs:ram::123456789012****:role/sls-dataagent-role
   */
  roleArn?: string;
  /**
   * @remarks
   * The updated system prompt. An empty string is returned if it is not set.
   * 
   * @example
   * You are a data analysis assistant in the order domain. Only answer questions related to orders and revenue. When uncertain, explain the reason instead of guessing
   */
  systemPrompt?: string;
  /**
   * @remarks
   * The time when this update takes effect. The format is the same as createdAt.
   * 
   * @example
   * 2026-08-14T11:20:35Z
   */
  updatedAt?: string;
  /**
   * @remarks
   * The ID of the Alibaba Cloud account to which the DataAgent belongs.
   * 
   * @example
   * 123456789012****
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      contextModels: 'contextModels',
      createdAt: 'createdAt',
      description: 'description',
      displayName: 'displayName',
      name: 'name',
      roleArn: 'roleArn',
      systemPrompt: 'systemPrompt',
      updatedAt: 'updatedAt',
      userId: 'userId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contextModels: { 'type': 'array', 'itemType': 'string' },
      createdAt: 'string',
      description: 'string',
      displayName: 'string',
      name: 'string',
      roleArn: 'string',
      systemPrompt: 'string',
      updatedAt: 'string',
      userId: 'string',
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

