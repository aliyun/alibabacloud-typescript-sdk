// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetPodContextEventsRequest extends $dara.Model {
  /**
   * @remarks
   * The number of context events to retrieve before the event.
   * 
   * @example
   * 25
   */
  backLines?: number;
  /**
   * @remarks
   * The number of context events to retrieve after the event.
   * 
   * @example
   * 25
   */
  forwardLines?: number;
  /**
   * @remarks
   * The ID of the event, which is used to retrieve the related context.
   * 
   * @example
   * event-example-001
   */
  id?: string;
  /**
   * @remarks
   * The temporary token used for authentication.
   * 
   * @example
   * eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9*****
   */
  token?: string;
  static names(): { [key: string]: string } {
    return {
      backLines: 'BackLines',
      forwardLines: 'ForwardLines',
      id: 'Id',
      token: 'Token',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backLines: 'number',
      forwardLines: 'number',
      id: 'string',
      token: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

