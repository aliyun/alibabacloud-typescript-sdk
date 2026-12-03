// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The address type. Valid values:
   * - **Ipv4**: IPv4.
   * - **Ipv6**: IPv6.
   * 
   * @example
   * Ipv4
   */
  addressType?: string;
  /**
   * @remarks
   * The burstable protection bandwidth in the Chinese mainland. Unit: Gbit/s.
   * 
   * @example
   * 30
   */
  bandwidth?: string;
  /**
   * @remarks
   * The basic protection bandwidth in the Chinese mainland. Unit: Gbit/s.
   * 
   * @example
   * 30
   */
  baseBandwidth?: string;
  /**
   * @remarks
   * The number of protected domain names.
   * 
   * @example
   * 50
   */
  domainCount?: string;
  /**
   * @remarks
   * The mitigation plan in the Chinese mainland. Valid values:
   * 
   * - **coop**: indicates the Professional Edition of Anti-DDoS Pro or Anti-DDoS Premium in the Chinese mainland.
   * - **advance**: indicates the Premium Edition of Anti-DDoS Pro or Anti-DDoS Premium in the Chinese mainland.
   * 
   * @example
   * coop
   */
  editionSale?: string;
  /**
   * @remarks
   * The feature edition. Valid values:
   * 
   * - **0**: Standard features.
   * - **1**: Enhanced features.
   * 
   * @example
   * 0
   */
  functionVersion?: string;
  /**
   * @remarks
   * The ID of the Anti-DDoS Pro or Anti-DDoS Premium instance.
   * > You can call the [DescribeInstanceIds](https://help.aliyun.com/document_detail/157459.html) operation to query the IDs of all Anti-DDoS Pro or Anti-DDoS Premium instances.
   * 
   * This parameter is required.
   * 
   * @example
   * ddoscoo-cn-6ja1y6p5****
   */
  instanceId?: string;
  /**
   * @remarks
   * The type of specification change. Valid values:
   * - UPGRADE: Upgrade.
   * - DOWNGRADE: Downgrade.
   * 
   * This parameter is required.
   * 
   * @example
   * UPGRADE
   */
  modifyType?: string;
  /**
   * @remarks
   * The clean bandwidth outside the Chinese mainland. Unit: Mbit/s.
   * 
   * @example
   * 200
   */
  normalBandwidth?: string;
  /**
   * @remarks
   * The clean queries per second (QPS). Unit: Mbit/s.
   * 
   * @example
   * 100
   */
  normalQps?: string;
  /**
   * @remarks
   * The number of protected ports.
   * 
   * @example
   * 50
   */
  portCount?: string;
  /**
   * @remarks
   * The mitigation plan outside the Chinese mainland. Valid values:
   * 
   * - **0**: indicates the Insurance mitigation plan of Anti-DDoS Pro or Anti-DDoS Premium outside the Chinese mainland.
   * - **1**: indicates the Unlimited mitigation plan of Anti-DDoS Pro or Anti-DDoS Premium outside the Chinese mainland.
   * - **2**: indicates the acceleration line of Anti-DDoS Pro or Anti-DDoS Premium outside the Chinese mainland.
   * - **3**: indicates the secure acceleration line of Anti-DDoS Pro or Anti-DDoS Premium outside the Chinese mainland.
   * 
   * @example
   * 0
   */
  productPlan?: string;
  /**
   * @remarks
   * The product type. Valid values:
   * 
   * - **ddoscoo**: indicates an upgrade or downgrade for an Anti-DDoS Pro or Anti-DDoS Premium instance in the Chinese mainland by using an Alibaba Cloud account on the China site.
   * - **ddoscoo_intl**: indicates an upgrade or downgrade for an Anti-DDoS Pro or Anti-DDoS Premium instance in the Chinese mainland by using an Alibaba Cloud account on the International site.
   * - **ddosDip**: indicates an upgrade or downgrade for an Anti-DDoS Pro or Anti-DDoS Premium instance outside the Chinese mainland by using an Alibaba Cloud account on the China site or International site.
   * 
   * This parameter is required.
   * 
   * @example
   * ddoscoo
   */
  productType?: string;
  /**
   * @remarks
   * The clean bandwidth in the Chinese mainland. Unit: Mbit/s.
   * 
   * @example
   * 300
   */
  serviceBandwidth?: string;
  /**
   * @remarks
   * The line resource of the instance in the Chinese mainland. Valid values:
   * 
   * - **coop-line-001**: indicates the 8-line BGP line for Anti-DDoS Pro or Anti-DDoS Premium in the Chinese mainland.
   * 
   * @example
   * coop-line-001
   */
  servicePartner?: string;
  static names(): { [key: string]: string } {
    return {
      addressType: 'AddressType',
      bandwidth: 'Bandwidth',
      baseBandwidth: 'BaseBandwidth',
      domainCount: 'DomainCount',
      editionSale: 'EditionSale',
      functionVersion: 'FunctionVersion',
      instanceId: 'InstanceId',
      modifyType: 'ModifyType',
      normalBandwidth: 'NormalBandwidth',
      normalQps: 'NormalQps',
      portCount: 'PortCount',
      productPlan: 'ProductPlan',
      productType: 'ProductType',
      serviceBandwidth: 'ServiceBandwidth',
      servicePartner: 'ServicePartner',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addressType: 'string',
      bandwidth: 'string',
      baseBandwidth: 'string',
      domainCount: 'string',
      editionSale: 'string',
      functionVersion: 'string',
      instanceId: 'string',
      modifyType: 'string',
      normalBandwidth: 'string',
      normalQps: 'string',
      portCount: 'string',
      productPlan: 'string',
      productType: 'string',
      serviceBandwidth: 'string',
      servicePartner: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

