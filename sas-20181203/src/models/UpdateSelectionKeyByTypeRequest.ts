// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSelectionKeyByTypeRequest extends $dara.Model {
  /**
   * @remarks
   * The business type for asset selection. Valid values:
   * 
   * - **VIRUS_SCAN_CYCLE_CONFIG**: Virus scan configuration.
   * - **VIRUS_SCAN_ONCE_TASK**: One-time virus scan task.
   * - **AGENTLESS_MALICIOUS_WHITE_LIST_[ID]**: Agentless detection alert whitelist rule.
   * - **AGENTLESS_VUL_WHITE_LIST_[ID]**: Agentless detection vulnerability whitelist rule.
   * - **FILE_PROTECT_RULE_SWITCH_TYPE_[ID]**: Core file protection.
   * 
   * @example
   * VIRUS_SCAN_CYCLE_CONFIG
   */
  businessType?: string;
  /**
   * @remarks
   * The client token used to ensure request idempotence. Different requests must use different tokens. The token supports only ASCII characters and can be up to 64 characters in length.
   * 
   * @example
   * 02fb3da4-130e-11e9-8e44-0016e04115b
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to perform a dry run. Valid values:
   * - true: Performs a dry run without executing the actual operation.
   * - false: Executes the actual operation.
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The unique identifier for the current asset selection.
   * 
   * @example
   * 614d179e-4776-4939-a04a-d842ce64****
   */
  selectionKey?: string;
  static names(): { [key: string]: string } {
    return {
      businessType: 'BusinessType',
      clientToken: 'ClientToken',
      dryRun: 'DryRun',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      selectionKey: 'SelectionKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessType: 'string',
      clientToken: 'string',
      dryRun: 'boolean',
      resourceDirectoryAccountId: 'number',
      selectionKey: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

