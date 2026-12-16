// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ApiRouteConflictInfo } from "./ApiRouteConflictInfo";


export class DetectHttpApiConflictsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of conflicts grouped by domain name. Each group lists the resources and rules that conflict under the domain name.
   * 
   * @example
   * [{"domainInfo":{"domainId":"d-cr62ts5lhtglnum***","name":"api.example.com"},"conflicts":[{"resourceType":"HttpApiRoute","resourceId":"api-crdclqllhtggm***","resourceName":"order-service","routeInfo":{"routeId":"hr-cr82undlhtgrp6a***","name":"list-orders"},"details":[{"level":"Critical","conflictingMatch":{"match":{"path":{"type":"Exact","value":"/orders"},"methods":["GET"],"ignoreUriCase":false}},"detectedMatch":{"match":{"path":{"type":"Exact","value":"/orders"},"methods":["GET"],"ignoreUriCase":false}}}]}]}]
   */
  items?: ApiRouteConflictInfo[];
  static names(): { [key: string]: string } {
    return {
      items: 'items',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': ApiRouteConflictInfo },
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DetectHttpApiConflictsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request status code. Ok indicates a successful call. To check whether conflicts are detected, view data.items.
   * 
   * @example
   * Ok
   */
  code?: string;
  /**
   * @remarks
   * The conflict detection result. You can use items to find existing resources that conflict with the detection target by domain name.
   * 
   * @example
   * {"items":[{"domainInfo":{"domainId":"d-cr62ts5lhtglnum***","name":"api.example.com"},"conflicts":[{"resourceType":"HttpApiRoute","resourceId":"api-crdclqllhtggm***","resourceName":"order-service","routeInfo":{"routeId":"hr-cr82undlhtgrp6a***","name":"list-orders"},"details":[{"level":"Critical","conflictingMatch":{"match":{"path":{"type":"Exact","value":"/orders"},"methods":["GET"],"ignoreUriCase":false}},"detectedMatch":{"match":{"path":{"type":"Exact","value":"/orders"},"methods":["GET"],"ignoreUriCase":false}}}]}]}]}
   */
  data?: DetectHttpApiConflictsResponseBodyData;
  /**
   * @remarks
   * The request-level error message, which can be used to locate the cause when a call fails.
   * 
   * @example
   * parameter routeId or restApiConfig should not be empty.
   */
  message?: string;
  /**
   * @remarks
   * The unique identifier of the request, which can be used to troubleshoot call issues.
   * 
   * @example
   * 393E2630-DBE7-5221-AB35-9E740675491A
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
      data: DetectHttpApiConflictsResponseBodyData,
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

