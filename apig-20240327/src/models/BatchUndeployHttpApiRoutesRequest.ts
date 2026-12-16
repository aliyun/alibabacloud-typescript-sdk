// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchUndeployHttpApiRoutesRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to undeploy the routes asynchronously. Default value: true. If this parameter is set to true, the acceptance result of the current request is returned. If this parameter is set to false, the system waits until the batch processing is complete.
   * 
   * @example
   * true
   */
  async?: boolean;
  /**
   * @remarks
   * The list of route IDs to be undeployed. You can query the IDs by calling ListHttpApiRoutes. If undeployAll is false or not specified, you must specify at least one route ID that belongs to the HTTP API. Duplicate IDs are processed only once.
   * 
   * @example
   * ["hr-cr82undlhtgr01****","hr-cr82undlhtgr02****"]
   */
  routeIds?: string[];
  /**
   * @remarks
   * Specifies whether to undeploy all routes under the HTTP API. Default value: false. If this parameter is set to false, routes are selected based on routeIds. If this parameter is set to true, all routes are processed even if routeIds is specified.
   * 
   * @example
   * false
   */
  undeployAll?: boolean;
  static names(): { [key: string]: string } {
    return {
      async: 'async',
      routeIds: 'routeIds',
      undeployAll: 'undeployAll',
    };
  }

  static types(): { [key: string]: any } {
    return {
      async: 'boolean',
      routeIds: { 'type': 'array', 'itemType': 'string' },
      undeployAll: 'boolean',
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

