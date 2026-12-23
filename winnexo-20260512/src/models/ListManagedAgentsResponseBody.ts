// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListManagedAgentsResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The ID of the digital employee, represented as a decimal string.
   * 
   * @example
   * 123456
   */
  agentId?: string;
  /**
   * @remarks
   * The authorization mode. Valid values: SPECIFIED_USERS: Specified users. ALL_USERS: All users.
   * 
   * @example
   * SPECIFIED_USERS
   */
  authMode?: string;
  /**
   * @remarks
   * The display name of the digital employee. Maximum length: 100 characters.
   * 
   * @example
   * Sales Assistant
   */
  displayName?: string;
  /**
   * @remarks
   * The technical name of the graph. This parameter is empty when no graph is bound.
   * 
   * @example
   * sales_graph
   */
  graphName?: string;
  /**
   * @remarks
   * Indicates whether the digital employee is enabled.
   * 
   * @example
   * true
   */
  isActive?: boolean;
  /**
   * @remarks
   * The technical name of the digital employee, which is unique within the tenant.
   * 
   * @example
   * sales_assistant
   */
  operatingObjectName?: string;
  static names(): { [key: string]: string } {
    return {
      agentId: 'agentId',
      authMode: 'authMode',
      displayName: 'displayName',
      graphName: 'graphName',
      isActive: 'isActive',
      operatingObjectName: 'operatingObjectName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      authMode: 'string',
      displayName: 'string',
      graphName: 'string',
      isActive: 'boolean',
      operatingObjectName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListManagedAgentsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business execution status code. A value of 200 indicates success.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The summaries of the manageable digital employees on the current page. If no results are found, an empty array is returned.
   */
  items?: ListManagedAgentsResponseBodyItems[];
  /**
   * @remarks
   * The business result description. If the request fails, this parameter contains the error message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The current page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 20. Maximum value: 100.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The tracking ID of the request.
   * 
   * @example
   * 019FF406-1B10-0065-A97D-2D1920C2A03D
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of records within the authorization scope and filter conditions.
   * 
   * @example
   * 1
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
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
      code: 'string',
      items: { 'type': 'array', 'itemType': ListManagedAgentsResponseBodyItems },
      message: 'string',
      page: 'number',
      pageSize: 'number',
      requestId: 'string',
      total: 'number',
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

