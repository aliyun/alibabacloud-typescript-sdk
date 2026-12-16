// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchDeleteHttpApiRoutesRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to delete all routes under the HTTP API. Default value: false. If this parameter is set to false, routes are selected based on routeIds. If this parameter is set to true, all routes are processed even if routeIds is specified.
   * 
   * @example
   * false
   */
  deleteAll?: boolean;
  /**
   * @remarks
   * The list of IDs of the routes to be deleted. You can query the IDs by calling ListHttpApiRoutes. If deleteAll is set to false or not specified, you must specify at least one route ID that belongs to the HTTP API. Duplicate IDs are processed only once.
   * 
   * @example
   * ["hr-cr82undlhtgr01****","hr-cr82undlhtgr02****"]
   */
  routeIds?: string[];
  static names(): { [key: string]: string } {
    return {
      deleteAll: 'deleteAll',
      routeIds: 'routeIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deleteAll: 'boolean',
      routeIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.routeIds)) {
      $dara.Model.validateArray(this.routeIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

