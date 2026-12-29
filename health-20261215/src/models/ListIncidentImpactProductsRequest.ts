// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIncidentImpactProductsRequest extends $dara.Model {
  /**
   * @remarks
   * 事件单号
   * 
   * This parameter is required.
   */
  incidentId?: string;
  static names(): { [key: string]: string } {
    return {
      incidentId: 'IncidentId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      incidentId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

