// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeInstanceListResponseBodyInstanceListAutoProtectCondition extends $dara.Model {
  /**
   * @remarks
   * The events based on which automatic association is triggered.
   */
  events?: string[];
  static names(): { [key: string]: string } {
    return {
      events: 'Events',
    };
  }

  static types(): { [key: string]: any } {
    return {
      events: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.events)) {
      $dara.Model.validateArray(this.events);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeInstanceListResponseBodyInstanceList extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the instance is an Agentic instance.
   * 
   * @example
   * 2
   */
  agenticSpec?: number;
  /**
   * @remarks
   * The conditions for automatic association.
   */
  autoProtectCondition?: DescribeInstanceListResponseBodyInstanceListAutoProtectCondition;
  /**
   * @remarks
   * Specifies whether auto-renewal is enabled for the instance. Valid values:
   * 
   * - **true**: enabled.
   * - **false**: disabled.
   * 
   * @example
   * false
   */
  autoRenewal?: boolean;
  /**
   * @remarks
   * The number of assets that are assigned public IP addresses and protected by the instance that are in the blackhole filtering status.
   * 
   * > You can invoke the [DeleteBlackhole](https://help.aliyun.com/document_detail/118692.html) operation to deactivate the blackhole filtering status for a single protected IP address.
   * 
   * @example
   * 0
   */
  blackholdingCount?: string;
  /**
   * @remarks
   * The commodity type of the instance. Valid values:
   * 
   * - **ddos_ddosorigin_public_cn**: Anti-DDoS Origin 2.0 (Pay-as-you-go) on the Alibaba Cloud China site.
   * - **ddos_ddosorigin_public_intl**: Anti-DDoS Origin 2.0 (Pay-as-you-go) on the Alibaba Cloud International site.
   * 
   * @example
   * ddos_ddosorigin_public_cn
   */
  commodityType?: string;
  /**
   * @remarks
   * The Asset overwrite type of the instance. Valid values:
   * 
   * - **1**: assets that are assigned public IP addresses across multiple regions worldwide.
   * - **2**: assets that are assigned public IP addresses across multiple regions in the Chinese mainland.
   * - **3**: assets that are assigned public IP addresses across multiple regions outside the Chinese mainland.
   * - **4**: assets that are assigned public IP addresses in a single region worldwide.
   * 
   * @example
   * 1
   */
  coverageType?: number;
  /**
   * @remarks
   * The overdue payment status. Valid values:
   * 
   * - **0**: no overdue payments.
   * - **1**: overdue payment.
   * 
   * @example
   * 0
   */
  debtStatus?: number;
  /**
   * @remarks
   * The expiration time of the instance. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1640275200000
   */
  expireTime?: number;
  /**
   * @remarks
   * The purchase time of the instance. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1592886047000
   */
  gmtCreate?: number;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * ddosbgp-cn-oew1pjrk****
   */
  instanceId?: string;
  /**
   * @remarks
   * The protection plan type of the instance. Valid values:
   * 
   * - **0**: Professional Edition.
   * - **1**: Enterprise Edition.
   * 
   * @example
   * 1
   */
  instanceType?: string;
  /**
   * @remarks
   * The protocol type of the IP assets protected by the instance. Valid values:
   * 
   * - **IPv4**: IPv4.
   * - **IPv6**: IPv6.
   * 
   * @example
   * IPv4
   */
  ipType?: string;
  /**
   * @remarks
   * The properties of full logs.
   * 
   * @example
   * {\"mitigationAnalysis\":\"on\",\"mitigationAnalysisCapacity\":1,\"ttl\":180}
   */
  logExt?: string;
  /**
   * @remarks
   * The type of the cloud service associated with the instance. By default, this parameter is not returned. This parameter is returned only when the Anti-DDoS Origin instance is created by using another cloud service. In this case, the code of the cloud service is returned.
   * 
   * Valid values:
   * 
   * - **gamebox**: The Anti-DDoS Origin instance is created by using the Game Security Box service.
   * - **eip**: The Anti-DDoS Origin instance is created by using an Elastic IP Address (EIP) with Anti-DDoS (Enhanced) enabled.
   * 
   * @example
   * gamebox
   */
  product?: string;
  /**
   * @remarks
   * The remark of the instance.
   * 
   * @example
   * test
   */
  remark?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-aek3ccjxxxxx
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The status of the instance. Valid values:
   * 
   * - **1**: normal.
   * - **2**: expired.
   * - **3**: released.
   * 
   * @example
   * 1
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      agenticSpec: 'AgenticSpec',
      autoProtectCondition: 'AutoProtectCondition',
      autoRenewal: 'AutoRenewal',
      blackholdingCount: 'BlackholdingCount',
      commodityType: 'CommodityType',
      coverageType: 'CoverageType',
      debtStatus: 'DebtStatus',
      expireTime: 'ExpireTime',
      gmtCreate: 'GmtCreate',
      instanceId: 'InstanceId',
      instanceType: 'InstanceType',
      ipType: 'IpType',
      logExt: 'LogExt',
      product: 'Product',
      remark: 'Remark',
      resourceGroupId: 'ResourceGroupId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agenticSpec: 'number',
      autoProtectCondition: DescribeInstanceListResponseBodyInstanceListAutoProtectCondition,
      autoRenewal: 'boolean',
      blackholdingCount: 'string',
      commodityType: 'string',
      coverageType: 'number',
      debtStatus: 'number',
      expireTime: 'number',
      gmtCreate: 'number',
      instanceId: 'string',
      instanceType: 'string',
      ipType: 'string',
      logExt: 'string',
      product: 'string',
      remark: 'string',
      resourceGroupId: 'string',
      status: 'string',
    };
  }

  validate() {
    if(this.autoProtectCondition && typeof (this.autoProtectCondition as any).validate === 'function') {
      (this.autoProtectCondition as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeInstanceListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the Anti-DDoS Origin instances.
   */
  instanceList?: DescribeInstanceListResponseBodyInstanceList[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 381D5D33-BB8F-395F-8EE4-AE3BB4B523C4
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of Anti-DDoS Origin instances returned.
   * 
   * @example
   * 1
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      instanceList: 'InstanceList',
      requestId: 'RequestId',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceList: { 'type': 'array', 'itemType': DescribeInstanceListResponseBodyInstanceList },
      requestId: 'string',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.instanceList)) {
      $dara.Model.validateArray(this.instanceList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

