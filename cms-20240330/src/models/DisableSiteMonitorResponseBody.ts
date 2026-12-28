// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DisableSiteMonitorResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The number of site monitoring task records updated by this disable operation.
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

export class DisableSiteMonitorResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result of disabling the site monitoring task, including the number of task records updated by this operation.
   */
  data?: DisableSiteMonitorResponseBodyData;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 3B817A2E-6D54-4AC8-9D7B-2ACF5E71480C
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
      data: DisableSiteMonitorResponseBodyData,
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

