// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { IncidentForView } from "./IncidentForView";


export class GetIncidentResponseBody extends $dara.Model {
  /**
   * @remarks
   * The incident details object.
   * 
   * @example
   * 3
   */
  data?: IncidentForView;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 8FDE2569-626B-5176-9844-28877A*****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: IncidentForView,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

