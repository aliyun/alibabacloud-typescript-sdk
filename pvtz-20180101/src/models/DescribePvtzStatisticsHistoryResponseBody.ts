// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePvtzStatisticsHistoryResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The total number of tasks.
   * 
   * @example
   * 29
   */
  count?: number;
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * wget At8P8tza.popscan.xaliyun.com
   */
  domainName?: string;
  /**
   * @remarks
   * The number of negative responses.
   * 
   * @example
   * 100
   */
  failCount?: number;
  /**
   * @remarks
   * The protocol type.
   * 
   * @example
   * UDP、TCP
   */
  protocol?: string;
  /**
   * @remarks
   * The request record type.
   * 
   * @example
   * A
   */
  qtype?: string;
  /**
   * @remarks
   * The success rate or proportion.
   * 
   * @example
   * 95
   */
  ratio?: number;
  /**
   * @remarks
   * The total number of successes.
   * 
   * @example
   * 5
   */
  successCount?: number;
  /**
   * @remarks
   * The statistics time (timestamp).
   * 
   * @example
   * 1687190400000
   */
  timestamp?: number;
  /**
   * @remarks
   * The zone name.
   * 
   * @example
   * cn-zhangjiakou-share.log.aliyuncs.com
   */
  zoneName?: string;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      domainName: 'DomainName',
      failCount: 'FailCount',
      protocol: 'Protocol',
      qtype: 'Qtype',
      ratio: 'Ratio',
      successCount: 'SuccessCount',
      timestamp: 'Timestamp',
      zoneName: 'ZoneName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      domainName: 'string',
      failCount: 'number',
      protocol: 'string',
      qtype: 'string',
      ratio: 'number',
      successCount: 'number',
      timestamp: 'number',
      zoneName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePvtzStatisticsHistoryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The statistics results.
   */
  data?: DescribePvtzStatisticsHistoryResponseBodyData[];
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 46973D4C-E3E4-4ABA-9190-9A9DE406C7E
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': DescribePvtzStatisticsHistoryResponseBodyData },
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

