// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDataAgentResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of context model names associated with the DataAgent.
   */
  contextModels?: string[];
  /**
   * @remarks
   * The creation time. The time is in ISO 8601 format in the UTC time zone and accurate to seconds.
   * 
   * @example
   * 2026-08-14T10:00:03Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The description of the DataAgent. An empty string is returned if it is not set.
   * 
   * @example
   * Responsible for analyzing order and revenue-related logs and outputting daily summary reports
   */
  description?: string;
  /**
   * @remarks
   * The display name. An empty string `""` is returned if it is not set (it is not backfilled with `name`). For display, fall back to `displayName || name`.
   * 
   * @example
   * Order Analysis Assistant
   */
  displayName?: string;
  /**
   * @remarks
   * The name of the DataAgent.
   * 
   * @example
   * order-analysis-agent
   */
  name?: string;
  /**
   * @remarks
   * The ARN of the RAM role assumed by the DataAgent.
   * 
   * @example
   * acs:ram::123456789012****:role/sls-dataagent-role
   */
  roleArn?: string;
  /**
   * @remarks
   * The system prompt of the DataAgent. An empty string is returned if it is not set.
   * 
   * @example
   * You are a data analytics assistant in the order domain. Only answer questions related to orders and revenue. If you are unsure, explain the reason instead of guessing
   */
  systemPrompt?: string;
  /**
   * @remarks
   * The time of the last update. The format is the same as that of createdAt.
   * 
   * @example
   * 2026-08-15T09:20:31Z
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

