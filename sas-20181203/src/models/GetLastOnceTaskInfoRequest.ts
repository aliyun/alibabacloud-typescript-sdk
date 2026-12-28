// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLastOnceTaskInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the member accounts in the resource folder, which is an Alibaba Cloud account ID.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The source of the added task.
   * 
   * @example
   * console_batch
   */
  source?: string;
  /**
   * @remarks
   * The task name. Valid values:
   * - **CLIENT_PROBLEM_CHECK**: Client troubleshooting node.
   * - **CLIENT_DEV_OPS**: Cloud O&M node.
   * - **ASSET_SECURITY_CHECK**: Asset collection node.
   * - **ASSETS_COLLECTION**: Asset Fingerprints collection node.
   * - **IMAGE_SCAN**: Container image scan node.
   * - **AI_SECURITY_CHECK**: AI asset synchronization node.
   * - **IDC_PROBE_SCAN**: IDC probe scan node.
   * - **ATTACK_SURFACE_SCAN**: Attack surface border asset scan node.
   * - **ASSET_EXPOSURE_SCAN**: Asset exposure scan node.
   * - **VUL_CHECK_TASK**: vulnerability scanning node.
   * 
   * This parameter is required.
   * 
   * @example
   * ASSETS_COLLECTION
   */
  taskName?: string;
  /**
   * @remarks
   * The task type. Valid values:
   * - **CLIENT_PROBLEM_CHECK**: Client troubleshooting node.
   * - **CLIENT_DEV_OPS**: Cloud O&M node.
   * - **ASSET_SECURITY_CHECK**: Asset collection node.
   * - **ASSETS_COLLECTION**: Asset Fingerprints collection node.
   * - **IMAGE_SCAN**: Container image scan node.
   * - **AI_SECURITY_CHECK**: AI asset synchronization node.
   * - **IDC_PROBE_SCAN**: IDC probe scan node.
   * - **ATTACK_SURFACE_SCAN**: Attack surface border asset scan node.
   * - **ASSET_EXPOSURE_SCAN**: Asset exposure scan node.
   * - **VUL_CHECK_TASK**: vulnerability scanning node.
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

