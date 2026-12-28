// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListK8sAccessInfoRequest extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated and can be ignored.
   * 
   * @example
   * deprecated
   * 
   * @deprecated
   */
  aliyunYundunGatewayApiName?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated and can be ignored.
   * 
   * @example
   * deprecated
   * 
   * @deprecated
   */
  aliyunYundunGatewayPopName?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated and can be ignored.
   * 
   * @example
   * deprecated
   * 
   * @deprecated
   */
  aliyunYundunGatewayProjectName?: string;
  /**
   * @remarks
   * Optional. If you specify this parameter, the system queries only the independent installation records for the current multi-cloud lifecycle under the trusted tenant.
   * 
   * @example
   * cf3824769c85441b4bf3****
   */
  clusterId?: string;
  /**
   * @remarks
   * The language of the request and response. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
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
      lang: 'Lang',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliyunYundunGatewayApiName: 'string',
      aliyunYundunGatewayPopName: 'string',
      aliyunYundunGatewayProjectName: 'string',
      clusterId: 'string',
      lang: 'string',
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

