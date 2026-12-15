// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAppWebsiteRequirementAnalysisForPartnerRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the customer website instance. Design service authorization for the current site is required.
   * 
   * This parameter is required.
   * 
   * @example
   * app-example-123456
   */
  instanceId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

