// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateImageEventOperationRequest extends $dara.Model {
  /**
   * @remarks
   * The conditions of the rule. The value is in JSON format. Valid keys:
   * - **condition**: the match condition.
   * - **type**: the match type.
   * - **value**: the match value.
   * 
   * @example
   * [{\"condition\": \"MD5\", \"type\": \"equals\", \"value\": \"0083a31cc0083a31ccf7c10367a6e****\"}]
   */
  conditions?: string;
  /**
   * @remarks
   * The ID of the alert handling rule.
   * > You can call the [DescribeImageEventOperationPage](~~DescribeImageEventOperationPage~~) operation to query this parameter.
   * 
   * @example
   * 814163
   */
  id?: number;
  /**
   * @remarks
   * The note to be added.
   * 
   * @example
   * test
   */
  note?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder, which is an Alibaba Cloud account ID.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to query this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The scope of the rule. The value is in JSON format. Valid keys:
   * - **type**: the scope type.
   * - **value**: the scope value.
   * > This parameter and the Source parameter cannot be left empty at the same time. If the Source parameter is set to agentless, this parameter does not take effect.
   * 
   * @example
   * {\"type\": \"repo\", \"value\": \"test-aaa/shenzhen-repo-01\"}
   */
  scenarios?: string;
  /**
   * @remarks
   * The source of the whitelist. Valid values:
   * - **image**: image.
   * - **agentless**: agentless detection.
   * > This parameter and the Scenarios parameter cannot be left empty at the same time. If this parameter is set to agentless, the Scenarios parameter does not take effect.
   * 
   * @example
   * agentless
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      conditions: 'Conditions',
      id: 'Id',
      note: 'Note',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      scenarios: 'Scenarios',
      source: 'Source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conditions: 'string',
      id: 'number',
      note: 'string',
      resourceDirectoryAccountId: 'number',
      scenarios: 'string',
      source: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

