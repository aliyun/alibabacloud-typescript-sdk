// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OperateCommonTargetConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The target type of the image switch. Valid values:
   * - **repoName**: the name of the repository
   * - **repoNamespace**: the namespace of the repository
   * 
   * @example
   * repoName
   */
  fieldName?: string;
  /**
   * @remarks
   * The name of the repository or the namespace of the repository.
   * 
   * @example
   * cafcmc-dev
   */
  fieldValue?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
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
   * The parameters for configuring proactive defense for the server. This includes the following parameters:
   * 
   * - **targetType**: the dimension of the defense configuration. Currently, only the UUID dimension is supported. Set the value to **uuid**.
   * - **target**: the UUID of the server for which you want to configure the defense settings.
   * - **flag**: specifies whether to enable or disable proactive defense for the server. Set the value to **add** to enable the feature or **del** to disable the feature.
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
   * - **uuid**: the UUID of the server
   * - **Cluster**: the ID of the cluster
   * - **image_repo**: the name of the image repository
   * 
   * @example
   * uuid
   */
  targetType?: string;
  /**
   * @remarks
   * The switch type. Valid values:
   * - **alidetect-scan-enable**: local file detection performed only locally
   * - **ACTION-TRIAL-PERMISSION**: ActionTrail data delivery
   * - **alidetect**: local file detection engine
   * - **container_prevent_escape**: container escape prevention
   * - **image_repo**: image repository scanning
   * - **proc_filter_switch**: log filtering
   * - **agentless**: agentless detection
   * - **rasp**: application protection
   * - **sensitiveFile**: sensitive information scanning
   * - **aliscriptengine**: deep detection engine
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

