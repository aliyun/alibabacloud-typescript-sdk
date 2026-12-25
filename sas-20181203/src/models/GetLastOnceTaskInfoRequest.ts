// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLastOnceTaskInfoRequest extends $dara.Model {
  /**
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The source from which the task is added.
   * 
   * @example
   * console_batch
   */
  source?: string;
  /**
   * @remarks
   * The node name. Valid values:
   * - **CLIENT_PROBLEM_CHECK**: client troubleshooting node
   * - **CLIENT_DEV_OPS**: cloud O&M node
   * - **ASSET_SECURITY_CHECK**: asset collection node
   * - **ASSETS_COLLECTION**: Asset Fingerprints collection node
   * - **IMAGE_SCAN**: container image scan node
   * - **AI_SECURITY_CHECK**: AI asset synchronization node
   * - **IDC_PROBE_SCAN**: IDC probe scan node
   * - **ATTACK_SURFACE_SCAN**: attack surface border asset scan node
   * - **ASSET_EXPOSURE_SCAN**: asset exposure scan node
   * - **VUL_CHECK_TASK**: vulnerability scanning node
   * 
   * This parameter is required.
   * 
   * @example
   * ASSETS_COLLECTION
   */
  taskName?: string;
  /**
   * @remarks
   * The node type. Valid values:
   * - **CLIENT_PROBLEM_CHECK**: client troubleshooting node
   * - **CLIENT_DEV_OPS**: cloud O&M node
   * - **ASSET_SECURITY_CHECK**: asset collection node
   * - **ASSETS_COLLECTION**: Asset Fingerprints collection node
   * - **IMAGE_SCAN**: container image scan node
   * - **AI_SECURITY_CHECK**: AI asset synchronization node
   * - **IDC_PROBE_SCAN**: IDC probe scan node
   * - **ATTACK_SURFACE_SCAN**: attack surface border asset scan node
   * - **ASSET_EXPOSURE_SCAN**: asset exposure scan node
   * - **VUL_CHECK_TASK**: vulnerability scanning node
   * 
   * This parameter is required.
   * 
   * @example
   * ASSETS_COLLECTION
   */
  taskType?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      source: 'Source',
      taskName: 'TaskName',
      taskType: 'TaskType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      source: 'string',
      taskName: 'string',
      taskType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

