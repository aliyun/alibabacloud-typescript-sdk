// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateMediaConnectFlowStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The instance ID of the flow.
   * 
   * This parameter is required.
   * 
   * @example
   * 34900dc6-90ec-4968-af3c-fcd87f231a5f
   */
  flowId?: string;
  /**
   * @remarks
   * The status of the flow. Valid values:
   * - online: Starts the flow.
   * - offline: Stops the flow.
   * 
   * This parameter is required.
   * 
   * @example
   * online
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      flowId: 'FlowId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      flowId: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

