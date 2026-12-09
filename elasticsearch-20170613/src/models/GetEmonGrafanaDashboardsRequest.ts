// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetEmonGrafanaDashboardsRequest extends $dara.Model {
  /**
   * @remarks
   * This GET operation does not require a request body.
   * 
   * @example
   * None
   */
  body?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

