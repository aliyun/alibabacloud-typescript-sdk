// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateFileDetectCustomEventNameRequest extends $dara.Model {
  /**
   * @remarks
   * The alert name.
   * 
   * @example
   * WebShell
   */
  eventName?: string;
  static names(): { [key: string]: string } {
    return {
      eventName: 'EventName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

