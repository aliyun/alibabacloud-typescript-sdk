// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeRegionsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The English name of the region.
   * 
   * @example
   * China (Hangzhou)
   */
  enName?: string;
  /**
   * @remarks
   * The region name displayed in the requested language.
   * 
   * @example
   * China East 1 (Hangzhou)
   */
  localName?: string;
  /**
   * @remarks
   * The MaxCompute endpoint of the region.
   * 
   * @example
   * maxcompute.cn-hangzhou.aliyuncs.com
   */
  regionEndpoint?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      enName: 'enName',
      localName: 'localName',
      regionEndpoint: 'regionEndpoint',
      regionId: 'regionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enName: 'string',
      localName: 'string',
      regionEndpoint: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeRegionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of MaxCompute regions.
   */
  data?: DescribeRegionsResponseBodyData[];
  /**
   * @remarks
   * The request ID of the current call, which can be used to query request logs and troubleshoot exceptions.
   * 
   * @example
   * A9E5C7F4-42AC-4FFA-9019-B6B2B57983EF
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': DescribeRegionsResponseBodyData },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

