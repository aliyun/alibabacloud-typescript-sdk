// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAvailableBusinessActionsResponseBodyDiagnostics extends $dara.Model {
  /**
   * @remarks
   * The handling hint corresponding to the diagnostic reason.
   * 
   * @example
   * The business action directory is temporarily unavailable. Try again later
   */
  hint?: string;
  /**
   * @remarks
   * The diagnostic reason code.
   * 
   * @example
   * SOURCE_READ_FAILED
   */
  reasonCode?: string;
  static names(): { [key: string]: string } {
    return {
      hint: 'hint',
      reasonCode: 'reasonCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hint: 'string',
      reasonCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAvailableBusinessActionsResponseBodyItemsTargetRefs extends $dara.Model {
  /**
   * @remarks
   * The name of the object graph to which the target object type belongs.
   * 
   * @example
   * sales
   */
  graphName?: string;
  /**
   * @remarks
   * The name of the target object type.
   * 
   * @example
   * customer
   */
  objectTypeName?: string;
  static names(): { [key: string]: string } {
    return {
      graphName: 'graphName',
      objectTypeName: 'objectTypeName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      graphName: 'string',
      objectTypeName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAvailableBusinessActionsResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The business action ID. After the action is selected, it is sent along with the published version and name in the chat message.
   * 
   * @example
   * 208
   */
  actionId?: string;
  /**
   * @remarks
   * The feature description of the business action.
   * 
   * @example
   * Modify the follow-up status of a specified customer
   */
  description?: string;
  /**
   * @remarks
   * Indicates whether the business action matches the specified digital employees. Matched items are displayed first.
   * 
   * @example
   * true
   */
  matched?: boolean;
  /**
   * @remarks
   * The name of the business action. After the action is selected, it is sent along with the action ID and published version in the chat message.
   * 
   * @example
   * Update customer follow-up status
   */
  name?: string;
  /**
   * @remarks
   * The list of operation types included in the business action.
   * 
   * @example
   * ["data_modify", "mcp"]
   */
  operationKinds?: string[];
  /**
   * @remarks
   * The published version of the business action. After the action is selected, it is sent along with the action ID and name in the chat message.
   * 
   * @example
   * 3
   */
  publishedVersion?: number;
  /**
   * @remarks
   * The matching rank value of the business action.
   * 
   * @example
   * 0
   */
  rank?: number;
  /**
   * @remarks
   * The list of target object type references for the business action.
   */
  targetRefs?: ListAvailableBusinessActionsResponseBodyItemsTargetRefs[];
  static names(): { [key: string]: string } {
    return {
      actionId: 'actionId',
      description: 'description',
      matched: 'matched',
      name: 'name',
      operationKinds: 'operationKinds',
      publishedVersion: 'publishedVersion',
      rank: 'rank',
      targetRefs: 'targetRefs',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionId: 'string',
      description: 'string',
      matched: 'boolean',
      name: 'string',
      operationKinds: { 'type': 'array', 'itemType': 'string' },
      publishedVersion: 'number',
      rank: 'number',
      targetRefs: { 'type': 'array', 'itemType': ListAvailableBusinessActionsResponseBodyItemsTargetRefs },
    };
  }

  validate() {
    if(Array.isArray(this.operationKinds)) {
      $dara.Model.validateArray(this.operationKinds);
    }
    if(Array.isArray(this.targetRefs)) {
      $dara.Model.validateArray(this.targetRefs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAvailableBusinessActionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the directory query is blocked. For related causes, see diagnostics.
   * 
   * @example
   * false
   */
  blocked?: boolean;
  /**
   * @remarks
   * The response status code of the request.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The list of diagnostic information for the directory query.
   */
  diagnostics?: ListAvailableBusinessActionsResponseBodyDiagnostics[];
  /**
   * @remarks
   * The list of available business actions on the current page.
   */
  items?: ListAvailableBusinessActionsResponseBodyItems[];
  /**
   * @remarks
   * The response message of the request.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The page number of the returned results.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * The number of items per page for the returned results.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The unique identifier of the request, which is used to locate the request.
   * 
   * @example
   * 019FF406-1B10-0065-A97D-2D1920C2A03D
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of business actions that meet the query conditions.
   * 
   * @example
   * 1
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      blocked: 'blocked',
      code: 'code',
      diagnostics: 'diagnostics',
      items: 'items',
      message: 'message',
      page: 'page',
      pageSize: 'pageSize',
      requestId: 'requestId',
      total: 'total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blocked: 'boolean',
      code: 'string',
      diagnostics: { 'type': 'array', 'itemType': ListAvailableBusinessActionsResponseBodyDiagnostics },
      items: { 'type': 'array', 'itemType': ListAvailableBusinessActionsResponseBodyItems },
      message: 'string',
      page: 'number',
      pageSize: 'number',
      requestId: 'string',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.diagnostics)) {
      $dara.Model.validateArray(this.diagnostics);
    }
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

