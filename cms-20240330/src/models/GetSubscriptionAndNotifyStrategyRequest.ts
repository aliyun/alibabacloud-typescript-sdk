// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSubscriptionAndNotifyStrategyRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the subscription and notification policy to be queried, which corresponds to the `uuid` field of the policy object.
   * 
   * This parameter is required.
   * 
   * @example
   * b13a24657c2e4f30a9c85a60d2e4f173
   */
  uuid?: string;
  /**
   * @remarks
   * The identifier of the workspace where the policy resides.
   * 
   * This parameter is required.
   * 
   * @example
   * ws-1
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      uuid: 'uuid',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      uuid: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

