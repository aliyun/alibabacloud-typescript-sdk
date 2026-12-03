// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDomainTopAttackListResponseBodyAttackList extends $dara.Model {
  /**
   * @remarks
   * The attack QPS. Unit: QPS.
   * 
   * @example
   * 0
   */
  attack?: number;
  /**
   * @remarks
   * The total QPS, including normal service requests and attacks. Unit: QPS.
   * 
   * @example
   * 294
   */
  count?: number;
  /**
   * @remarks
   * The website domain name.
   * 
   * @example
   * www.aliyun.com
   */
  domain?: string;
  static names(): { [key: string]: string } {
    return {
      attack: 'Attack',
      count: 'Count',
      domain: 'Domain',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attack: 'number',
      count: 'number',
      domain: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDomainTopAttackListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The peak QPS data of website services.
   */
  attackList?: DescribeDomainTopAttackListResponseBodyAttackList[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * C33EB3D5-AF96-43CA-9C7E-37A81BC06A1E
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      attackList: 'AttackList',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attackList: { 'type': 'array', 'itemType': DescribeDomainTopAttackListResponseBodyAttackList },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.attackList)) {
      $dara.Model.validateArray(this.attackList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

