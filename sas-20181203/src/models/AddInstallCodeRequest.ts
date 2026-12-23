// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddInstallCodeRequest extends $dara.Model {
  /**
   * @remarks
   * The expiration date of the installation verification code. The value is a 13-digit timestamp.
   * >The installation verification code can only be used within its validity period. An expired installation verification code cannot be used.
   * 
   * @example
   * 1680257463853
   */
  expiredDate?: number;
  /**
   * @remarks
   * The ID of the group to which the asset is to be bound.
   * >You can call the [DescribeAllGroups](~~DescribeAllGroups~~) operation to query the value of this parameter.
   * 
   * @example
   * 8076980
   */
  groupId?: number;
  /**
   * @remarks
   * Specifies whether to create an image. Default value: **false**. Valid values:
   * 
   * - **false**: No
   * 
   * - **true**: Yes
   * 
   * @example
   * false
   */
  onlyImage?: boolean;
  /**
   * @remarks
   * The operating system of the instance. Default value: **linux**. Valid values:
   * 
   * - **linux**: Linux
   * 
   * - **windows**: Windows
   * 
   * @example
   * linux
   */
  os?: string;
  /**
   * @remarks
   * The ID of the PrivateLink endpoint.
   * 
   * @example
   * 72845
   */
  privateLinkId?: number;
  /**
   * @remarks
   * The name of the proxy cluster.
   * 
   * @example
   * proxy_test
   */
  proxyCluster?: string;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The name of the service provider of the asset. Default value: **ALIYUN**.
   * 
   * >You can call the [DescribeVendorList](~~DescribeVendorList~~) operation to query the value of this parameter.
   * 
   * @example
   * ALIYUN
   */
  vendorName?: string;
  static names(): { [key: string]: string } {
    return {
      expiredDate: 'ExpiredDate',
      groupId: 'GroupId',
      onlyImage: 'OnlyImage',
      os: 'Os',
      privateLinkId: 'PrivateLinkId',
      proxyCluster: 'ProxyCluster',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      vendorName: 'VendorName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expiredDate: 'number',
      groupId: 'number',
      onlyImage: 'boolean',
      os: 'string',
      privateLinkId: 'number',
      proxyCluster: 'string',
      resourceDirectoryAccountId: 'number',
      vendorName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

