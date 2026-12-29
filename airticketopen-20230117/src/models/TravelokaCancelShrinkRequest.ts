// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TravelokaCancelShrinkRequest extends $dara.Model {
  hotelBookingShrink?: string;
  static names(): { [key: string]: string } {
    return {
      hotelBookingShrink: 'hotelBooking',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hotelBookingShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

