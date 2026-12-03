// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OperateCommonTargetConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The target type of the image switch. Valid values:
   * - **repoName**: the repository name
   * - **repoNamespace**: the repository namespace name
   * 
   * @example
   * repoName
   */
  fieldName?: string;
  /**
   * @remarks
   * The repository name or the repository namespace name.
   * 
   * @example
   * cafcmc-dev
   */
  fieldValue?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to retrieve this parameter.
   * 
   * @example
   * 1766185894104675
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 182.92.XXX.XXX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The parameters for configuring proactive defense for servers. This includes the following parameters:
   * 
   * - **targetType**: the dimension of the defense configuration. Currently, only the UUID dimension is supported. Set the value to **uuid**.
   * - **target**: the UUID of the server for which you want to configure defense settings
   * - **flag**: specifies whether to enable or disable proactive defense for the server. Valid values: **add** (enable) and **del** (disable).
   * 
   * This parameter is required.
   * 
   * @example
   * [
   *       {
   *             "targetType": "uuid",
   *             "target": "f329a044-6a2f-49a0-9d33-352f6c1d****",
   *             "flag": "del"
   *       }
   * ]
   */
  targetOperations?: string;
  /**
   * @remarks
   * The target asset type. Valid values:
   * - **uuid**: the server UUID
   * - **Cluster**: the cluster ID
   * - **image_repo**: the image repository name
   * 
   * @example
   * uuid
   */
  targetType?: string;
  /**
   * @remarks
   * The switch type. Valid values:
   * - **alidetect-scan-enable**: local-only file detection
   * - **ACTION-TRIAL-PERMISSION**: ActionTrail data delivery
   * - **alidetect**: the local file detection engine
   * - **container_prevent_escape**: container escape prevention
   * - **image_repo**: repository image scanning
   * - **proc_filter_switch**: log filtering
   * - **agentless**: agentless detection
   * - **rasp**: application protection
   * - **sensitiveFile**: sensitive information scanning
   * - **aliscriptengine**: the deep detection engine
   * - **containerNetwork**: container visualization
   * 
   * This parameter is required.
   * 
   * @example
   * alidetect
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      fieldName: 'FieldName',
      fieldValue: 'FieldValue',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
      targetOperations: 'TargetOperations',
      targetType: 'TargetType',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fieldName: 'string',
      fieldValue: 'string',
      resourceDirectoryAccountId: 'number',
      sourceIp: 'string',
      targetOperations: 'string',
      targetType: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

