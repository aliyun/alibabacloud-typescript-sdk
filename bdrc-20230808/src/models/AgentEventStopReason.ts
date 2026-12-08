// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AgentEventStopReason extends $dara.Model {
  /**
   * @remarks
   * The list of associated event IDs.
   */
  eventIds?: string[];
  /**
   * @remarks
   * The type.
   * 
   * @example
   * requires_action
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      eventIds: 'EventIds',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventIds: { 'type': 'array', 'itemType': 'string' },
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.eventIds)) {
      $dara.Model.validateArray(this.eventIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

