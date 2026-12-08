// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StreamAgentEventsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the event ID after which to start receiving events for breakpoint resumption. If this parameter is not specified, the reception starts from the beginning.
   * 
   * @example
   * evt_00***2gh8
   */
  lastEventId?: string;
  static names(): { [key: string]: string } {
    return {
      lastEventId: 'LastEventId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lastEventId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

