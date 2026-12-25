// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAssetSelectionConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The business type for asset selection. Valid values:
   * 
   * - **VIRUS_SCAN_CYCLE_CONFIG**: Virus scan configuration.
   * - **VIRUS_SCAN_ONCE_TASK**: One-time virus scan task.
   * - **AGENTLESS_MALICIOUS_WHITE_LIST_[ID]**: Alert whitelist rule for agentless detection.
   * - **AGENTLESS_VUL_WHITE_LIST_[ID]**: Vulnerability whitelist rule for agentless detection.
   * - **FILE_PROTECT_RULE_SWITCH_TYPE_[ID]**: Core file protection.
   * 
   * This parameter is required.
   * 
   * @example
   * VIRUS_SCAN_CYCLE_CONFIG
   */
  businessType?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      businessType: 'BusinessType',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessType: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

