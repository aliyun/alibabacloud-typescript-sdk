// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPrometheusClustersResponseBodyPrometheusClusters extends $dara.Model {
  /**
   * @remarks
   * The time when the instance was created. The time is in UTC+0 and formatted as yyyy-MM-ddTHH:mmZ.
   * 
   * @example
   * 2025-07-22T02:16:38Z
   */
  createTime?: string;
  /**
   * @remarks
   * The ETL hash algorithm.
   * 
   * @example
   * base64
   */
  etlVersion?: string;
  /**
   * @remarks
   * The billing method. Valid values:
   * - POSTPAY: Pay-as-you-go based on the number of metrics.
   * - POSTPAY_GB: Pay-as-you-go based on the amount of written data.
   * 
   * @example
   * POSTPAY
   */
  paymentType?: string;
  /**
   * @remarks
   * The name of the Prometheus cluster.
   * 
   * @example
   * name1
   */
  prometheusClusterName?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-shenzhen-finance-1
   */
  regionId?: string;
  /**
   * @remarks
   * The number of replicas.
   * 
   * @example
   * 2
   */
  replicas?: number;
  /**
   * @remarks
   * The user ID.
   * 
   * @example
   * 123xxx
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'createTime',
      etlVersion: 'etlVersion',
      paymentType: 'paymentType',
      prometheusClusterName: 'prometheusClusterName',
      regionId: 'regionId',
      replicas: 'replicas',
      userId: 'userId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      etlVersion: 'string',
      paymentType: 'string',
      prometheusClusterName: 'string',
      regionId: 'string',
      replicas: 'number',
      userId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListPrometheusClustersResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of records to return.
   * 
   * @example
   * 100
   * 
   * **if can be null:**
   * true
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for the next query.
   * 
   * @example
   * 00112233445566778899aabbccddeeff00112233445566778899aabbccddeeff00112233445566778899aabbccddeeff
   */
  nextToken?: string;
  /**
   * @remarks
   * The list of Prometheus clusters.
   */
  prometheusClusters?: ListPrometheusClustersResponseBodyPrometheusClusters[];
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 123-0F43-23423-AC43-34234
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of instances.
   * 
   * @example
   * 10
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      prometheusClusters: 'prometheusClusters',
      requestId: 'requestId',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      prometheusClusters: { 'type': 'array', 'itemType': ListPrometheusClustersResponseBodyPrometheusClusters },
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.prometheusClusters)) {
      $dara.Model.validateArray(this.prometheusClusters);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

