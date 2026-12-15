// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDataAgentsResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The list of context model names associated with the DataAgent.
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
   * The description of the DataAgent. An empty string is returned if not set.
   * 
   * @example
   * Responsible for analyzing order and revenue-related logs and generating daily summary reports
   */
  description?: string;
  /**
   * @remarks
   * The display name. An empty string is returned if not set, and it is not backfilled with the name value. When displaying, fall back to displayName || name.
   * 
   * @example
   * Order analysis assistant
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
   * The system prompt of the DataAgent. An empty string is returned if not set.
   * 
   * @example
   * You are a data analysis assistant for the order domain. Only answer questions related to orders and revenue. If you are unsure, explain the reason instead of guessing
   */
  systemPrompt?: string;
  /**
   * @remarks
   * The time of the last update. The format is the same as createdAt.
   * 
   * @example
   * 2026-08-15T09:20:31Z
   */
  updatedAt?: string;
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

export class ListDataAgentsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of DataAgents, sorted by creation time in descending order. An empty array is returned if no matching results are found.
   */
  items?: ListDataAgentsResponseBodyItems[];
  /**
   * @remarks
   * The pagination cursor for the next page. This field is not returned when the last page is reached, and no further requests are needed.
   * 
   * @example
   * MjAyNi0wOC0xNFQxMDowMDowM1oAbXktYWdlbnQ
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      items: 'items',
      nextToken: 'nextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': ListDataAgentsResponseBodyItems },
      nextToken: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

