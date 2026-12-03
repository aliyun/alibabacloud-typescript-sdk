// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeElasticQpsResponseBodyElasticQps extends $dara.Model {
  /**
   * @remarks
   * The index of the returned data point.
   * 
   * @example
   * 1
   */
  index?: number;
  /**
   * @remarks
   * The peak normal business QPS.
   * 
   * @example
   * 23
   */
  maxNormalQps?: number;
  /**
   * @remarks
   * The peak inbound QPS.
   * 
   * @example
   * 100
   */
  maxQps?: number;
  /**
   * @remarks
   * The total number of requests within the sampling interval.
   * 
   * @example
   * 15104
   */
  pv?: number;
  /**
   * @remarks
   * The number of 2xx status codes within the sampling interval.
   * 
   * @example
   * 455
   */
  status2?: number;
  /**
   * @remarks
   * The number of 3xx status codes within the sampling interval.
   * 
   * @example
   * 100
   */
  status3?: number;
  /**
   * @remarks
   * The number of 4xx status codes within the sampling interval.
   * 
   * @example
   * 34
   */
  status4?: number;
  /**
   * @remarks
   * The number of 410 status codes within the sampling interval.
   * 
   * @example
   * 8
   */
  status410Pv?: number;
  /**
   * @remarks
   * The number of 5xx status codes within the sampling interval.
   * 
   * @example
   * 0
   */
  status5?: number;
  /**
   * @remarks
   * The total number of origin-pull requests within the sampling interval.
   * 
   * @example
   * 1223
   */
  ups?: number;
  static names(): { [key: string]: string } {
    return {
      index: 'Index',
      maxNormalQps: 'MaxNormalQps',
      maxQps: 'MaxQps',
      pv: 'Pv',
      status2: 'Status2',
      status3: 'Status3',
      status4: 'Status4',
      status410Pv: 'Status410Pv',
      status5: 'Status5',
      ups: 'Ups',
    };
  }

  static types(): { [key: string]: any } {
    return {
      index: 'number',
      maxNormalQps: 'number',
      maxQps: 'number',
      pv: 'number',
      status2: 'number',
      status3: 'number',
      status4: 'number',
      status410Pv: 'number',
      status5: 'number',
      ups: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeElasticQpsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The time-series data of elastic QPS.
   */
  elasticQps?: DescribeElasticQpsResponseBodyElasticQps[];
  /**
   * @remarks
   * The unique ID generated for the request. Use this ID to troubleshoot issues.
   * 
   * @example
   * 2E7F7F7B-39A8-5D92-BAB4-D89D9DCE7D4F
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      elasticQps: 'ElasticQps',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      elasticQps: { 'type': 'array', 'itemType': DescribeElasticQpsResponseBodyElasticQps },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.elasticQps)) {
      $dara.Model.validateArray(this.elasticQps);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

