// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCustomRawEventTopNRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of raw events to return. Default value: 10. If the value exceeds 10, it is treated as 10.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

