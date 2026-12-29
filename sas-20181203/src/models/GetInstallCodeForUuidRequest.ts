// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetInstallCodeForUuidRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * > Invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The UUID of the server for which you want to query the client installation code.
   * 
   * 
   * > Invoke the [DescribeCloudCenterInstances](~~DescribeCloudCenterInstances~~) operation to obtain this parameter.
   * 
   * Note: This operation only supports third-party cloud provider assets (assets whose Vendor is not ALIYUN, OUT, or IDC, such as Tencent Cloud, Huawei Cloud, AWS, Azure, and Volcengine). If you pass the UUID of an Alibaba Cloud ECS, on-premises IDC, or OUT asset, the system returns IllegalParameter (HTTP 400, error code -101). You do not need to invoke AddInstallCode to create an installation code in advance. If the asset does not have a valid installation code, the system automatically creates one.
   * 
   * This parameter is required.
   * 
   * @example
   * eae0b46e-2155-422e-9565-ecc52c69****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

