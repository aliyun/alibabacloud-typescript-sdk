// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { DataResultsValue } from "./DataResultsValue";


export class BatchUndeployHttpApiRoutesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The number of routes that fail to be undeployed. This parameter is returned only in synchronous mode and is omitted in asynchronous mode.
   * 
   * @example
   * 0
   */
  failedCount?: number;
  /**
   * @remarks
   * The undeployment results returned by route ID. Each key corresponds to a target route.
   * 
   * @example
   * {"hr-cr82undlhtgr01****":{"routeId":"hr-cr82undlhtgr01****","status":"Pending"},"hr-cr82undlhtgr02****":{"routeId":"hr-cr82undlhtgr02****","status":"Skipped","skipReason":"route is NotDeployed based on the deploy status read in this batch, no undeploy action is required"}}
   */
  results?: { [key: string]: DataResultsValue };
  /**
   * @remarks
   * The number of routes whose status is Skipped. This parameter is returned in both synchronous and asynchronous modes. Skipped routes are counted separately.
   * 
   * @example
   * 1
   */
  skippedCount?: number;
  /**
   * @remarks
   * The number of routes that are successfully undeployed. This parameter is returned only in synchronous mode and is omitted in asynchronous mode.
   * 
   * @example
   * 1
   */
  successCount?: number;
  static names(): { [key: string]: string } {
    return {
      failedCount: 'failedCount',
      results: 'results',
      skippedCount: 'skippedCount',
      successCount: 'successCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      failedCount: 'number',
      results: { 'type': 'map', 'keyType': 'string', 'valueType': DataResultsValue },
      skippedCount: 'number',
      successCount: 'number',
    };
  }

  validate() {
    if(this.results) {
      $dara.Model.validateMap(this.results);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchUndeployHttpApiRoutesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request status code. A value of Ok indicates that the request is successful. For the processing result of each route, see data.results.
   * 
   * @example
   * Ok
   */
  code?: string;
  /**
   * @remarks
   * The undeployment results and quantity statistics for the current batch of routes.
   * 
   * @example
   * {"results":{"hr-cr82undlhtgr01****":{"routeId":"hr-cr82undlhtgr01****","status":"Pending"},"hr-cr82undlhtgr02****":{"routeId":"hr-cr82undlhtgr02****","status":"Skipped","skipReason":"route is NotDeployed based on the deploy status read in this batch, no undeploy action is required"}},"skippedCount":1}
   */
  data?: BatchUndeployHttpApiRoutesResponseBodyData;
  /**
   * @remarks
   * The error message returned when the request fails. For the cause of failure of a single route, see the errorMessage of the corresponding result.
   * 
   * @example
   * the route one or more requested routes is not found.
   */
  message?: string;
  /**
   * @remarks
   * The unique identifier of the request, which can be used to troubleshoot call issues.
   * 
   * @example
   * 3A164B87-7D8E-4C42-A818-110000000001
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: BatchUndeployHttpApiRoutesResponseBodyData,
      message: 'string',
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

