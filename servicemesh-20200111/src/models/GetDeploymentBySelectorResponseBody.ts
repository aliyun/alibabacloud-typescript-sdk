// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDeploymentBySelectorResponseBody extends $dara.Model {
  /**
   * @remarks
   * A list of workload names.
   */
  deploymentNameList?: Buffer[];
  /**
   * @remarks
   * The token that marks the end of the returned data.
   * 
   * @example
   * eyJ2IjoibWV0YS5rOHMuaW8vdjEiLCJydiI6NTgyMDUzMzk5MCwic3RhcnQiOiJwbXMtYWRhcHRlci1kZGxsXHUwMDAwIn0
   */
  mark?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 946690C2-41D3-55A0-A501-E2FFAB5F8C24
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      deploymentNameList: 'DeploymentNameList',
      mark: 'Mark',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deploymentNameList: { 'type': 'array', 'itemType': 'Buffer' },
      mark: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.deploymentNameList)) {
      $dara.Model.validateArray(this.deploymentNameList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

