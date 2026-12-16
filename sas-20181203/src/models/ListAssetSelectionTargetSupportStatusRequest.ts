// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAssetSelectionTargetSupportStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The business type of asset selection. Valid values:
   * - **TEST**: Testing.
   * - **AGENTLESS_CYCLE_CONFIG**: Agentless periodic scan configuration.
   * - **VIRUS_SCAN_CYCLE_CONFIG**: Periodic virus scan configuration.
   * - **VIRUS_SCAN_CYCLE_SYSTEM_CONFIG**: Periodic virus scan configuration for system paths.
   * - **VIRUS_SCAN_CYCLE_CUSTOM_CONFIG**: Periodic virus scan configuration for custom paths.
   * - **VIRUS_SCAN_ONCE_TASK**: One-time virus scan task.
   * - **COMMON_GT_BASIC_ONCE_SELECTION**: General paid asset selection.
   * - **FILE_PROTECT_RULE_SWITCH_TYPE_[ID]**: Core file monitoring.
   * - **AGENTLESS_SCAN_CYCLE_CONFIG_INSTANCE**: Agentless detection configuration.
   * - **CSPM_CHECK_SCOPE_CONFIG**: Cloud Security Posture Management (CSPM) check scope configuration.
   * - **AGENTLESS_SCAN_ONCE_TASK_[ID]**: One-time agentless detection task.
   * - **UNKNOWN_THREAT_DETECT_CONFIG_[ID]**: Unknown threat detection (EDR) configuration.
   * For values with [ID], append the specific configuration ID. Currently, support verification applies only to the UNKNOWN_THREAT_DETECT_CONFIG_ prefix. All other types are supported by default.
   * 
   * @example
   * VIRUS_SCAN_CYCLE_CONFIG
   */
  businessType?: string;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The list of assets to query. You can specify up to 100 assets. If this parameter is empty, an empty list is returned. The assets must belong to the current account.
   */
  targetList?: string[];
  static names(): { [key: string]: string } {
    return {
      businessType: 'BusinessType',
      lang: 'Lang',
      targetList: 'TargetList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessType: 'string',
      lang: 'string',
      targetList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.targetList)) {
      $dara.Model.validateArray(this.targetList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

