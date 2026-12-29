// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BindAccountRequest extends $dara.Model {
  /**
   * @remarks
   * The AccessKey ID of the cloud account. The AccessKey ID must belong to a third-party cloud vendor whose multi-cloud asset authorization is configured in Security Center. To configure the authorization, call the AddCloudVendorAccountAK operation of Security Center to register the AccessKey ID. Set the Vendor parameter to HUAWEICLOUD or Tencent, and set the SecretId parameter to the value of this parameter. Then, call this operation to associate the corresponding multi-cloud account with threat analysis.
   * 
   * This parameter is required.
   * 
   * @example
   * ABCXXXXXXXX
   */
  accessId?: string;
  /**
   * @remarks
   * The ID of the cloud account.
   * 
   * This parameter is required.
   * 
   * @example
   * 123xxxxxxx
   */
  accountId?: string;
  /**
   * @remarks
   * The name of the multi-cloud account.
   * 
   * This parameter is required.
   * 
   * @example
   * Sample multi-cloud account
   */
  accountName?: string;
  /**
   * @remarks
   * The code of the multi-cloud provider. Valid values:
   * - hcloud: Huawei Cloud.
   * - qcloud: Tencent Cloud.
   * 
   * This parameter is required.
   * 
   * @example
   * hcloud
   */
  cloudCode?: string;
  /**
   * @remarks
   * The region of the data management center for threat analysis. Select the region of the management center based on the region where your assets are located. Valid values:
   * - cn-hangzhou: Assets are located in the Chinese mainland and Hong Kong (China).
   * - ap-southeast-1: Assets are located outside the Chinese mainland.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the user whose perspective the administrator switches to.
   * 
   * @example
   * 113091674488****
   */
  roleFor?: number;
  /**
   * @remarks
   * The view type. Valid values:
   * - 0: The view of the current Alibaba Cloud account.
   * - 1: The view of all accounts in the enterprise.
   * 
   * @example
   * 1
   */
  roleType?: number;
  static names(): { [key: string]: string } {
    return {
      accessId: 'AccessId',
      accountId: 'AccountId',
      accountName: 'AccountName',
      cloudCode: 'CloudCode',
      regionId: 'RegionId',
      roleFor: 'RoleFor',
      roleType: 'RoleType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessId: 'string',
      accountId: 'string',
      accountName: 'string',
      cloudCode: 'string',
      regionId: 'string',
      roleFor: 'number',
      roleType: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

