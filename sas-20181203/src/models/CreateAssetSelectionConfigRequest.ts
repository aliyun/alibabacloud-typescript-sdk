// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAssetSelectionConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The business type of the asset selection. Valid values:
   * 
   * - **VIRUS_SCAN_CYCLE_CONFIG**: Virus scan configuration.
   * - **VIRUS_SCAN_ONCE_TASK**: One-time virus scan task.
   * - **AGENTLESS_MALICIOUS_WHITE_LIST_[ID]**: Agentless detection alert whitelist rule.
   * - **AGENTLESS_VUL_WHITE_LIST_[ID]**: Agentless detection vulnerability whitelist rule.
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
   * The client token that is used to ensure the idempotence of the request. You can use different tokens for different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * 02fb3da4-130e-11e9-8e44-0016e04115b
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to only precheck the request. A value of true indicates that only the request is checked and no actual operations are performed. A value of false indicates that the request is normally executed. Default value: false.
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The operating system of the target asset. Valid values:
   * 
   * - **all**: All operating systems.
   * - **windows**: Windows operating system.
   * - **linux**: Linux operating system.
   * If this parameter is left empty, the default value is matched based on the **BusinessType** parameter.
   * - **VIRUS_SCAN_CYCLE_CONFIG**: The value is **all**.
   * - **VIRUS_SCAN_ONCE_TASK**: The value is **all**.
   * - **AGENTLESS_MALICIOUS_WHITE_LIST_[ID]**: The value is **all**.
   * - **AGENTLESS_VUL_WHITE_LIST_[ID]**: The value is **all**.
   * - **FILE_PROTECT_RULE_SWITCH_TYPE_[ID]**: The value is **linux**.
   * 
   * @example
   * linux
   */
  platform?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The ID is an Alibaba Cloud account ID.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the value of this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The target Asset Type. Valid values:
   * 
   * - **all_instance**: All servers.
   * - **instance**: Selected by server.
   * - **group**: Selected by group.
   * - **vpc**: Selected by VPC.
   * 
   * This parameter is required.
   * 
   * @example
   * vpc
   */
  targetType?: string;
  static names(): { [key: string]: string } {
    return {
      businessType: 'BusinessType',
      clientToken: 'ClientToken',
      dryRun: 'DryRun',
      platform: 'Platform',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      targetType: 'TargetType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessType: 'string',
      clientToken: 'string',
      dryRun: 'boolean',
      platform: 'string',
      resourceDirectoryAccountId: 'number',
      targetType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

