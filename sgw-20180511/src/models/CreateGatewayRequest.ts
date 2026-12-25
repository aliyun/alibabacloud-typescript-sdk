// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateGatewayRequest extends $dara.Model {
  /**
   * @remarks
   * The category of the gateway. Default value: `Aliyun`.
   * 
   * @example
   * Aliyun
   */
  category?: string;
  /**
   * @remarks
   * The description of the gateway. The description must be 0 to 255 characters in length.
   * 
   * @example
   * For testing
   */
  description?: string;
  /**
   * @remarks
   * <props="china">The specifications of the gateway. **This parameter affects billing**. **For more information**, see [Billable items and billing methods](https://help.aliyun.com/document_detail/126872.html?spm=a2c4g.11186623.2.18.2d7376e8ZmSIJp#concept-126872-zh).
   * <props="intl">The specifications of the gateway. **This parameter affects billing**. **For more information**, see [Billable items and billing methods](https://www.alibabacloud.com/help/zh/csg/billable-items-and-billing-methods).
   * 
   * 
   * If your gateway is deployed in an on-premises data center, you can ignore this parameter.
   * 
   * If your gateway is deployed on Alibaba Cloud, valid values are:
   * 
   * - Basic: Basic
   * 
   * - Standard: Standard
   * 
   * - Enhanced: Enhanced
   * 
   * - Advanced: Advanced
   * 
   * @example
   * Basic
   */
  gatewayClass?: string;
  /**
   * @remarks
   * The location of the gateway. Valid values:
   * 
   * - Cloud: cloud gateway.
   * 
   * - On_Premise: on-premises gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * Cloud
   */
  location?: string;
  /**
   * @remarks
   * The name of the gateway. The name must be 1 to 60 characters in length, start with a letter or a Chinese character, and can contain letters, Chinese characters, digits, underscores (_), hyphens (-), and periods (.).
   * 
   * This parameter is required.
   * 
   * @example
   * alex***
   */
  name?: string;
  /**
   * @remarks
   * <props="china">The billing method of the gateway. **This parameter affects billing**. **For more information**, see [Billable items and billing methods](https://help.aliyun.com/document_detail/126872.html?spm=a2c4g.11186623.2.18.2d7376e8ZmSIJp#concept-126872-zh).
   * <props="intl">The billing method of the gateway. **This parameter affects billing**. **For more information**, see [Billable items and billing methods](https://www.alibabacloud.com/help/zh/csg/billable-items-and-billing-methods).
   * Valid values:
   * 
   * - true: pay-as-you-go.
   * 
   * - false: subscription.
   * 
   * Default value: false (subscription).
   * 
   * @example
   * true
   */
  postPaid?: boolean;
  /**
   * @remarks
   * <props="china">The Internet bandwidth for data transmission. Unit: Mbit/s. Valid values: 5 to 200. **This parameter affects billing**. **For more information**, see [Billable items and billing methods](https://help.aliyun.com/document_detail/126872.html?spm=a2c4g.11186623.2.18.2d7376e8ZmSIJp#concept-126872-zh).
   * <props="intl">The Internet bandwidth for data transmission. Unit: Mbit/s. Valid values: 5 to 200. **This parameter affects billing**. **For more information**, see [Billable items and billing methods](https://www.alibabacloud.com/help/zh/csg/billable-items-and-billing-methods).
   * > - This parameter is supported only by cloud gateways. Ignore this parameter for on-premises gateways.
   * > - Configure this parameter only when you need to mount OSS buckets across regions.
   * > - If you set this parameter to 0 or leave it empty, the default value 5 is used.
   * 
   * @example
   * 5
   */
  publicNetworkBandwidth?: number;
  /**
   * @remarks
   * Specifies whether to release the gateway upon expiration when the billing method is upfront. Valid values:
   * 
   * - true: The gateway undergoes automatic release and is directly accepted back upon expiration.
   * 
   * - false: The billing method of the gateway is automatically changed to the pay-as-you-go pattern after the upfront billing expires.
   * 
   * @example
   * true
   */
  releaseAfterExpiration?: boolean;
  /**
   * @remarks
   * The ID of the resource region.
   * 
   * @example
   * cn-hangzhou
   */
  resourceRegionId?: string;
  /**
   * @remarks
   * The ID of the vSwitch for the secondary node of the high-availability gateway.
   * 
   * @example
   * vsw-bp1krhkglx3nahcx9s***
   */
  secondaryVSwitchId?: string;
  securityToken?: string;
  /**
   * @remarks
   * The ID of the gateway cluster. This parameter is required if you do not specify the ResourceRegionId parameter.
   * 
   * @example
   * sb-0001b2otnkdxrigeq***
   */
  storageBundleId?: string;
  /**
   * @remarks
   * The type of the gateway. Valid values:
   * 
   * - File: file gateway.
   * 
   * - Iscsi: block gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * File
   */
  type?: string;
  /**
   * @remarks
   * <props="china">Instance ID of the untrusted ([CloudBox](https://www.alibabacloud.com/help/en/csg/user-guide/whatis-csg-on-cloud-box)) instance.
   * 
   * <props="intl">Instance ID of the untrusted ([CloudBox](https://www.alibabacloud.com/help/zh/csg/product-overview/whatis-csg-on-cloud-box)) instance.
   * 
   * @example
   * cb-2vcdsa32432***
   */
  untrustedEnvId?: string;
  /**
   * @remarks
   * <props="china">The actual specifications of the gateway in an untrusted ([CloudBox](https://www.alibabacloud.com/help/en/csg/user-guide/whatis-csg-on-cloud-box)) scenario.
   * 
   * <props="intl">The actual specifications of the gateway in an untrusted ([CloudBox](https://www.alibabacloud.com/help/zh/csg/product-overview/whatis-csg-on-cloud-box)) scenario.
   * 
   * @example
   * ecs.g6.large
   */
  untrustedEnvInstanceType?: string;
  /**
   * @remarks
   * The ID of the vSwitch. If your gateway is deployed in an on-premises data center, you can ignore this parameter.
   * 
   * - The vSwitch must be in the same VPC as the Elastic Computing Service server that you want to mount.
   * 
   * - If no gateway resources can be allocated in the active zone where the current vSwitch is deployed, create a vSwitch in another zone.
   * 
   * @example
   * vsw-bp1krhkglx3nahkb9s***
   */
  vSwitchId?: string;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      description: 'Description',
      gatewayClass: 'GatewayClass',
      location: 'Location',
      name: 'Name',
      postPaid: 'PostPaid',
      publicNetworkBandwidth: 'PublicNetworkBandwidth',
      releaseAfterExpiration: 'ReleaseAfterExpiration',
      resourceRegionId: 'ResourceRegionId',
      secondaryVSwitchId: 'SecondaryVSwitchId',
      securityToken: 'SecurityToken',
      storageBundleId: 'StorageBundleId',
      type: 'Type',
      untrustedEnvId: 'UntrustedEnvId',
      untrustedEnvInstanceType: 'UntrustedEnvInstanceType',
      vSwitchId: 'VSwitchId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      description: 'string',
      gatewayClass: 'string',
      location: 'string',
      name: 'string',
      postPaid: 'boolean',
      publicNetworkBandwidth: 'number',
      releaseAfterExpiration: 'boolean',
      resourceRegionId: 'string',
      secondaryVSwitchId: 'string',
      securityToken: 'string',
      storageBundleId: 'string',
      type: 'string',
      untrustedEnvId: 'string',
      untrustedEnvInstanceType: 'string',
      vSwitchId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

