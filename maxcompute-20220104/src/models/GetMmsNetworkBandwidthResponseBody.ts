// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMmsNetworkBandwidthResponseBodyDataDetail extends $dara.Model {
  /**
   * @remarks
   * The inbound bandwidth, in bit/s.
   * 
   * @example
   * 2000000
   */
  in?: number;
  /**
   * @remarks
   * The outbound bandwidth, in bit/s.
   * 
   * @example
   * 1000000
   */
  out?: number;
  /**
   * @remarks
   * The timestamp of the data point, specified as a UNIX timestamp in seconds. Adjacent data points are 60 seconds apart.
   * 
   * @example
   * 1744272600
   */
  time?: number;
  static names(): { [key: string]: string } {
    return {
      in: 'in',
      out: 'out',
      time: 'time',
    };
  }

  static types(): { [key: string]: any } {
    return {
      in: 'number',
      out: 'number',
      time: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMmsNetworkBandwidthResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The per-minute inbound and outbound bandwidth details.
   */
  detail?: GetMmsNetworkBandwidthResponseBodyDataDetail[];
  /**
   * @remarks
   * The average inbound bandwidth within the query range, in bit/s.
   * 
   * @example
   * 2000000
   */
  inAvg?: string;
  /**
   * @remarks
   * The effective maximum bandwidth of the NetworkLink, in bit/s. This field may not be returned when the upstream maximum bandwidth query is unavailable.
   * 
   * @example
   * 1000000000
   */
  maxBandwidth?: number;
  /**
   * @remarks
   * The queried NetworkLink.
   * 
   * @example
   * vpc-uf6k8qhqykigh8xv1qbe8:cn-shanghai
   */
  networklink?: string;
  /**
   * @remarks
   * The average outbound bandwidth within the query range, in bit/s.
   * 
   * @example
   * 1000000
   */
  outAvg?: string;
  static names(): { [key: string]: string } {
    return {
      detail: 'detail',
      inAvg: 'inAvg',
      maxBandwidth: 'maxBandwidth',
      networklink: 'networklink',
      outAvg: 'outAvg',
    };
  }

  static types(): { [key: string]: any } {
    return {
      detail: { 'type': 'array', 'itemType': GetMmsNetworkBandwidthResponseBodyDataDetail },
      inAvg: 'string',
      maxBandwidth: 'number',
      networklink: 'string',
      outAvg: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.detail)) {
      $dara.Model.validateArray(this.detail);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMmsNetworkBandwidthResponseBody extends $dara.Model {
  /**
   * @remarks
   * The NetworkLink bandwidth query results.
   */
  data?: GetMmsNetworkBandwidthResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 473469C7-AA6F-4DC5-B3DB-A3DC0DE3C83E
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
      data: GetMmsNetworkBandwidthResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

