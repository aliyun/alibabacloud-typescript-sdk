// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetOnceTaskResultInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The member accounts are Alibaba Cloud accounts.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 176618589410****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The ID of the scan task.
   * 
   * This parameter is required.
   * 
   * @example
   * 9dfa3a7eb9547781632785b49003****
   */
  taskId?: string;
  /**
   * @remarks
   * The node name. Valid values:
   * - **CLIENT_PROBLEM_CHECK**: Client troubleshooting node.
   * - **CLIENT_DEV_OPS**: Cloud O&M node.
   * - **ASSET_SECURITY_CHECK**: Asset collection node.
   * - **ASSETS_COLLECTION**: Asset Fingerprints collection node.
   * - **IMAGE_SCAN**: Container image scan node.
   * - **AI_SECURITY_CHECK**: AI asset synchronization node.
   * - **IDC_PROBE_SCAN**: IDC probe scan node.
   * - **ATTACK_SURFACE_SCAN**: Attack surface border asset scan node.
   * - **ASSET_EXPOSURE_SCAN**: Asset exposure scan node.
   * - **VUL_CHECK_TASK**: Vulnerability scanning node.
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
   * - **CLIENT_PROBLEM_CHECK**: Client troubleshooting node.
   * - **CLIENT_DEV_OPS**: Cloud O&M node.
   * - **ASSET_SECURITY_CHECK**: Asset collection node.
   * - **ASSETS_COLLECTION**: Asset Fingerprints collection node.
   * - **IMAGE_SCAN**: Container image scan node.
   * - **AI_SECURITY_CHECK**: AI asset synchronization node.
   * - **IDC_PROBE_SCAN**: IDC probe scan node.
   * - **ATTACK_SURFACE_SCAN**: Attack surface border asset scan node.
   * - **ASSET_EXPOSURE_SCAN**: Asset exposure scan node.
   * - **VUL_CHECK_TASK**: Vulnerability scanning node.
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
      taskId: 'TaskId',
      taskName: 'TaskName',
      taskType: 'TaskType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      taskId: 'string',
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

