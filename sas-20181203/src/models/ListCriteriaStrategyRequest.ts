// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCriteriaStrategyRequest extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * > You can call the [DescribeGroupedContainerInstances](~~DescribeGroupedContainerInstances~~) operation to query this value.
   * 
   * You must specify at least one of the following parameters: ClusterId, StrategyName, Namespace, ImageName, and Label. If none of these parameters are specified, the service returns HTTP 400 with the error code -101 and the error message "Param Not Null or Empty".
   * 
   * @example
   * c4af4fdf38a98496a9b63c2be5dae****
   */
  clusterId?: string;
  /**
   * @remarks
   * The name of the image.
   * > You can call the [GetOpaClusterImageList](~~GetOpaClusterImageList~~) operation to query this value.
   * 
   * @example
   * testImage
   */
  imageName?: string;
  /**
   * @remarks
   * The container label.
   * > You can call the [GetOpaClusterLabelList](~~GetOpaClusterLabelList~~) operation to query this value.
   * 
   * @example
   * testlabel
   */
  label?: string;
  /**
   * @remarks
   * The namespace of the cluster.
   * > You can call the [GetOpaClusterNamespaceList](~~GetOpaClusterNamespaceList~~) operation to query this value.
   * 
   * @example
   * test
   */
  namespace?: string;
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
   * The name of the container proactive defense rule.
   * 
   * @example
   * test
   */
  strategyName?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      imageName: 'ImageName',
      label: 'Label',
      namespace: 'Namespace',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      strategyName: 'StrategyName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      imageName: 'string',
      label: 'string',
      namespace: 'string',
      resourceDirectoryAccountId: 'number',
      strategyName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

