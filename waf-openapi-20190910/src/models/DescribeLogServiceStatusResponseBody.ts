// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeLogServiceStatusResponseBodyDomainStatus extends $dara.Model {
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * www.aliyun.com
   */
  domain?: string;
  /**
   * @remarks
   * Indicates whether log collection is enabled for the domain name. Valid values:
   * 
   * - **1**: enabled.
   * - **0**: disabled.
   * 
   * @example
   * 1
   */
  slsLogActive?: number;
  static names(): { [key: string]: string } {
    return {
      domain: 'Domain',
      slsLogActive: 'SlsLogActive',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domain: 'string',
      slsLogActive: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeLogServiceStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The log collection status of the domain names, indicating whether log collection is enabled.
   */
  domainStatus?: DescribeLogServiceStatusResponseBodyDomainStatus[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * D7861F61-5B61-46CE-A47C-6B19****5EB0
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of returned entries.
   * 
   * @example
   * 63
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      domainStatus: 'DomainStatus',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainStatus: { 'type': 'array', 'itemType': DescribeLogServiceStatusResponseBodyDomainStatus },
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.domainStatus)) {
      $dara.Model.validateArray(this.domainStatus);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

