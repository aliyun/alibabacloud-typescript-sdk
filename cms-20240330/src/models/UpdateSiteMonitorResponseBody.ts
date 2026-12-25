// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSiteMonitorResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The number of site monitoring tasks successfully updated by this request.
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

export class UpdateSiteMonitorResponseBody extends $dara.Model {
  /**
   * @remarks
   * The update result of the site monitoring task.
   */
  data?: UpdateSiteMonitorResponseBodyData;
  /**
   * @remarks
   * The ID of this update request, which can be used to locate request logs.
   * 
   * @example
   * 2E24A6C0-1038-49B6-97D2-1234567890AB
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
      data: UpdateSiteMonitorResponseBodyData,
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

