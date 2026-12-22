// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePdnsUdpIpSegmentsResponseBodyIpSegments extends $dara.Model {
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2025-04-30 19:08:23
   */
  createDate?: string;
  /**
   * @remarks
   * The creation UNIX timestamp.
   * 
   * @example
   * 1718092411000
   */
  createTimestamp?: number;
  /**
   * @remarks
   * The record ID.
   * 
   * @example
   * 210910498000011
   */
  id?: string;
  /**
   * @remarks
   * The IP address.
   * 
   * @example
   * 39.165.97.159
   */
  ip?: string;
  /**
   * @remarks
   * The subnet mask.
   * 
   * @example
   * MD5
   */
  mask?: number;
  /**
   * @remarks
   * The name of the IP address segment.
   * 
   * @example
   * ali
   */
  name?: string;
  /**
   * @remarks
   * The SecretKey for the UDP access IP address segment configuration.
   * 
   * @example
   * 5cpxVpnSA-whK0lZzdfVJg
   */
  secretKey?: string;
  /**
   * @remarks
   * The status of the IP address segment. Valid values:
   * - **active**: active.
   * - **inuse**: in use.
   * 
   * @example
   * finacialLocked
   */
  state?: string;
  /**
   * @remarks
   * The update time.
   * 
   * @example
   * 2025-05-30 20:08:23
   */
  updateDate?: string;
  static names(): { [key: string]: string } {
    return {
      createDate: 'CreateDate',
      createTimestamp: 'CreateTimestamp',
      id: 'Id',
      ip: 'Ip',
      mask: 'Mask',
      name: 'Name',
      secretKey: 'SecretKey',
      state: 'State',
      updateDate: 'UpdateDate',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createDate: 'string',
      createTimestamp: 'number',
      id: 'string',
      ip: 'string',
      mask: 'number',
      name: 'string',
      secretKey: 'string',
      state: 'string',
      updateDate: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePdnsUdpIpSegmentsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of IP address segments.
   */
  ipSegments?: DescribePdnsUdpIpSegmentsResponseBodyIpSegments[];
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 2
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 536E9CAD-DB30-4647-AC87-AA5CC38C5382
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 3
   */
  totalCount?: number;
  /**
   * @remarks
   * The total number of pages.
   * 
   * @example
   * 1
   */
  totalPages?: string;
  static names(): { [key: string]: string } {
    return {
      ipSegments: 'IpSegments',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
      totalPages: 'TotalPages',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ipSegments: { 'type': 'array', 'itemType': DescribePdnsUdpIpSegmentsResponseBodyIpSegments },
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
      totalPages: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.ipSegments)) {
      $dara.Model.validateArray(this.ipSegments);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

