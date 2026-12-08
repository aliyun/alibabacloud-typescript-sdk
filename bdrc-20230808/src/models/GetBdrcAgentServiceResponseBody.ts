// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetBdrcAgentServiceResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The activation time of the service. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1764835200
   */
  openTime?: number;
  /**
   * @remarks
   * The activation status of the service. Valid values:
   * - NOT_OPEN: Not activated.
   * - OPENED: Activated.
   * - CEASED: Suspending.
   * - CLOSED: Closed.
   * 
   * @example
   * OPENED
   */
  serviceStatus?: string;
  static names(): { [key: string]: string } {
    return {
      openTime: 'OpenTime',
      serviceStatus: 'ServiceStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      openTime: 'number',
      serviceStatus: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetBdrcAgentServiceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The activation information of the Agent service.
   */
  data?: GetBdrcAgentServiceResponseBodyData;
  /**
   * @remarks
   * The unique ID of the request.
   * 
   * @example
   * 700683DE-***-7DF9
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
      data: GetBdrcAgentServiceResponseBodyData,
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

