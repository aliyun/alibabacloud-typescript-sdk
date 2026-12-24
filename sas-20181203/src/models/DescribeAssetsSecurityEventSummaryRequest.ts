// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAssetsSecurityEventSummaryRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the container cluster to query.
   * > You can call the [DescribeGroupedContainerInstances](~~DescribeGroupedContainerInstances~~) operation to retrieve this parameter.
   * 
   * @example
   * cc58f827d893f4d7fb3e34b5d4395****
   */
  clusterId?: string;
  /**
   * @remarks
   * The container search field. Valid values:
   * 
   * - **instanceId**: instance ID of the container instance
   * - **clusterId**: instance ID of the cluster
   * - **regionId**: the region of the container
   * - **clusterName**: the name of the cluster
   * - **image**: the name of the image
   * - **imageRepoName**: the name of the image repository
   * - **imageRepoNamespace**: the namespace of the image repository
   * - **imageRepoTag**: the tag of the image repository
   * - **imageDigest**: the digest of the image
   * - **clusterType**: the type of the cluster
   * - **hostIp**: the public IP address
   * - **pod**: the pod
   * - **podIp**: the IP address of the pod
   * - **containerId**: instance ID of the container
   * - **vulStatus**: whether the container has vulnerabilities
   * - **alarmStatus**: whether the container has security alerts
   * - **riskStatus**: whether the container has risks
   * - **riskLevel**: the risk level of the container
   * - **containerScope**: the type of the container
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

