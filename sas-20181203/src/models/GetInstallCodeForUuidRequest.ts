// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetInstallCodeForUuidRequest extends $dara.Model {
  /**
   * @remarks
   * The UUID of the server whose client installation code you want to query.
   * 
   * > You can call the [DescribeCloudCenterInstances](~~DescribeCloudCenterInstances~~) operation to obtain this parameter.
   * 
   * Note: This operation supports only assets from third-party cloud providers (assets whose Vendor is not ALIYUN, OUT, or IDC, such as Tencent Cloud, Huawei Cloud, AWS, Azure, and Volcengine). If you specify the UUID of an Alibaba Cloud ECS instance, an on-premises IDC asset, or an OUT asset, the system returns the IllegalParameter error (HTTP 400, error code -101). You do not need to call the AddInstallCode operation to create an installation code in advance. If the asset does not have a valid installation code, the system automatically creates one.
   * 
   * This parameter is required.
   * 
   * @example
   * eae0b46e-2155-422e-9565-ecc52c69****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

