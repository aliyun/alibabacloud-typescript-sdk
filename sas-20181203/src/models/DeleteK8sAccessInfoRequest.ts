// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteK8sAccessInfoRequest extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated and can be ignored.
   * 
   * @example
   * None
   * 
   * @deprecated
   */
  aliyunYundunGatewayApiName?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated and can be ignored.
   * 
   * @example
   * None
   * 
   * @deprecated
   */
  aliyunYundunGatewayPopName?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated and can be ignored.
   * 
   * @example
   * None
   * 
   * @deprecated
   */
  aliyunYundunGatewayProjectName?: string;
  /**
   * @remarks
   * The cluster ID. To delete a multi-cloud installation, you must provide both the folder ClusterId and the record Id. If this parameter is omitted, the legacy self-managed path is retained.
   * 
   * @example
   * cf3824769c85441b4bf3****
   */
  clusterId?: string;
  /**
   * @remarks
   * The default value generated when connecting to Kubernetes. You can obtain the ID by calling the [GenerateK8sAccessInfo](https://help.aliyun.com/document_detail/2623602.html) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 200
   */
  id?: number;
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

