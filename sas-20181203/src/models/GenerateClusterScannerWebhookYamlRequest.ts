// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GenerateClusterScannerWebhookYamlRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the container cluster.
   * > You can invoke the [DescribeGroupedContainerInstances](~~DescribeGroupedContainerInstances~~) operation to obtain this parameter from the ClusterId field.
   * > Note: This parameter only supports the ClusterId of container service ACK clusters. Self-managed Kubernetes clusters or clusters registered by using the GenerateK8sAccessInfo operation are not supported by this operation. You can invoke the DescribeContainerServiceK8sClusters operation to query active ACK clusters.
   * 
   * This parameter is required.
   * 
   * @example
   * c3aaf6c8085f84791882eef200cd2****
   */
  clusterId?: string;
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
   * Specifies whether the incremental scan switch is enabled. Valid values:
   * - **0**: Disabled.
   * - **1**: Enabled.
   * 
   * @example
   * 1
   */
  webhookOpen?: number;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      webhookOpen: 'WebhookOpen',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      resourceDirectoryAccountId: 'number',
      webhookOpen: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

