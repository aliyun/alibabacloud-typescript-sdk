// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDDosEventSrcIpResponseBodyIps extends $dara.Model {
  /**
   * @remarks
   * The region code of the attack source. For more information, see [Region codes](https://help.aliyun.com/document_detail/167926.html). For example, **110000** indicates Beijing, China, and **us** indicates the United States.
   * 
   * @example
   * 110000
   */
  areaId?: string;
  /**
   * @remarks
   * The Internet service provider (ISP) of the attack source. Valid values:
   * 
   * - **100017**: China Telecom
   * - **100026**: China Unicom
   * - **100025**: China Mobile
   * - **100027**: CERNET
   * - **100020**: China Tietong
   * - **1000143**: Dr. Peng
   * - **100080**: Gehua
   * - **1000139**: China Broadcasting Network
   * - **100023**: Wired
   * - **100063**: Founder Broadband
   * - **1000337**: Haonet
   * - **100021**: 21Vianet
   * - **1000333**: Wasu Media
   * - **100093**: ChinaNetCenter
   * - **1000401**: Tencent
   * - **100099**: Baidu
   * - **1000323**: Alibaba Cloud
   * - **100098**: Alibaba
   * 
   * @example
   * 100026
   */
  isp?: string;
  /**
   * @remarks
   * The attack source IP address.
   * 
   * @example
   * 218.XX.XX.24
   */
  srcIp?: string;
  static names(): { [key: string]: string } {
    return {
      areaId: 'AreaId',
      isp: 'Isp',
      srcIp: 'SrcIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      areaId: 'string',
      isp: 'string',
      srcIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDDosEventSrcIpResponseBody extends $dara.Model {
  /**
   * @remarks
   * The information about attack source IP addresses.
   */
  ips?: DescribeDDosEventSrcIpResponseBodyIps[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 38A0224E-FDBC-4733-A362-B391827FC1E9
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      ips: 'Ips',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ips: { 'type': 'array', 'itemType': DescribeDDosEventSrcIpResponseBodyIps },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.ips)) {
      $dara.Model.validateArray(this.ips);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

