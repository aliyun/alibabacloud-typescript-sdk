// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DataResultsValue extends $dara.Model {
  /**
   * @remarks
   * The route ID corresponding to this result, which is consistent with the key in results.
   * 
   * @example
   * hr-cr82undlhtgr01****
   */
  routeId?: string;
  /**
   * @remarks
   * The final deletion result of the route. A value of Succeeded indicates that the route is successfully deleted. A value of Failed indicates that the route fails to be deleted.
   * 
   * @example
   * Succeeded
   */
  status?: string;
  /**
   * @remarks
   * The cause of the deletion failure for the route. This field is returned only when status is Failed.
   * 
   * @example
   * ErrorType: Conflict, ErrorCode: DeleteRouteRequireUndeployed, Message: the route orders is in status Deployed, please undeploy it before deleting., Params: [orders Deployed]
   */
  errorMessage?: string;
  /**
   * @remarks
   * The reason why the route is skipped. This parameter is returned only when status is Skipped.
   * 
   * @example
   * route is NotDeployed based on the deploy status read in this batch, no undeploy action is required
   */
  skipReason?: string;
  static names(): { [key: string]: string } {
    return {
      routeId: 'routeId',
      status: 'status',
      errorMessage: 'errorMessage',
      skipReason: 'skipReason',
    };
  }

  static types(): { [key: string]: any } {
    return {
      routeId: 'string',
      status: 'string',
      errorMessage: 'string',
      skipReason: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

