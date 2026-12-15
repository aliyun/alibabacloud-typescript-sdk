// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeRegionsResponseBodyRegions extends $dara.Model {
  /**
   * @remarks
   * The data redundancy type.
   */
  dataRedundancyType?: string[];
  /**
   * @remarks
   * The Simple Log Service VPC internal endpoint.
   * 
   * @example
   * cn-hangzhou-internal.log.aliyuncs.com
   */
  internalEndpoint?: string;
  /**
   * @remarks
   * The Simple Log Service public endpoint.
   * 
   * @example
   * cn-hangzhou.log.aliyuncs.com
   */
  internetEndpoint?: string;
  /**
   * @remarks
   * The Simple Log Service internal endpoint.
   * 
   * @example
   * cn-hangzhou-intranet.log.aliyuncs.com
   */
  intranetEndpoint?: string;
  /**
   * @remarks
   * The Simple Log Service region name.
   * 
   * @example
   * China (Hangzhou)
   */
  localName?: string;
  /**
   * @remarks
   * SLS region
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  static names(): { [key: string]: string } {
    return {
      dataRedundancyType: 'dataRedundancyType',
      internalEndpoint: 'internalEndpoint',
      internetEndpoint: 'internetEndpoint',
      intranetEndpoint: 'intranetEndpoint',
      localName: 'localName',
      region: 'region',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataRedundancyType: { 'type': 'array', 'itemType': 'string' },
      internalEndpoint: 'string',
      internetEndpoint: 'string',
      intranetEndpoint: 'string',
      localName: 'string',
      region: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.dataRedundancyType)) {
      $dara.Model.validateArray(this.dataRedundancyType);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeRegionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The region ID.
   */
  regions?: DescribeRegionsResponseBodyRegions[];
  static names(): { [key: string]: string } {
    return {
      regions: 'regions',
    };
  }

  static types(): { [key: string]: any } {
    return {
      regions: { 'type': 'array', 'itemType': DescribeRegionsResponseBodyRegions },
    };
  }

  validate() {
    if(Array.isArray(this.regions)) {
      $dara.Model.validateArray(this.regions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

