// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAssetsSecurityEventSummaryRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the container cluster to query.
   * > You can call the [DescribeGroupedContainerInstances](~~DescribeGroupedContainerInstances~~) operation to obtain this parameter.
   * 
   * @example
   * cc58f827d893f4d7fb3e34b5d4395****
   */
  clusterId?: string;
  /**
   * @remarks
   * The container search field. Valid values:
   * 
   * - **instanceId**: the container instance ID
   * - **clusterId**: the cluster ID
   * - **regionId**: the container region
   * - **clusterName**: the cluster name
   * - **image**: the image name
   * - **imageRepoName**: the image repository name
   * - **imageRepoNamespace**: the image repository namespace
   * - **imageRepoTag**: the image repository tag
   * - **imageDigest**: the image digest
   * - **clusterType**: the cluster type
   * - **hostIp**: the public IP address
   * - **pod**: the pod
   * - **podIp**: the pod IP address
   * - **containerId**: the container ID
   * - **vulStatus**: whether the container has vulnerabilities
   * - **alarmStatus**: whether the container has security alerts
   * - **riskStatus**: whether the container has risks
   * - **riskLevel**: the risk level of the container
   * - **containerScope**: the container type
   * 
   * @example
   * clusterName
   */
  containerFieldName?: string;
  /**
   * @remarks
   * The value of the container search field.
   * 
   * @example
   * arms-prom-operator
   */
  containerFieldValue?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 113.108.XX.XX
   */
  sourceIp?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      containerFieldName: 'ContainerFieldName',
      containerFieldValue: 'ContainerFieldValue',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      resourceOwnerId: 'ResourceOwnerId',
      sourceIp: 'SourceIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      containerFieldName: 'string',
      containerFieldValue: 'string',
      resourceDirectoryAccountId: 'number',
      resourceOwnerId: 'number',
      sourceIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

