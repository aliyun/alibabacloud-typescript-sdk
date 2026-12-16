// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { DataResultsValue } from "./DataResultsValue";


export class BatchDeleteHttpApiRoutesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The number of routes that fail to be deleted. This value is returned after the synchronous deletion is complete.
   * 
   * @example
   * 1
   */
  failedCount?: number;
  /**
   * @remarks
   * The deletion results returned by route ID. Each key corresponds to a target route.
   * 
   * @example
   * {"hr-cr82undlhtgr01****":{"routeId":"hr-cr82undlhtgr01****","status":"Succeeded"},"hr-cr82undlhtgr02****":{"routeId":"hr-cr82undlhtgr02****","status":"Failed","errorMessage":"ErrorType: Conflict, ErrorCode: DeleteRouteRequireUndeployed, Message: the route orders is in status Deployed, please undeploy it before deleting., Params: [orders Deployed]"}}
   */
  results?: { [key: string]: DataResultsValue };
  /**
   * @remarks
   * The number of routes that are successfully deleted. This value is returned after the synchronous deletion is complete.
   * 
   * @example
   * 1
   */
  successCount?: number;
  static names(): { [key: string]: string } {
    return {
      failedCount: 'failedCount',
      results: 'results',
      successCount: 'successCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      failedCount: 'number',
      results: { 'type': 'map', 'keyType': 'string', 'valueType': DataResultsValue },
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

export class BatchDeleteHttpApiRoutesResponseBody extends $dara.Model {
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
   * The deletion results and quantity statistics for the current batch of routes.
   * 
   * @example
   * {"results":{"hr-cr82undlhtgr01****":{"routeId":"hr-cr82undlhtgr01****","status":"Succeeded"},"hr-cr82undlhtgr02****":{"routeId":"hr-cr82undlhtgr02****","status":"Failed","errorMessage":"ErrorType: Conflict, ErrorCode: DeleteRouteRequireUndeployed, Message: the route orders is in status Deployed, please undeploy it before deleting., Params: [orders Deployed]"}},"successCount":1,"failedCount":1}
   */
  data?: BatchDeleteHttpApiRoutesResponseBodyData;
  /**
   * @remarks
   * The error message returned when the request fails. For the cause of failure of a single route, see the errorMessage field in the corresponding result.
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
      data: BatchDeleteHttpApiRoutesResponseBodyData,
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

