// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteSiteMonitorResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The number of site monitoring task records affected by the deletion operation.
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

export class DeleteSiteMonitorResponseBody extends $dara.Model {
  /**
   * @remarks
   * The deletion result, which includes the number of site monitoring task records affected by the deletion operation.
   */
  data?: DeleteSiteMonitorResponseBodyData;
  /**
   * @remarks
   * The ID of the request. You can use this ID to locate call logs and troubleshoot issues.
   * 
   * @example
   * 6C4E7D2F-B1A3-4D0B-8F52-94E7A10C6B3D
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
      data: DeleteSiteMonitorResponseBodyData,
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

