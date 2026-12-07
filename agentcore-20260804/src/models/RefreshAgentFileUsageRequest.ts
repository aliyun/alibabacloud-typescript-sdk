// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RefreshAgentFileUsageRequest extends $dara.Model {
  /**
   * @remarks
   * The optional service endpoint ID. If you omit this parameter, the workspace of the current agent is selected. If you specify this parameter, the file space of the endpoint is selected. The refresh results are queried in the same space.
   * 
   * @example
   * se-example
   */
  serviceEndpointId?: string;
  static names(): { [key: string]: string } {
    return {
      serviceEndpointId: 'serviceEndpointId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      serviceEndpointId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

