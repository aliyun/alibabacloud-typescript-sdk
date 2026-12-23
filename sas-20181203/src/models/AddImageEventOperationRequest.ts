// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddImageEventOperationRequest extends $dara.Model {
  /**
   * @remarks
   * The rule conditions in JSON format. Valid keys:
   * - **condition**: The matching condition.
   * - **type**: The matching type.
   * - **value**: The matching value.
   * 
   * @example
   * [{\"condition\": \"MD5\", \"type\": \"equals\", \"value\": \"0083a31cc0083a31ccf7c10367a6e783e\"}]
   */
  conditions?: string;
  /**
   * @remarks
   * The alert item keyword.
   * 
   * @example
   * PEM
   */
  eventKey?: string;
  /**
   * @remarks
   * The alert item name.
   * 
   * @example
   * PEM
   */
  eventName?: string;
  /**
   * @remarks
   * The alerting type. Valid values:
   * - **sensitiveFile**: Sensitive files.
   * 
   * @example
   * sensitiveFile
   */
  eventType?: string;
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
   * The operation code. Valid values:
   * - **whitelist**: Whitelist.
   * 
   * @example
   * whitelist
   */
  operationCode?: string;
  /**
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The rule scope in JSON format. Valid keys:
   * - **type**: The scope type.
   * - **value**: The scope value.
   * > This parameter and **Source** cannot be left empty at the same time. If **Source** is set to **agentless**, this parameter is invalid.
   * 
   * @example
   * {\"type\": \"repo\", \"value\": \"test-aaa/shenzhen-repo-01\"}
   */
  scenarios?: string;
  /**
   * @remarks
   * The source of the whitelist. Valid values:
   * - **image**: Image.
   * - **agentless**: Agentless detection.
   * > This parameter and **Scenarios** cannot be left empty at the same time. If this parameter is set to **agentless**, the **Scenarios** parameter is invalid.
   * 
   * @example
   * agentless
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      conditions: 'Conditions',
      eventKey: 'EventKey',
      eventName: 'EventName',
      eventType: 'EventType',
      note: 'Note',
      operationCode: 'OperationCode',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      scenarios: 'Scenarios',
      source: 'Source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conditions: 'string',
      eventKey: 'string',
      eventName: 'string',
      eventType: 'string',
      note: 'string',
      operationCode: 'string',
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

