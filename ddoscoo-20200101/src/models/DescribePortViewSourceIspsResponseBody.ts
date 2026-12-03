// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePortViewSourceIspsResponseBodyIsps extends $dara.Model {
  /**
   * @remarks
   * The relative number of requests.
   * 
   * > This value does not represent the actual number of requests. You can use this value to calculate the proportion of requests from different ISPs.
   * 
   * @example
   * 3390671
   */
  count?: number;
  /**
   * @remarks
   * The ISP ID. For more information, see the ISP code table below the response parameters. The ISP ID corresponds to the code in the table.
   * 
   * @example
   * 100017
   */
  ispId?: string;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      ispId: 'IspId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      ispId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePortViewSourceIspsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request source ISP information of the Anti-DDoS Pro or Anti-DDoS Premium instance.
   */
  isps?: DescribePortViewSourceIspsResponseBodyIsps[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * C33EB3D5-AF96-43CA-9C7E-37A81BC06A1E
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      isps: 'Isps',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      isps: { 'type': 'array', 'itemType': DescribePortViewSourceIspsResponseBodyIsps },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.isps)) {
      $dara.Model.validateArray(this.isps);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

