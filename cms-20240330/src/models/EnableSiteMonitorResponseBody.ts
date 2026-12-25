// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnableSiteMonitorResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The number of site monitoring tasks updated to the running state in this start operation.
   * 
   * @example
   * 1
   */
  count?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'count',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class EnableSiteMonitorResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result of the start operation, including the number of site monitoring tasks updated in this operation.
   */
  data?: EnableSiteMonitorResponseBodyData;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * E429BD61-28F9-4BC7-9DCF-8E1970FEE2C4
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
      data: EnableSiteMonitorResponseBodyData,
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

