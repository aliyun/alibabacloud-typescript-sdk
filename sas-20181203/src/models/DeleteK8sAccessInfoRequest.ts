// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteK8sAccessInfoRequest extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated. You can ignore it.
   * 
   * @example
   * None
   * 
   * @deprecated
   */
  aliyunYundunGatewayApiName?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated. You can ignore it.
   * 
   * @example
   * None
   * 
   * @deprecated
   */
  aliyunYundunGatewayPopName?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated. You can ignore it.
   * 
   * @example
   * None
   * 
   * @deprecated
   */
  aliyunYundunGatewayProjectName?: string;
  /**
   * @remarks
   * Both the directory cluster ID and the record ID are required to delete a multi-cloud installation. If omitted, the legacy self-managed path is retained.
   * 
   * @example
   * cf3824769c85441b4bf3****
   */
  clusterId?: string;
  /**
   * @remarks
   * The default value generated for Kubernetes access. You can obtain the ID by calling the [GenerateK8sAccessInfo](https://help.aliyun.com/document_detail/2623602.html) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 200
   */
  id?: number;
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * > Invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      aliyunYundunGatewayApiName: 'AliyunYundunGatewayApiName',
      aliyunYundunGatewayPopName: 'AliyunYundunGatewayPopName',
      aliyunYundunGatewayProjectName: 'AliyunYundunGatewayProjectName',
      clusterId: 'ClusterId',
      id: 'Id',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliyunYundunGatewayApiName: 'string',
      aliyunYundunGatewayPopName: 'string',
      aliyunYundunGatewayProjectName: 'string',
      clusterId: 'string',
      id: 'number',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

