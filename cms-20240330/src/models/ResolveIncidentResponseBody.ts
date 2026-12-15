// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { IncidentForView } from "./IncidentForView";


export class ResolveIncidentResponseBody extends $dara.Model {
  /**
   * @remarks
   * The single alert template object.
   * 
   * @example
   * 6
   */
  data?: IncidentForView;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 264C3E89-XXXX-XXXX-XXXX-CE9C2196C7DC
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

