// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAgentConnectionsResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the current user can select this connection.
   * 
   * @example
   * false
   */
  available?: boolean;
  /**
   * @remarks
   * The connection code of the application snippet.
   * 
   * @example
   * quickbi
   */
  connectionCode?: string;
  /**
   * @remarks
   * The environment identifier of the connection. If this field has a value, pass it along with the connection code.
   * 
   * @example
   * env_101
   */
  connectionId?: string;
  /**
   * @remarks
   * The description of the application connection.
   * 
   * @example
   * Query sales data
   */
  description?: string;
  /**
   * @remarks
   * The display name of the application connection.
   * 
   * @example
   * Sales Report
   */
  name?: string;
  /**
   * @remarks
   * The connection status of the current user. Valid values: ACTIVE: connected. INACTIVE: pending configuration.
   * 
   * @example
   * ACTIVE
   */
  status?: string;
  /**
   * @remarks
   * The reason why the connection is unavailable and the suggested solution.
   * 
   * @example
   * The connection is disabled. Enable it first
   */
  unavailableReason?: string;
  static names(): { [key: string]: string } {
    return {
      available: 'available',
      connectionCode: 'connectionCode',
      connectionId: 'connectionId',
      description: 'description',
      name: 'name',
      status: 'status',
      unavailableReason: 'unavailableReason',
    };
  }

  static types(): { [key: string]: any } {
    return {
      available: 'boolean',
      connectionCode: 'string',
      connectionId: 'string',
      description: 'string',
      name: 'string',
      status: 'string',
      unavailableReason: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAgentConnectionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code. A value of 200 indicates success. A backend error code (ERR.* or InvalidParameter.*) indicates failure.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The list of application connections on the current page.
   */
  items?: ListAgentConnectionsResponseBodyItems[];
  /**
   * @remarks
   * The error message. This field is empty if the request is successful.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The request tracking ID.
   * 
   * @example
   * 019FF406-1B10-0065-A97D-2D1920C2A03D
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of visible connections that meet the filter conditions.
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
      items: { 'type': 'array', 'itemType': ListAgentConnectionsResponseBodyItems },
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

